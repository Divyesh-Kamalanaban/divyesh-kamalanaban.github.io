import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../components/portfolio/SiteHeader';
import { SiteFooter } from '../components/portfolio/SiteFooter';
import AppRoutes from './routes';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content"><AppRoutes /></main>
      <SiteFooter />
    </div>
  );
}
