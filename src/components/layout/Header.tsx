import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { NAV_ROUTES, SUBMIT_CTA } from '../../data/uiverseData';
import { cn } from '../../lib/utils';

function BrandMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <rect x="6.5" y="6.5" width="5" height="5" rx="1.25" fill="var(--accent)" />
      <rect
        x="13.5"
        y="6.5"
        width="4"
        height="11"
        rx="1.25"
        fill="var(--ink-primary)"
      />
      <rect
        x="6.5"
        y="13.5"
        width="5"
        height="4"
        rx="1.25"
        fill="var(--ink-primary)"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function Header() {
  const location = useLocation();

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className="relative w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      style={{ zIndex: 'var(--z-header)' }}
    >
      <div className="studio-container">
        {/* Top bar row */}
        <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg py-1 pr-2 text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <BrandMark />
            <span className="font-display text-[26px] leading-none tracking-[-0.02em]">
              UIverse
            </span>
          </Link>

          {/* Desktop inline navigation */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {NAV_ROUTES.map((route) => {
              const active = isRouteActive(route.path);
              return (
                <Link
                  key={route.id}
                  to={route.path}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-2 text-[14px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] xl:px-3',
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  )}
                >
                  <span>{route.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute bottom-1 left-2 right-2 h-[2px] origin-center rounded-full bg-[var(--accent)] transition-[transform,opacity] duration-150 xl:left-3 xl:right-3',
                      active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right single CTA */}
          <Link
            to={SUBMIT_CTA.path}
            aria-current={isRouteActive(SUBMIT_CTA.path) ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-[13px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:px-4',
              isRouteActive(SUBMIT_CTA.path)
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--ink-on-accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
            )}
          >
            <span>{SUBMIT_CTA.label}</span>
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile & Tablet visible 4x2 pill tab grid (zero hamburger menu) */}
        <nav
          aria-label="Mobile and tablet navigation"
          className="grid grid-cols-4 gap-1.5 border-t border-[var(--border-hairline)] py-2.5 lg:hidden"
        >
          {NAV_ROUTES.map((route) => {
            const active = isRouteActive(route.path);
            return (
              <Link
                key={route.id}
                to={route.path}
                aria-label={route.label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[40px] min-w-0 items-center justify-center rounded-xl px-1.5 text-center font-sans text-[12px] font-medium leading-tight transition-[transform,opacity] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)]'
                )}
              >
                <span className="truncate">{route.shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Header;
