import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from '@phosphor-icons/react';
import { TEMPLATES, type TemplateItem } from '../data/uiverseData';
import { cn } from '../lib/utils';
import type { AgentName } from '../components/build/buildSequence';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import { CopyButton } from '../components/layout/CopyButton';
import { TemplatePreview } from '../components/previews/TemplatePreview';

type TemplateFilter = 'all' | 'editorial' | 'catalog' | 'product';

const TEMPLATE_AGENTS: AgentName[] = ['Frame', 'Grid', 'Atlas', 'Vector'];

function getTemplateGroup(template: TemplateItem): Exclude<TemplateFilter, 'all'> {
  if (
    template.previewType === 'docs-handbook' ||
    template.previewType === 'release-notes'
  ) {
    return 'editorial';
  }
  if (
    template.previewType === 'directory-index' ||
    template.previewType === 'changelog-feed'
  ) {
    return 'catalog';
  }
  return 'product';
}

const FILTER_OPTIONS: { id: TemplateFilter; label: string }[] = [
  { id: 'all', label: 'All layouts' },
  { id: 'editorial', label: 'Editorial & Docs' },
  { id: 'catalog', label: 'Directory & Changelog' },
  { id: 'product', label: 'Studio & Pricing' },
];

export function TemplatesPage() {
  const [selected, setSelected] = useState<TemplateItem | null>(null);
  const [filter, setFilter] = useState<TemplateFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleTemplates = useMemo(() => {
    if (filter === 'all') return TEMPLATES;
    return TEMPLATES.filter((t) => getTemplateGroup(t) === filter);
  }, [filter]);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <div className="studio-container space-y-8 py-8 sm:py-10">
      <PageBanner
        title="Templates"
        subtitle="Architectural page blueprints rendered as clean CSS Grid wireframes. Inspect any layout to review its section stack, responsive rules, and starter JSX."
        pastelVar="var(--pastel-mint)"
        countLabel={`${TEMPLATES.length} layout blueprints`}
      />

      <section data-section="" className="space-y-6">
        <BuildReveal
          agent="Grid"
          log="wired blueprint filters"
          label="Blueprint filters"
          tone="mint"
          as="div"
          className="rounded-[14px]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                const count =
                  opt.id === 'all'
                    ? TEMPLATES.length
                    : TEMPLATES.filter((t) => getTemplateGroup(t) === opt.id).length;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(opt.id)}
                    className={cn(
                      'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                    )}
                  >
                    <span>{opt.label}</span>
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
              {visibleTemplates.length} shown
            </span>
          </div>
        </BuildReveal>

        {visibleTemplates.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {visibleTemplates.map((template, idx) => (
              <BuildReveal
                key={template.id}
                as="article"
                agent={TEMPLATE_AGENTS[idx % TEMPLATE_AGENTS.length]}
                log={`drafted ${template.name}`}
                label={template.name}
                tone="mint"
                className="min-w-0 rounded-[20px]"
              >
                <div className="flex h-full min-w-0 flex-col rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                  <TemplatePreview
                    previewType={template.previewType}
                    pastelVar={template.pastelVar}
                  />

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                        {template.domain}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {template.sections.length} sections
                      </span>
                    </div>

                    <h2 className="mt-1 font-display text-[28px] leading-[1.1] tracking-[-0.01em] text-[var(--ink-primary)]">
                      {template.name}
                    </h2>
                    <p className="mt-1.5 font-mono text-[12px] text-[var(--accent-hover)]">
                      {template.layoutPattern}
                    </p>
                    <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                      {template.summary}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                      <CopyButton
                        code={template.starterCode}
                        label="Copy JSX"
                        variant="subtle"
                        toastMessage={`Copied ${template.name} JSX`}
                      />
                      <button
                        type="button"
                        onClick={() => setSelected(template)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span>Inspect blueprint</span>
                        <ArrowRight size={14} weight="bold" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </BuildReveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <h2 className="font-display text-[32px] leading-tight text-[var(--ink-primary)]">
              No blueprints in this filter
            </h2>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-[13px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Accessible Slide-Over Blueprint Drawer */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[70] flex justify-end">
            <motion.button
              type="button"
              aria-label="Close blueprint drawer"
              onClick={() => setSelected(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.2 }}
              className="fixed inset-0 cursor-default bg-[#1F1B18]/30"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="blueprint-drawer-title"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.12 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 flex h-full w-full max-w-[560px] flex-col overflow-hidden border-l border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              style={{ boxShadow: 'var(--shadow-hud)' }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    {selected.domain}
                  </p>
                  <h2
                    id="blueprint-drawer-title"
                    className="mt-1 font-display text-[32px] leading-[1.08] tracking-[-0.015em] text-[var(--ink-primary)]"
                  >
                    {selected.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close drawer"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-[transform,color] duration-150 hover:text-[var(--ink-primary)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <X size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="code-scroll flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <TemplatePreview
                  previewType={selected.previewType}
                  pastelVar={selected.pastelVar}
                  className="h-[240px]"
                />

                <div>
                  <h3 className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    Layout pattern
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[var(--ink-primary)]">
                    {selected.layoutPattern}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {selected.summary}
                  </p>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-5">
                  <h3 className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    Section stack
                  </h3>
                  <ol className="mt-3 divide-y divide-[var(--border-hairline)] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                    {selected.sections.map((section, idx) => (
                      <li
                        key={section}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-[var(--ink-primary)]"
                      >
                        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-5">
                  <h3 className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                    Responsive behavior
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {selected.responsiveNotes}
                  </p>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <h3 className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      Starter layout JSX
                    </h3>
                    <CopyButton
                      code={selected.starterCode}
                      label="Copy starter"
                      variant="primary"
                      toastMessage={`Copied ${selected.name} starter JSX`}
                    />
                  </div>
                  <pre className="code-scroll overflow-x-auto rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[12px] leading-[1.6] text-[var(--ink-primary)]">
                    <code>{selected.starterCode}</code>
                  </pre>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default TemplatesPage;
