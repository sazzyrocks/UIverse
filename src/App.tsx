import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { BuildProvider, useBuildRefs } from './components/build/BuildProvider';
import { AgentCursors } from './components/build/AgentCursors';
import { BuildHud } from './components/build/BuildHud';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ToastProvider } from './components/layout/Toast';
import HomePage from './pages/HomePage';

const ComponentsPage = lazy(() => import('./pages/ComponentsPage'));
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const MotionPage = lazy(() => import('./pages/MotionPage'));
const TokensPage = lazy(() => import('./pages/TokensPage'));
const TypographyPage = lazy(() => import('./pages/TypographyPage'));
const IconsPage = lazy(() => import('./pages/IconsPage'));
const GuidesPage = lazy(() => import('./pages/GuidesPage'));
const SubmitPage = lazy(() => import('./pages/SubmitPage'));

function RouteFallback() {
  return (
    <div className="studio-container min-h-[60dvh] py-8" aria-busy="true" aria-live="polite">
      <div className="h-44 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]" />
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-56 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
        <div className="h-56 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="studio-container py-20">
      <div className="mx-auto max-w-xl rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center">
        <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">404</p>
        <h1 className="mt-2 font-display text-4xl text-[var(--ink-primary)]">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          That route does not exist in the UIverse studio index. Head back to the main canvas to browse components, templates, and tokens.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 text-sm font-medium text-white transition-transform duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            Back to home
          </Link>
          <Link
            to="/components"
            className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Browse components
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const { pageRef, isPlaying } = useBuildRefs();

  return (
    <>
      <ScrollToTop />
      <div
        ref={pageRef}
        data-build-playing={isPlaying ? '' : undefined}
        className="relative flex min-h-[100dvh] flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
      >
        <AgentCursors />
        <Header />
        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/components" element={<ComponentsPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/motion" element={<MotionPage />} />
              <Route path="/tokens" element={<TokensPage />} />
              <Route path="/typography" element={<TypographyPage />} />
              <Route path="/icons" element={<IconsPage />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/submit" element={<SubmitPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      <BuildHud />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <BuildProvider>
            <AppShell />
          </BuildProvider>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
