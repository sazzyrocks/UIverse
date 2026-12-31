import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react';
import {
  BENTO_SECTIONS,
  LATEST_ADDITIONS,
  STUDIO_COUNTS,
  SYSTEM_MATRIX,
  type SystemMatrixDomain,
} from '../data/uiverseData';
import { BuildReveal, type BuildTone } from '../components/build/BuildReveal';
import { cn } from '../lib/utils';

const BENTO_TONE_MAP: Record<string, BuildTone> = {
  components: 'ice',
  templates: 'mint',
  motion: 'cream',
  tokens: 'blush',
  typography: 'lavender',
  icons: 'sage',
  guides: 'sand',
};

const PRINCIPLE_AGENTS = ['Token', 'Motion', 'Audit', 'Grid'] as const;
const BENTO_AGENTS = ['Frame', 'Grid', 'Motion', 'Token', 'Type', 'Vector'] as const;

const STAT_ITEMS = [
  {
    id: 'components',
    value: STUDIO_COUNTS.components,
    label: 'Components',
    path: '/components',
  },
  {
    id: 'templates',
    value: STUDIO_COUNTS.templates,
    label: 'Templates',
    path: '/templates',
  },
  {
    id: 'motion',
    value: STUDIO_COUNTS.motion,
    label: 'Motion presets',
    path: '/motion',
  },
  {
    id: 'tokens',
    value: STUDIO_COUNTS.tokens,
    label: 'Design tokens',
    path: '/tokens',
  },
];

const PRINCIPLES = [
  {
    id: 'token-discipline',
    title: 'Token discipline',
    caption: 'Every surface, ink step, and hairline reads from one exported CSS variable map.',
    visual: 'tokens' as const,
  },
  {
    id: 'compositor-motion',
    title: 'Compositor motion',
    caption: 'Transitions animate transform and opacity only, honoring reduced-motion preferences.',
    visual: 'motion' as const,
  },
  {
    id: 'keyboard-focus',
    title: 'Keyboard focus',
    caption: 'Visible 2px terracotta outlines and predictable Escape handling keep flows reachable.',
    visual: 'focus' as const,
  },
  {
    id: 'mobile-ergonomics',
    title: 'Mobile ergonomics',
    caption: 'Minimum 40px touch targets and visible pill navigation keep every route one tap away.',
    visual: 'mobile' as const,
  },
];

function HeroSpecimenWidget() {
  const [tab, setTab] = useState<'preview' | 'token'>('preview');
  const [saved, setSaved] = useState(false);

  return (
    <div
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
      style={{ boxShadow: 'var(--shadow-sm)' }}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-[var(--ink-muted)]">
          <span className="hidden sm:inline">specimen / </span>action-bar
        </span>

        <div
          role="tablist"
          aria-label="Hero specimen view"
          className="relative grid shrink-0 grid-cols-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0.5 left-0.5 top-0.5 w-[calc(50%-2px)] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-transform duration-150"
            style={{
              transform:
                tab === 'preview'
                  ? 'translate3d(0, 0, 0)'
                  : 'translate3d(100%, 0, 0)',
              transitionTimingFunction: 'var(--ease-editorial)',
            }}
          />
          {(['preview', 'token'] as const).map((mode) => {
            const active = tab === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(mode)}
                className={cn(
                  'relative z-10 min-h-[28px] cursor-pointer rounded-md px-2 font-sans text-[12px] font-medium capitalize transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] sm:px-2.5',
                  active
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                )}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'preview' ? (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-sans text-[14px] font-medium text-[var(--ink-primary)]">
                Warm paper button
              </p>
              <p className="font-sans text-[12px] text-[var(--ink-muted)]">
                Click to inspect tactile feedback state.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSaved((prev) => !prev)}
              className={cn(
                'inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 font-sans text-[13px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                saved
                  ? 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'bg-[var(--accent)] text-[var(--ink-on-accent)] hover:bg-[var(--accent-hover)]'
              )}
            >
              {saved && <Check size={14} weight="bold" aria-hidden="true" />}
              <span>{saved ? 'Saved state' : 'Try press'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
              scale(0.98)
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
              150ms
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--pastel-mint)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--status-success-ink)]">
              AA ready
            </span>
          </div>
        </div>
      ) : (
        <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 font-mono text-[11.5px] leading-relaxed text-[var(--ink-primary)]">
          <code>{`--accent: #c2410c;\n--accent-soft: #faeae2;\n--bg-canvas: #f4f1ec;\n--border-hairline: #ddd7cc;`}</code>
        </pre>
      )}
    </div>
  );
}

function PrincipleVisual({
  kind,
}: {
  kind: 'tokens' | 'motion' | 'focus' | 'mobile';
}) {
  if (kind === 'tokens') {
    const swatches = [
      { label: 'canvas', color: 'var(--bg-canvas)' },
      { label: 'surface', color: 'var(--bg-surface)' },
      { label: 'terracotta', color: 'var(--accent)' },
      { label: 'ink', color: 'var(--ink-primary)' },
    ];
    return (
      <div className="specimen-grid flex h-[148px] items-center justify-center rounded-xl border border-[var(--border-hairline)] px-5">
        <div className="grid w-full max-w-[320px] grid-cols-4 gap-2.5">
          {swatches.map((swatch) => (
            <div key={swatch.label} className="min-w-0 text-center">
              <div
                className="h-14 rounded-lg border border-[var(--border-hairline)]"
                style={{ backgroundColor: swatch.color }}
              />
              <span className="mt-1.5 block font-mono text-[11px] text-[var(--ink-muted)]">
                {swatch.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'motion') {
    return (
      <div className="specimen-grid flex h-[148px] items-center justify-center rounded-xl border border-[var(--border-hairline)] px-5">
        <svg
          viewBox="0 0 280 96"
          fill="none"
          aria-hidden="true"
          className="h-24 w-full max-w-[290px]"
        >
          <line
            x1="20"
            y1="78"
            x2="260"
            y2="78"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1="16"
            x2="20"
            y2="78"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1="47"
            x2="260"
            y2="47"
            stroke="var(--border-hairline)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M20 78 C 68 78, 72 16, 155 18 C 195 19, 222 20, 260 20"
            stroke="var(--accent)"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <circle cx="20" cy="78" r="4" fill="var(--ink-primary)" />
          <circle cx="116" cy="24" r="4" fill="var(--accent)" />
          <circle cx="260" cy="20" r="4" fill="var(--accent)" />
          <text
            x="256"
            y="67"
            textAnchor="end"
            fill="var(--ink-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            cubic-bezier(.22, 1, .36, 1)
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'focus') {
    return (
      <div className="specimen-grid flex h-[148px] items-center justify-center rounded-xl border border-[var(--border-hairline)] px-5">
        <div className="flex items-center gap-4">
          <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink-secondary)]">
            Tab
          </div>
          <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
            <path
              d="M1 6h20m0 0-4.5-4.5M21 6l-4.5 4.5"
              stroke="var(--ink-muted)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            className="rounded-lg bg-[var(--bg-surface)] px-4 py-2 font-sans text-[13px] font-medium text-[var(--ink-primary)]"
            style={{
              outline: '2px solid var(--accent)',
              outlineOffset: '3px',
              border: '1px solid var(--border-hairline)',
            }}
          >
            Save draft
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="specimen-grid flex h-[148px] items-center justify-center rounded-xl border border-[var(--border-hairline)] px-5">
      <div className="w-full max-w-[236px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {['Home', 'UI', 'Type', 'Docs'].map((item, idx) => (
            <div
              key={item}
              className={cn(
                'flex h-10 items-center justify-center rounded-lg font-sans text-[11px] font-medium',
                idx === 1
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
              )}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between px-0.5 font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
          <span>min-height: 40px</span>
          <span>4 columns</span>
        </div>
      </div>
    </div>
  );
}

function SystemAnatomyMap({
  domains,
  selectedId,
  onSelect,
}: {
  domains: SystemMatrixDomain[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <svg
      viewBox="0 0 560 308"
      role="group"
      aria-label="Interactive UIverse system coverage map"
      className="h-auto w-full select-none"
    >
      <rect
        x="0"
        y="0"
        width="560"
        height="308"
        rx="16"
        fill="var(--bg-canvas)"
      />
      {domains.map((domain) => {
        const active = domain.id === selectedId;
        const { x, y, w, h } = domain.gridBox;
        return (
          <g
            key={domain.id}
            role="button"
            tabIndex={0}
            aria-label={`${domain.label}: ${domain.count} ${domain.unit}`}
            aria-pressed={active}
            onClick={() => onSelect(domain.id)}
            onMouseEnter={() => onSelect(domain.id)}
            onFocus={() => onSelect(domain.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(domain.id);
              }
            }}
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            style={{
              opacity: active ? 1 : 0.88,
              transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx="12"
              fill={domain.pastelVar}
              stroke={active ? domain.accentHex : 'var(--border-hairline)'}
              strokeWidth={active ? 2.2 : 1}
            />
            <text
              x={x + 14}
              y={y + 28}
              fill="var(--ink-primary)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {domain.label}
            </text>
            <text
              x={x + 14}
              y={y + h - 18}
              fill="var(--ink-secondary)"
              fontSize="24"
              fontFamily="var(--font-display)"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {domain.count}
            </text>
            <text
              x={x + w - 14}
              y={y + h - 19}
              textAnchor="end"
              fill={active ? domain.accentHex : 'var(--ink-muted)'}
              fontSize="10.5"
              fontWeight="500"
              fontFamily="var(--font-mono)"
            >
              {active ? 'Active' : 'Inspect'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function HomePage() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>('components');
  const selectedDomain =
    SYSTEM_MATRIX.find((item) => item.id === selectedDomainId) ??
    SYSTEM_MATRIX[0];

  const standardBento = BENTO_SECTIONS.filter((s) => s.layoutSpan === 'card');
  const wideBento = BENTO_SECTIONS.find((s) => s.layoutSpan === 'wide');

  return (
    <div className="studio-container py-6 sm:py-8">
      {/* Section 1: Hero stage */}
      <section data-section="" id="build-hero">
        <BuildReveal
          agent="Palette"
          log="laid warm clay canvas"
          label="Hero stage"
          dimensions="1216 x 470"
          tone="sky"
          as="div"
          className="rounded-[20px]"
        >
          <div
            className="relative overflow-hidden rounded-[20px] border border-[var(--border-hairline)] px-6 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-12 lg:px-12 lg:pb-20 lg:pt-14"
            style={{ backgroundColor: 'var(--pastel-sky)' }}
          >
          {/* Calm architectural drafting motif (flat static SVG, zero animations) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 460"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Subtle drafting gridlines */}
            <g stroke="var(--ink-primary)" strokeOpacity="0.055" strokeWidth="1">
              <line x1="0" y1="92" x2="1200" y2="92" />
              <line x1="0" y1="184" x2="1200" y2="184" />
              <line x1="0" y1="276" x2="1200" y2="276" />
              <line x1="0" y1="368" x2="1200" y2="368" />
              <line x1="160" y1="0" x2="160" y2="460" />
              <line x1="360" y1="0" x2="360" y2="460" />
              <line x1="560" y1="0" x2="560" y2="460" />
              <line x1="760" y1="0" x2="760" y2="460" />
              <line x1="960" y1="0" x2="960" y2="460" />
              <line x1="1120" y1="0" x2="1120" y2="460" />
            </g>

            {/* Two quiet intersecting quarter-arcs */}
            <path
              d="M1200 460H860C860 272.223 1012.22 120 1200 120V460Z"
              fill="var(--bg-surface)"
              fillOpacity="0.42"
            />
            <path
              d="M860 460C860 272.223 1012.22 120 1200 120"
              stroke="var(--accent)"
              strokeOpacity="0.16"
              strokeWidth="1.25"
              strokeDasharray="5 5"
            />
            <path
              d="M0 0H260C260 143.594 143.594 260 0 260V0Z"
              fill="var(--bg-surface)"
              fillOpacity="0.32"
            />
            <path
              d="M260 0C260 143.594 143.594 260 0 260"
              stroke="var(--accent)"
              strokeOpacity="0.14"
              strokeWidth="1.25"
            />

            {/* Crisp architectural corner registration marks */}
            <g stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1.25" strokeLinecap="square">
              <path d="M28 42V28H42" />
              <path d="M1158 28H1172V42" />
              <path d="M28 418V432H42" />
              <path d="M1158 432H1172V418" />
            </g>
            <g stroke="var(--ink-primary)" strokeOpacity="0.18" strokeWidth="1" strokeLinecap="square">
              <path d="M554 92H566M560 86V98" />
              <path d="M754 184H766M760 178V190" />
              <path d="M154 276H166M160 270V282" />
              <path d="M954 276H966M960 270V282" />
            </g>
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Hero left column */}
            <div className="min-w-0 lg:col-span-7">
              <BuildReveal
                agent="Type"
                log="set the hero headline"
                tone="sky"
                as="div"
              >
                <h1 className="font-display text-[clamp(2.85rem,5.4vw,4.7rem)] leading-[0.98] tracking-[-0.025em] text-[var(--ink-primary)] text-balance">
                  <span data-type="">Build interfaces that feel made</span>
                </h1>
              </BuildReveal>

              <BuildReveal
                agent="Frame"
                log="placed intro & actions"
                tone="sky"
                as="div"
              >
                <p className="mt-5 max-w-[52ch] font-sans text-[16px] leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                  An editorial UI studio of copy-ready React primitives, architectural templates, playable motion specs, and warm paper design tokens.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/components"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-sans text-[14px] font-medium text-[var(--ink-on-accent)] transition-[transform,opacity] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Explore components</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/motion"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-5 py-2.5 font-sans text-[14px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-surface)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Try motion lab</span>
                  </Link>
                </div>
              </BuildReveal>
            </div>

            {/* Hero right column */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <BuildReveal
                agent="Motion"
                log="mounted live specimen"
                tone="ice"
                as="div"
                className="rounded-2xl"
              >
                <HeroSpecimenWidget />
              </BuildReveal>

              <BuildReveal
                agent="Atlas"
                log="indexed latest additions"
                tone="neutral"
                as="div"
                className="rounded-2xl"
              >
                <div
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  style={{ boxShadow: 'var(--shadow-sm)' }}
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-5">
                    <span className="font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                      Latest additions
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {LATEST_ADDITIONS.length} entries
                    </span>
                  </div>
                  <div className="divide-y divide-[var(--border-hairline)]">
                    {LATEST_ADDITIONS.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        className="group flex items-center justify-between gap-3 px-4 py-3 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:px-5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-sans text-[13.5px] font-medium text-[var(--ink-primary)]">
                              {item.title}
                            </span>
                            <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-secondary)]">
                              {item.kind}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate font-sans text-[12px] text-[var(--ink-muted)]">
                            {item.note}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={15}
                          weight="regular"
                          aria-hidden="true"
                          className="shrink-0 text-[var(--ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </BuildReveal>
            </div>
          </div>
          </div>
        </BuildReveal>
      </section>

      {/* Section 2: Overlapping 4-column derived stat strip */}
      <section
        data-section=""
        id="build-stats"
        className="relative z-10 mx-auto -mt-8 max-w-5xl px-2 sm:px-4"
      >
        <div
          className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          style={{ boxShadow: 'var(--shadow-sm)' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STAT_ITEMS.map((stat, idx) => (
              <BuildReveal
                key={stat.id}
                agent="Pulse"
                log={`tallied ${stat.label.toLowerCase()}`}
                tone="neutral"
                as="div"
                className={cn(
                  'min-w-0',
                  idx % 2 === 1 && 'border-l border-[var(--border-hairline)]',
                  idx >= 2 && 'border-t border-[var(--border-hairline)] md:border-t-0',
                  idx > 0 && 'md:border-l md:border-[var(--border-hairline)]'
                )}
              >
                <Link
                  to={stat.path}
                  className="group flex h-full min-w-0 flex-col items-center justify-center px-4 py-5 text-center transition-opacity duration-150 hover:bg-[var(--bg-canvas)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:py-6"
                >
                  <span
                    data-tally={stat.value}
                    className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-none text-[var(--ink-primary)] tabular-nums"
                  >
                    {stat.value}
                  </span>
                  <span className="mt-1.5 font-sans text-[13px] font-medium text-[var(--ink-secondary)] group-hover:text-[var(--accent)]">
                    {stat.label}
                  </span>
                </Link>
              </BuildReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Principles — 4 tactile UI craft specimen cards */}
      <section data-section="" id="build-principles" className="mt-16 sm:mt-20">
        <BuildReveal
          agent="Type"
          log="titled craft principles"
          tone="sand"
          as="div"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]">
                Built for real interfaces
              </h2>
              <p className="mt-1.5 max-w-[56ch] font-sans text-[15px] text-[var(--ink-secondary)]">
                Four engineering defaults verified across every primitive, layout blueprint, and interactive demo in the studio.
              </p>
            </div>
            <Link
              to="/guides"
              className="inline-flex shrink-0 items-center gap-1 self-start font-sans text-[13.5px] font-medium text-[var(--accent)] hover:underline sm:self-auto"
            >
              <span>Read field guides</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </BuildReveal>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PRINCIPLES.map((item, idx) => (
            <BuildReveal
              key={item.id}
              agent={PRINCIPLE_AGENTS[idx % PRINCIPLE_AGENTS.length]}
              log={`rendered ${item.title.toLowerCase()}`}
              tone="sand"
              as="article"
              className="min-w-0 rounded-[20px]"
            >
              <div className="paper-card flex h-full min-w-0 flex-col p-4 sm:p-5">
                <PrincipleVisual kind={item.visual} />
                <div className="mt-4">
                  <h3 className="font-display text-[26px] leading-tight text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </BuildReveal>
          ))}
        </div>
      </section>

      {/* Section 4: System anatomy — Interactive SVG coverage map + detail card */}
      <section data-section="" id="build-matrix" className="mt-16 sm:mt-20">
        <BuildReveal
          agent="Prism"
          log="introduced system anatomy"
          tone="ice"
          as="div"
          className="mb-7"
        >
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]">
            System anatomy
          </h2>
          <p className="mt-1.5 max-w-[58ch] font-sans text-[15px] text-[var(--ink-secondary)]">
            Every number below is computed directly from the studio source datasets. Select a region to inspect its breakdown.
          </p>
        </BuildReveal>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <BuildReveal
            agent="Atlas"
            log="plotted coverage map"
            tone="ice"
            as="div"
            className="min-w-0 rounded-[20px] lg:col-span-7"
          >
            <div className="paper-card flex h-full min-w-0 flex-col justify-center p-4 sm:p-5">
              <SystemAnatomyMap
                domains={SYSTEM_MATRIX}
                selectedId={selectedDomain.id}
                onSelect={setSelectedDomainId}
              />
            </div>
          </BuildReveal>

          <BuildReveal
            agent="Pulse"
            log="wired domain breakdown"
            tone="neutral"
            as="div"
            className="min-w-0 rounded-[20px] lg:col-span-5"
          >
            <div className="paper-card flex h-full min-w-0 flex-col justify-between p-6 sm:p-7">
              <div>
                <span
                  className="inline-flex items-center rounded-full border border-[var(--border-hairline)] px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--ink-primary)]"
                  style={{ backgroundColor: selectedDomain.pastelVar }}
                >
                  {selectedDomain.label}
                </span>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-display text-[clamp(3.2rem,5vw,4.25rem)] leading-none tracking-[-0.02em] text-[var(--ink-primary)] tabular-nums">
                    {selectedDomain.count}
                  </span>
                  <span className="font-sans text-[14px] text-[var(--ink-muted)]">
                    {selectedDomain.unit}
                  </span>
                </div>

                <p className="mt-3 font-sans text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {selectedDomain.summary}
                </p>

                <dl className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {selectedDomain.breakdown.map((entry) => (
                    <div
                      key={entry.label}
                      className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]"
                    >
                      <dt className="font-sans text-[var(--ink-secondary)]">
                        {entry.label}
                      </dt>
                      <dd className="font-mono font-medium text-[var(--ink-primary)] tabular-nums">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link
                to={selectedDomain.path}
                className="mt-6 inline-flex min-h-[42px] w-full items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 font-sans text-[14px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>Open {selectedDomain.label}</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </BuildReveal>
        </div>
      </section>

      {/* Section 5: Editorial pull-quote interlude */}
      <section data-section="" id="build-quote" className="my-16 sm:my-24">
        <BuildReveal
          agent="Type"
          log="set editorial principle"
          label="Editorial statement"
          dimensions="960 x 190"
          tone="neutral"
          as="div"
        >
          <div className="mx-auto max-w-3xl border-y border-[var(--border-hairline)] px-4 py-12 text-center sm:py-16">
            <p className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.15] tracking-[-0.015em] text-[var(--ink-primary)] text-balance">
              Good interface systems stay quiet until you touch them — clear hierarchy on paper, honest states in code, and motion that serves orientation.
            </p>
            <p className="mt-4 font-mono text-[12px] text-[var(--ink-muted)]">
              UIverse Studio Principle
            </p>
          </div>
        </BuildReveal>
      </section>

      {/* Section 6: Signature 7-card Pastel Bento Directory Grid */}
      <section data-section="" id="build-directory">
        <BuildReveal
          agent="Grid"
          log="opened studio directory"
          tone="lavender"
          as="div"
          className="mb-7"
        >
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]">
            Explore the universe
          </h2>
          <p className="mt-1.5 max-w-[56ch] font-sans text-[15px] text-[var(--ink-secondary)]">
            Jump straight into any wing of the studio. Each destination carries its own matching surface tint and copyable source.
          </p>
        </BuildReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {standardBento.map((section, idx) => (
            <BuildReveal
              key={section.id}
              agent={BENTO_AGENTS[idx % BENTO_AGENTS.length]}
              log={`placed ${section.title.toLowerCase()} tile`}
              tone={BENTO_TONE_MAP[section.id] ?? 'neutral'}
              as="div"
              className="min-w-0 rounded-[20px]"
            >
              <Link
                to={section.path}
                className="group flex h-full min-h-[210px] min-w-0 flex-col justify-between rounded-[20px] border border-[var(--border-hairline)] p-6 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{ backgroundColor: section.pastelVar }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
                      {section.tag}
                    </span>
                    <ArrowUpRight
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="shrink-0 text-[var(--ink-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-[32px] leading-none tracking-[-0.015em] text-[var(--ink-primary)]">
                    {section.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {section.description}
                  </p>
                </div>

                <p className="mt-6 font-mono text-[12px] font-medium text-[var(--ink-primary)] tabular-nums">
                  {section.count} {section.countUnit}
                </p>
              </Link>
            </BuildReveal>
          ))}

          {wideBento && (
            <BuildReveal
              agent="Audit"
              log="anchored field guides band"
              tone={BENTO_TONE_MAP[wideBento.id] ?? 'sand'}
              as="div"
              className="min-w-0 rounded-[20px] md:col-span-2 lg:col-span-3"
            >
              <Link
                to={wideBento.path}
                className="group relative flex h-full min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[20px] border border-[var(--border-hairline)] p-6 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:p-8 md:flex-row md:items-center"
                style={{ backgroundColor: wideBento.pastelVar }}
              >
                <div className="min-w-0 max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]">
                      {wideBento.tag}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[var(--ink-primary)] tabular-nums">
                      {wideBento.count} {wideBento.countUnit}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[36px] leading-none tracking-[-0.015em] text-[var(--ink-primary)]">
                    {wideBento.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {wideBento.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-5">
                  {/* Subtle flat geometric reading sheets motif */}
                  <svg
                    aria-hidden="true"
                    width="124"
                    height="72"
                    viewBox="0 0 124 72"
                    fill="none"
                    className="hidden sm:block"
                  >
                    <rect
                      x="8"
                      y="12"
                      width="64"
                      height="50"
                      rx="8"
                      fill="var(--bg-surface)"
                      fillOpacity="0.65"
                      stroke="var(--border-hairline)"
                    />
                    <rect
                      x="42"
                      y="6"
                      width="74"
                      height="58"
                      rx="8"
                      fill="var(--bg-surface)"
                      stroke="var(--border-hairline)"
                    />
                    <rect
                      x="54"
                      y="18"
                      width="34"
                      height="6"
                      rx="3"
                      fill="var(--ink-primary)"
                      fillOpacity="0.2"
                    />
                    <rect
                      x="54"
                      y="30"
                      width="50"
                      height="4"
                      rx="2"
                      fill="var(--ink-muted)"
                      fillOpacity="0.3"
                    />
                    <rect
                      x="54"
                      y="40"
                      width="42"
                      height="4"
                      rx="2"
                      fill="var(--ink-muted)"
                      fillOpacity="0.3"
                    />
                  </svg>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </BuildReveal>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
