import { useMemo, useState } from 'react';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import {
  COMPONENT_CATEGORIES,
  UI_COMPONENTS,
  type ComponentCategory,
  type UIComponentItem,
} from '../data/uiverseData';
import { cn } from '../lib/utils';
import type { AgentName } from '../components/build/buildSequence';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import { CopyButton } from '../components/layout/CopyButton';
import { ComponentPreview } from '../components/previews/ComponentPreview';

type CardTab = 'preview' | 'code';

const COMPONENT_AGENTS: AgentName[] = [
  'Frame',
  'Grid',
  'Motion',
  'Token',
  'Vector',
  'Pulse',
  'Audit',
  'Prism',
];

function ComponentSpecimenCard({ item }: { item: UIComponentItem }) {
  const [tab, setTab] = useState<CardTab>('preview');
  const categoryLabel =
    COMPONENT_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
              {categoryLabel}
            </span>
          </div>
          <h2 className="mt-0.5 font-display text-[26px] leading-[1.12] tracking-[-0.01em] text-[var(--ink-primary)]">
            {item.name}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={`${item.name} view mode`}
          className="inline-flex shrink-0 items-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5"
        >
          {(['preview', 'code'] as const).map((mode) => {
            const active = tab === mode;
            return (
              <button
                key={mode}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(mode)}
                className={cn(
                  'min-h-[30px] cursor-pointer rounded-[8px] px-3 text-[12px] font-medium capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]',
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                )}
                style={active ? { boxShadow: 'var(--shadow-xs)' } : undefined}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage or Code pane */}
      <div className="min-h-[214px] flex-1 border-b border-[var(--border-hairline)]">
        {tab === 'preview' ? (
          <div className="specimen-grid flex h-full min-h-[214px] items-center justify-center p-6">
            <ComponentPreview previewKey={item.previewKey} />
          </div>
        ) : (
          <div className="relative flex h-full min-h-[214px] flex-col bg-[var(--bg-canvas)]">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2">
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {item.id}.tsx
              </span>
              <CopyButton
                code={item.code}
                label="Copy snippet"
                variant="subtle"
                toastMessage={`Copied ${item.name}`}
              />
            </div>
            <pre className="code-scroll max-h-[260px] flex-1 overflow-auto p-4 font-mono text-[12px] leading-[1.6] text-[var(--ink-primary)]">
              <code>{item.code}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Metadata footer */}
      <div className="flex flex-col gap-3 px-5 py-4">
        <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
          {item.usageNote}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          {tab === 'preview' && (
            <CopyButton
              code={item.code}
              label="Copy code"
              variant="subtle"
              toastMessage={`Copied ${item.name}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function ComponentsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | ComponentCategory>('all');

  const filteredComponents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UI_COMPONENTS.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.usageNote.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <div className="studio-container space-y-8 py-8 sm:py-10">
      <PageBanner
        title="Components"
        subtitle="Interactive React and Tailwind v4 primitives built for warm editorial surfaces. Test each control live, then toggle to copy clean source markup."
        pastelVar="var(--pastel-ice)"
        countLabel={`${UI_COMPONENTS.length} interactive components`}
      />

      <section data-section="" className="space-y-6">
        {/* Search + category filter bar */}
        <BuildReveal
          agent="Grid"
          log="wired filter and search bar"
          label="Filter toolbar"
          tone="ice"
          as="div"
          className="rounded-[14px]"
        >
          <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {COMPONENT_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                const count =
                  cat.id === 'all'
                    ? UI_COMPONENTS.length
                    : UI_COMPONENTS.filter((c) => c.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                    )}
                  >
                    <span>{cat.label}</span>
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex min-h-[40px] w-full items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 focus-within:border-[var(--accent)] lg:w-[260px]">
                <MagnifyingGlass
                  size={15}
                  className="shrink-0 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search components..."
                  aria-label="Search components"
                  className="w-full bg-transparent text-[13px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
              <span className="hidden shrink-0 font-mono text-[12px] text-[var(--ink-muted)] tabular-nums sm:inline">
                {filteredComponents.length} shown
              </span>
            </div>
          </div>
        </BuildReveal>

        {/* 2-column specimen grid or empty state */}
        {filteredComponents.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {filteredComponents.map((item, idx) => (
              <BuildReveal
                key={item.id}
                as="article"
                agent={COMPONENT_AGENTS[idx % COMPONENT_AGENTS.length]}
                log={`placed ${item.name}`}
                label={item.name}
                tone="ice"
                className="min-w-0 rounded-[20px]"
              >
                <ComponentSpecimenCard item={item} />
              </BuildReveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <h2 className="font-display text-[32px] leading-tight text-[var(--ink-primary)]">
              No components match those filters
            </h2>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              Nothing matched {query ? `"${query}"` : 'your current selection'}. Reset the filters to view all {UI_COMPONENTS.length} interactive primitives.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default ComponentsPage;
