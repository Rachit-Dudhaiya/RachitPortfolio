import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LoadingScreen } from './LoadingScreen';

interface LayoutProps {
  children: React.ReactNode;
}

const getRouteLabel = (pathname: string): string => {
  if (pathname === '/') return 'Loading Home';
  if (pathname === '/projects') return 'Loading Projects';
  if (pathname.startsWith('/projects/')) return 'Loading Project Details';
  if (pathname === '/about') return 'Loading About';
  if (pathname === '/contact') return 'Loading Contact';
  if (pathname === '/admin') return 'Loading Admin';
  return 'Loading Page';
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const isFirstMount = useRef(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loaderDuration, setLoaderDuration] = useState(650);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const delay = reducedMotion ? 60 : isFirstMount.current ? 650 : 380;
    isFirstMount.current = false;

    setLoaderDuration(delay);
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), delay);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-paper text-ink">
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen
            key={`loader-${pathname}`}
            label={getRouteLabel(pathname)}
            durationMs={loaderDuration}
          />
        )}
      </AnimatePresence>

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 w-full sm:w-[70%] mx-auto px-6 sm:px-0 min-h-[70vh]">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};
