import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Clock,
  X,
} from '@phosphor-icons/react';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import {
  FIELD_GUIDES,
  STUDIO_COUNTS,
  type FieldGuide,
} from '../data/uiverseData';
import type { AgentName } from '../components/build/buildSequence';

const GUIDE_AGENTS: AgentName[] = ['Atlas', 'Type', 'Prism', 'Frame', 'Pulse'];

export function GuidesPage() {
  const [activeGuide, setActiveGuide] = useState<FieldGuide | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const featuredGuide = FIELD_GUIDES[0];
  const remainingGuides = FIELD_GUIDES.slice(1);

  const openGuide = (guide: FieldGuide, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setActiveGuide(guide);
  };

  const closeGuide = () => {
    setActiveGuide(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!activeGuide) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveGuide(null);
        window.setTimeout(() => {
          lastTriggerRef.current?.focus();
        }, 0);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [activeGuide]);

  return (
    <div className="studio-container space-y-8 py-8 sm:space-y-10 sm:py-10">
      <PageBanner
        title="Field guides"
        subtitle="Short engineering notes explaining the color contrast, compositor motion, keyboard focus, and layout decisions behind every surface in UIverse."
        pastelVar="var(--pastel-sand)"
        countLabel={`${STUDIO_COUNTS.guides} reading notes`}
      />

      {featuredGuide && (
        <section data-section="">
          <BuildReveal
            as="article"
            agent="Atlas"
            log="placed featured field guide"
            tone="sand"
            className="rounded-[20px]"
          >
            <div className="overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] bg-[var(--pastel-sand)] p-7 sm:p-9 md:col-span-5 md:border-b-0 md:border-r">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-1 font-sans text-[12px] font-medium text-[var(--ink-primary)]">
                    Featured guide
                  </span>
                  <BookOpenText
                    size={20}
                    className="text-[var(--ink-secondary)]"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
                    {featuredGuide.date}
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.08] text-[var(--ink-primary)]">
                    {featuredGuide.topic}
                  </p>
                </div>

                <div className="flex items-center gap-2 font-sans text-[13px] text-[var(--ink-secondary)]">
                  <Clock size={15} aria-hidden="true" />
                  <span className="tabular-nums">{featuredGuide.readTime}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 p-7 sm:p-9 md:col-span-7">
                <div>
                  <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.015em] text-[var(--ink-primary)] text-balance">
                    {featuredGuide.title}
                  </h2>
                  <p className="mt-4 max-w-[60ch] font-sans text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-[16px]">
                    {featuredGuide.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                  <div>
                    <p className="font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                      {featuredGuide.author}
                    </p>
                    <p className="font-sans text-[12px] text-[var(--ink-muted)]">
                      {featuredGuide.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openGuide(featuredGuide, e.currentTarget)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 font-sans text-[13px] font-medium text-white transition-[transform,opacity] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                  >
                    <span>Read guide</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            </div>
          </BuildReveal>
        </section>
      )}

      <section data-section="">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {remainingGuides.map((guide, index) => (
            <BuildReveal
              key={guide.id}
              as="article"
              agent={GUIDE_AGENTS[index % GUIDE_AGENTS.length]}
              log={`typeset ${guide.topic}`}
              tone="sand"
              className="h-full rounded-[20px]"
            >
              <div className="flex h-full flex-col justify-between gap-6 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-[transform,opacity] duration-150 hover:-translate-y-0.5 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[var(--pastel-sand)] px-2.5 py-0.5 font-sans text-[12px] font-medium text-[var(--ink-primary)]">
                      {guide.topic}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {guide.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.75rem] leading-[1.15] tracking-[-0.01em] text-[var(--ink-primary)] text-balance">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 max-w-[56ch] font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {guide.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <div>
                    <p className="font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                      {guide.author}
                    </p>
                    <p className="font-sans text-[12px] text-[var(--ink-muted)] tabular-nums">
                      {guide.readTime}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openGuide(guide, e.currentTarget)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
                  >
                    <span>Open note</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </BuildReveal>
          ))}

          <BuildReveal
            as="aside"
            agent="Audit"
            log="linked guide contribution card"
            tone="sand"
            className="h-full rounded-[20px]"
          >
            <div className="flex h-full flex-col justify-between gap-5 rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 sm:p-7">
              <div>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Contribute
                </span>
                <h3 className="mt-3 font-display text-[1.75rem] leading-[1.15] text-[var(--ink-primary)]">
                  Document a pattern from your own system
                </h3>
                <p className="mt-2 max-w-[46ch] font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                  Share a compact field note or interactive pattern in the local preview submission form.
                </p>
              </div>
              <div>
                <Link
                  to="/submit"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
                >
                  <span>Submit UI or guide</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </BuildReveal>
        </div>
      </section>

      <AnimatePresence>
        {activeGuide && (
          <div
            className="fixed inset-0 flex justify-end"
            style={{ zIndex: 'var(--z-modal)' }}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.2 }}
              onClick={closeGuide}
              aria-hidden="true"
              className="fixed inset-0 bg-[#141923]/35"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="guide-drawer-title"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{
                duration: prefersReducedMotion ? 0.12 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              style={{ boxShadow: 'var(--shadow-hud)' }}
            >
              <header className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-5 sm:px-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full bg-[var(--pastel-sand)] px-2.5 py-0.5 font-sans text-[12px] font-medium text-[var(--ink-primary)]">
                      {activeGuide.topic}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {activeGuide.date}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {activeGuide.readTime}
                    </span>
                  </div>
                  <h2
                    id="guide-drawer-title"
                    className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.4rem)] leading-[1.12] tracking-[-0.015em] text-[var(--ink-primary)] text-balance"
                  >
                    {activeGuide.title}
                  </h2>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeGuide}
                  aria-label="Close guide reader"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-[transform,opacity] duration-150 hover:text-[var(--ink-primary)] active:scale-[0.96]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-9">
                <div className="max-w-[65ch]">
                  <div className="mb-7 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                    <div>
                      <p className="font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                        {activeGuide.author}
                      </p>
                      <p className="font-sans text-[13px] text-[var(--ink-muted)]">
                        {activeGuide.role}
                      </p>
                    </div>
                  </div>

                  <p className="font-sans text-[16px] font-medium leading-relaxed text-[var(--ink-primary)]">
                    {activeGuide.summary}
                  </p>

                  <div className="mt-6 space-y-5 font-sans text-[15px] leading-[1.72] text-[var(--ink-secondary)]">
                    {activeGuide.bodyParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--pastel-sand)]/60 p-5 sm:p-6">
                    <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      Key takeaway
                    </p>
                    <p className="mt-2 font-sans text-[15px] font-medium leading-relaxed text-[var(--ink-primary)]">
                      {activeGuide.keyTakeaway}
                    </p>
                  </div>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-4 sm:px-8">
                <span className="font-sans text-[12px] text-[var(--ink-muted)]">
                  Press Escape to close
                </span>
                <button
                  type="button"
                  onClick={closeGuide}
                  className="inline-flex min-h-[38px] items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
                >
                  Done reading
                </button>
              </footer>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GuidesPage;
