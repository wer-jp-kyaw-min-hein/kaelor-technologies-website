import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useGoogleAnalytics, trackPageView } from './hooks/useGoogleAnalytics';
import TrustStrip from './components/TrustStrip';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

function useTheme() {
  const transitionTimeout = useRef(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';

    const savedTheme = localStorage.getItem('kaelor-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kaelor-theme', theme);
  }, [theme]);

  useEffect(() => () => window.clearTimeout(transitionTimeout.current), []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme-transitioning', 'true');
    root.setAttribute('data-theme', nextTheme);
    window.clearTimeout(transitionTimeout.current);
    transitionTimeout.current = window.setTimeout(() => {
      root.removeAttribute('data-theme-transitioning');
    }, 380);
    setTheme(nextTheme);
  };

  return {
    theme,
    toggleTheme,
  };
}

function AppContent({ theme, toggleTheme }) {
  const location = useLocation();
  useGoogleAnalytics();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      <TrustStrip />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home theme={theme} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    const loader = document.getElementById('startup-screen');
    let active = true;
    let revealFrame;
    let revealTimeout;
    let removeTimeout;

    const revealApp = () => {
      if (!active || root.classList.contains('app-ready')) return;
      window.clearTimeout(revealTimeout);
      revealFrame = window.requestAnimationFrame(() => {
        if (!active) return;
        root.classList.add('app-ready');
        removeTimeout = window.setTimeout(() => loader?.remove(), 400);
      });
    };

    revealTimeout = window.setTimeout(revealApp, 900);
    const activeHeroImage = document.querySelector(
      `.hero-background-image[data-theme-image="${root.dataset.theme || theme}"]`,
    );

    if (activeHeroImage?.complete && activeHeroImage.naturalWidth > 0) {
      revealApp();
    } else if (activeHeroImage?.decode) {
      activeHeroImage.decode().then(revealApp).catch(revealApp);
    } else {
      revealApp();
    }

    return () => {
      active = false;
      window.clearTimeout(revealTimeout);
      window.clearTimeout(removeTimeout);
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
    };
  }, [theme]);

  return (
    <Router>
      <AppContent theme={theme} toggleTheme={toggleTheme} />
    </Router>
  );
}

export default App;
