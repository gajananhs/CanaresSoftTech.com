import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-canvas pt-[4.5rem]" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="h-px w-40 overflow-hidden bg-ink-900/10">
          <div className="h-full w-1/3 animate-[route-load_1.1s_ease-in-out_infinite] bg-signal" />
        </div>
        <span className="label-mono text-steel-400">Loading</span>
      </div>
    </div>
  );
}

export function SiteLayout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  useDocumentMeta(pathname);
  useRevealOnScroll(pathname);

  // On client-side navigation: reset scroll (or jump to hash) and move focus for assistive tech.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Suspense fallback={<RouteFallback />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
