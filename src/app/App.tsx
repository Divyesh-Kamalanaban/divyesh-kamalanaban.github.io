import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import TopAppBar from '../components/material/TopAppBar';
import NavigationBar from '../components/material/NavigationBar';
import NavigationDrawer from '../components/material/NavigationDrawer';
import Footer from '../components/portfolio/Footer/Footer';
import AppRoutes from './routes';

export const App: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 px-4 py-2 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] rounded-full typescale-label-large font-medium shadow-md"
      >
        Skip to main content
      </a>

      <TopAppBar onOpenDrawer={() => setDrawerOpen(true)} />

      <NavigationDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main id="main-content" className="flex-1 w-full" tabIndex={-1}>
        <AppRoutes />
      </main>

      <Footer />

      <NavigationBar />
    </div>
  );
};

export default App;
