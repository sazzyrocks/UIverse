import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowCounterClockwise } from '@phosphor-icons/react';
import { NAV_ROUTES, SUBMIT_CTA } from '../../data/uiverseData';
import { useBuildActions, useBuildRefs } from '../build/BuildProvider';
import { BuildReveal } from '../build/BuildReveal';

function FooterInner() {
  const { replayBuild } = useBuildActions();
  const { isPlaying } = useBuildRefs();

  return (
    <div data-section="" className="mt-16 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <BuildReveal
        id="build-footer"
        agent="Conductor"
        log="closed the studio footer"
        label="Studio footer"
        dimensions="1216 x 180"
        tone="neutral"
        as="footer"
      >
      <div className="studio-container py-10 sm:py-12">
        {/* Top row */}
        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex items-baseline gap-2 rounded-md text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className="font-display text-[28px] leading-none tracking-[-0.02em]">
                UIverse
              </span>
            </Link>
            <p className="mt-1.5 max-w-md font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              An editorial studio of interactive UI primitives, layout blueprints, motion specs, and copyable tokens.
            </p>
          </div>

          <button
            type="button"
            onClick={replayBuild}
            disabled={isPlaying}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] active:scale-[0.98] disabled:cursor-default disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:self-auto"
          >
            <ArrowCounterClockwise size={15} weight="bold" aria-hidden="true" />
            <span>Replay the build</span>
          </button>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {NAV_ROUTES.map((route) => (
              <Link
                key={route.id}
                to={route.path}
                className="font-sans text-[13px] font-medium text-[var(--ink-secondary)] transition-opacity duration-150 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {route.label}
              </Link>
            ))}
            <Link
              to={SUBMIT_CTA.path}
              className="font-sans text-[13px] font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {SUBMIT_CTA.label}
            </Link>
          </nav>

          <p className="font-mono text-[12px] text-[var(--ink-muted)]">
            Local studio edition — no analytics or external trackers.
          </p>
        </div>
      </div>
      </BuildReveal>
    </div>
  );
}

export const Footer = memo(FooterInner);

export default Footer;
