import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';
interface ThemeSettings {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeSettings | null>(null);
const STORAGE_KEY = 'portfolio-theme';

function getPreferredTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
    const legacy = localStorage.getItem('m3-portfolio-theme');
    if (legacy === 'light' || legacy === 'dark' || legacy === 'system') return legacy;
  } catch { /* Storage may be disabled by the browser. */ }
  return 'system';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, changeTheme] = useState<ThemeMode>(getPreferredTheme);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const resolvedTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemDark(preference.matches);
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  function setTheme(next: ThemeMode) {
    changeTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* Theme still works for this session. */ }
  }

  function toggleTheme() { setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'); }

  return <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeSettings {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('Theme provider is missing');
  return context;
}
