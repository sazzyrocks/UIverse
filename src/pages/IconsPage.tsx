import { useCallback, useMemo, useState } from 'react';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { BuildReveal } from '../components/build/BuildReveal';
import { CopyButton } from '../components/layout/CopyButton';
import { PageBanner } from '../components/layout/PageBanner';
import { useToast } from '../components/layout/Toast';
import { cn } from '../lib/utils';
import {
  ICON_SHAPES,
  STUDIO_COUNTS,
  type IconCategory,
  type IconShapeItem,
} from '../data/uiverseData';
import type { AgentName } from '../components/build/buildSequence';

const ICON_AGENTS: AgentName[] = ['Vector', 'Grid', 'Token', 'Prism', 'Pulse', 'Frame'];

const ICON_CATEGORIES: { id: 'all' | IconCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'interface', label: 'Interface' },
  { id: 'layout', label: 'Layout' },
  { id: 'arrows', label: 'Arrows' },
  { id: 'system', label: 'System' },
];

const SIZE_OPTIONS = [16, 24, 32, 40] as const;

const TINT_OPTIONS = [
  { id: 'ink', label: 'Espresso ink', hex: '#1F1B18' },
  { id: 'accent', label: 'Terracotta accent', hex: '#C2410C' },
  { id: 'umber', label: 'Warm umber', hex: '#6B6058' },
] as const;

async function copySvgMarkup(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function IconsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | IconCategory>('all');
  const [size, setSize] = useState<(typeof SIZE_OPTIONS)[number]>(24);
  const [tintId, setTintId] = useState<(typeof TINT_OPTIONS)[number]['id']>('ink');
  const [selectedId, setSelectedId] = useState<string>(ICON_SHAPES[0]?.id ?? '');
  const { showToast } = useToast();

  const activeTint = useMemo(
    () => TINT_OPTIONS.find((item) => item.id === tintId) ?? TINT_OPTIONS[0],
    [tintId]
  );

  const filteredIcons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_SHAPES.filter((icon) => {
      if (category !== 'all' && icon.category !== category) return false;
      if (!q) return true;
      return (
        icon.name.toLowerCase().includes(q) ||
        icon.category.toLowerCase().includes(q) ||
        icon.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const selectedIcon: IconShapeItem | null = useMemo(() => {
    const direct = ICON_SHAPES.find((item) => item.id === selectedId);
    if (direct) return direct;
    return filteredIcons[0] ?? ICON_SHAPES[0] ?? null;
  }, [selectedId, filteredIcons]);

  const handleSelectAndCopy = useCallback(
    async (icon: IconShapeItem) => {
      setSelectedId(icon.id);
      const ok = await copySvgMarkup(icon.svgMarkup);
      if (ok) {
        showToast(`Copied ${icon.name} SVG`, 'success');
      } else {
        showToast('Selected mark (copy from inspector below)', 'default');
      }
    },
    [showToast]
  );

  const handleResetFilters = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <div className="studio-container space-y-8 py-8 sm:space-y-10 sm:py-10">
      <PageBanner
        title="Vector marks"
        subtitle="Minimalist single-stroke geometric SVG symbols tuned to 1.5px stroke weight. Preview across sizes and ink tints, then click any tile to copy clean markup."
        pastelVar="var(--pastel-sage)"
        countLabel={`${STUDIO_COUNTS.icons} geometric marks, 24x24 viewBox`}
      />

      <section data-section="">
        <BuildReveal
          agent="Vector"
          log="wired vector controls"
          tone="sage"
          as="div"
          className="rounded-[20px]"
        >
          <div className="paper-card space-y-5 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-h-[42px] w-full items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 focus-within:border-[var(--accent)] focus-within:bg-[var(--bg-surface)] lg:max-w-xs">
              <MagnifyingGlass
                size={16}
                className="shrink-0 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search vector marks"
                placeholder="Search marks or keywords..."
                className="w-full bg-transparent font-sans text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by icon category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {ICON_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                const count =
                  cat.id === 'all'
                    ? ICON_SHAPES.length
                    : ICON_SHAPES.filter((item) => item.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={cn(
                      'inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 font-sans text-[13px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.98]',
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
          </div>

          <div className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-sans text-[12px] font-medium text-[var(--ink-muted)]">
                Size
              </span>
              <div
                role="group"
                aria-label="Preview icon size"
                className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5"
              >
                {SIZE_OPTIONS.map((opt) => {
                  const active = size === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSize(opt)}
                      aria-pressed={active}
                      className={cn(
                        'min-h-[32px] rounded-md px-3 font-mono text-[12px] font-medium tabular-nums transition-[transform,opacity] duration-150 active:scale-[0.97]',
                        active
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-xs)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      )}
                    >
                      {opt}px
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-sans text-[12px] font-medium text-[var(--ink-muted)]">
                Stroke tint
              </span>
              <div
                role="group"
                aria-label="Preview stroke tint"
                className="flex flex-wrap items-center gap-1.5"
              >
                {TINT_OPTIONS.map((tint) => {
                  const active = tintId === tint.id;
                  return (
                    <button
                      key={tint.id}
                      type="button"
                      onClick={() => setTintId(tint.id)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex min-h-[34px] items-center gap-2 rounded-lg border px-3 font-sans text-[12px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.98]',
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full border border-[var(--border-strong)]"
                        style={{ backgroundColor: tint.hex }}
                      />
                      <span>{tint.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
              Showing {filteredIcons.length} of {ICON_SHAPES.length}
            </span>
          </div>
          </div>
        </BuildReveal>
      </section>

      <section data-section="">
        {filteredIcons.length === 0 ? (
          <div className="flex flex-col items-center rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-14 text-center">
            <h2 className="font-display text-[2rem] leading-tight text-[var(--ink-primary)]">
              No marks match that filter
            </h2>
            <p className="mt-2 max-w-md font-sans text-[14px] text-[var(--ink-secondary)]">
              Try a broader keyword like grid, arrow, or curve, or reset the active category filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
            {filteredIcons.map((icon, index) => {
              const isSelected = selectedIcon?.id === icon.id;
              const agent = ICON_AGENTS[index % ICON_AGENTS.length];
              return (
                <BuildReveal
                  key={icon.id}
                  as="div"
                  agent={agent}
                  log={`drew ${icon.name}`}
                  tone="sage"
                  className="h-full rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectAndCopy(icon)}
                    aria-pressed={isSelected}
                    aria-label={`Copy ${icon.name} SVG markup`}
                    className={cn(
                      'group flex h-full min-h-[144px] w-full flex-col items-center justify-between rounded-2xl border bg-[var(--bg-surface)] p-4 text-center transition-[transform,opacity] duration-150 active:scale-[0.98]',
                      isSelected
                        ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                        : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:-translate-y-0.5'
                    )}
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
                      <span>{icon.category}</span>
                      {isSelected && (
                        <span className="font-sans text-[10px] font-medium text-[var(--accent)]">
                          Selected
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 items-center justify-center py-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                        style={{
                          width: `${size}px`,
                          height: `${size}px`,
                          color: activeTint.hex,
                        }}
                        dangerouslySetInnerHTML={{ __html: icon.svgMarkup }}
                      />
                    </div>

                    <span className="w-full truncate font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                      {icon.name}
                    </span>
                  </button>
                </BuildReveal>
              );
            })}
          </div>
        )}
      </section>

      {selectedIcon && (
        <section data-section="">
          <BuildReveal
            agent="Token"
            log="mounted SVG inspector"
            tone="sage"
            as="div"
            className="rounded-[20px]"
          >
            <div
              aria-label="Selected icon SVG inspector"
              className="paper-card p-5 sm:p-6"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
                <div className="flex shrink-0 items-center gap-4 lg:w-64">
                  <div className="specimen-grid flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-hairline)]">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                      style={{
                        width: `${Math.max(size, 28)}px`,
                        height: `${Math.max(size, 28)}px`,
                        color: activeTint.hex,
                      }}
                      dangerouslySetInnerHTML={{ __html: selectedIcon.svgMarkup }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-[1.5rem] leading-tight text-[var(--ink-primary)]">
                      {selectedIcon.name}
                    </h2>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      viewBox &quot;{selectedIcon.viewBox}&quot;
                    </p>
                    <p className="mt-1 font-sans text-[12px] text-[var(--ink-secondary)]">
                      Stroke 1.5px, {size}px preview
                    </p>
                  </div>
                </div>

                <div className="min-w-0 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      Clean inline SVG markup
                    </span>
                    <CopyButton
                      code={selectedIcon.svgMarkup}
                      label="Copy SVG"
                      variant="primary"
                      toastMessage={`Copied ${selectedIcon.name} SVG`}
                    />
                  </div>
                  <pre className="code-scroll overflow-x-auto font-mono text-[12px] leading-relaxed text-[var(--ink-primary)]">
                    <code>{selectedIcon.svgMarkup}</code>
                  </pre>
                </div>
              </div>
            </div>
          </BuildReveal>
        </section>
      )}
    </div>
  );
}

export default IconsPage;
