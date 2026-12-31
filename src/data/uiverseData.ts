export type RoutePath =
  | '/'
  | '/components'
  | '/templates'
  | '/motion'
  | '/tokens'
  | '/typography'
  | '/icons'
  | '/guides'
  | '/submit';

export interface NavRoute {
  id: string;
  label: string;
  path: RoutePath;
  shortLabel: string;
}

export interface BentoSection {
  id: string;
  title: string;
  path: RoutePath;
  pastelVar: string;
  description: string;
  count: number;
  countUnit: string;
  layoutSpan: 'card' | 'wide';
  tag: string;
}

export type ComponentCategory =
  | 'actions'
  | 'inputs'
  | 'navigation'
  | 'feedback'
  | 'data'
  | 'overlays';

export interface UIComponentItem {
  id: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  tags: string[];
  usageNote: string;
  previewKey:
    | 'tactile-button'
    | 'inline-input'
    | 'segmented-tabs'
    | 'status-toast'
    | 'skeleton-card'
    | 'disclosure-row'
    | 'action-menu'
    | 'callout-banner'
    | 'status-badges'
    | 'pagination-bar'
    | 'empty-state'
    | 'command-search';
  code: string;
  addedDate: string;
}

export interface TemplateItem {
  id: string;
  name: string;
  domain: string;
  layoutPattern: string;
  summary: string;
  sections: string[];
  responsiveNotes: string;
  pastelVar: string;
  previewType:
    | 'editorial-studio'
    | 'docs-handbook'
    | 'changelog-feed'
    | 'pricing-ledger'
    | 'directory-index'
    | 'release-notes';
  starterCode: string;
}

export type MotionKind = 'spring' | 'easing' | 'stagger' | 'press' | 'morph' | 'layout';

export interface MotionPreset {
  id: string;
  name: string;
  kind: MotionKind;
  params: Record<string, number | string | number[]>;
  durationLabel: string;
  curveLabel: string;
  summary: string;
  code: string;
}

export interface ColorTokenItem {
  name: string;
  token: string;
  hex: string;
  role: string;
  contrastNote: string;
}

export interface ColorTokenGroup {
  id: string;
  title: string;
  description: string;
  tokens: ColorTokenItem[];
}

export interface ScaleTokenItem {
  name: string;
  token: string;
  value: string;
  pxValue: number;
  usage: string;
}

export interface ShadowTokenItem {
  name: string;
  token: string;
  value: string;
  usage: string;
}

export interface TypeScaleStep {
  name: string;
  role: string;
  fontVar: string;
  size: string;
  lineHeight: string;
  tracking: string;
  weight: string;
  sample: string;
}

export interface TypePairing {
  id: string;
  name: string;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  displayFamilyCss: string;
  bodyFamilyCss: string;
  vibe: string;
  sampleHeadline: string;
  sampleBody: string;
  useCase: string;
  scaleSpec: string;
  cssSnippet: string;
}

export type IconCategory = 'interface' | 'arrows' | 'layout' | 'system';

export interface IconShapeItem {
  id: string;
  name: string;
  category: IconCategory;
  viewBox: string;
  svgMarkup: string;
  keywords: string[];
}

export interface FieldGuide {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  summary: string;
  author: string;
  role: string;
  bodyParagraphs: string[];
  keyTakeaway: string;
}

export interface SystemMatrixDomain {
  id: string;
  label: string;
  path: RoutePath;
  count: number;
  unit: string;
  pastelVar: string;
  accentHex: string;
  summary: string;
  breakdown: { label: string; value: number }[];
  gridBox: { x: number; y: number; w: number; h: number };
}

export interface LatestAddition {
  id: string;
  title: string;
  kind: string;
  path: RoutePath;
  date: string;
  note: string;
}

export const NAV_ROUTES: NavRoute[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', path: '/' },
  { id: 'components', label: 'Components', shortLabel: 'UI', path: '/components' },
  { id: 'templates', label: 'Templates', shortLabel: 'Layouts', path: '/templates' },
  { id: 'motion', label: 'Motion', shortLabel: 'Motion', path: '/motion' },
  { id: 'tokens', label: 'Tokens', shortLabel: 'Tokens', path: '/tokens' },
  { id: 'typography', label: 'Type', shortLabel: 'Type', path: '/typography' },
  { id: 'icons', label: 'Icons', shortLabel: 'Icons', path: '/icons' },
  { id: 'guides', label: 'Guides', shortLabel: 'Guides', path: '/guides' },
];

export const SUBMIT_CTA = {
  label: 'Submit UI',
  path: '/submit' as RoutePath,
};

export const COMPONENT_CATEGORIES: { id: 'all' | ComponentCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'actions', label: 'Actions' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'data', label: 'Data' },
  { id: 'overlays', label: 'Overlays' },
];

export const UI_COMPONENTS: UIComponentItem[] = [
  {
    id: 'tactile-button',
    name: 'Tactile Action Button',
    category: 'actions',
    summary: 'Primary, secondary, and quiet button variants with crisp focus rings and a 0.98 press scale.',
    tags: ['button', 'focus-visible', 'press'],
    usageNote: 'Reserve the terracotta fill for a single primary commitment per section.',
    previewKey: 'tactile-button',
    addedDate: '2026-11-18',
    code: `export function TactileButton({
  variant = 'primary',
  children,
  onClick,
}: {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const styles = {
    primary: 'bg-[#C2410C] text-white hover:bg-[#9A3412] border border-transparent',
    secondary: 'bg-[#FCFBF8] text-[#1F1B18] border border-[#DDD7CC] hover:bg-[#EAE5DC]',
    ghost: 'bg-transparent text-[#514942] border border-transparent hover:bg-[#EAE5DC] hover:text-[#1F1B18]',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={\`inline-flex min-h-[40px] items-center justify-center rounded-lg px-4 text-sm font-medium transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] \${styles[variant]}\`}
    >
      {children}
    </button>
  );
}`,
  },
  {
    id: 'inline-validated-input',
    name: 'Inline Validated Field',
    category: 'inputs',
    summary: 'Top-aligned label, helper note, and real-time inline validation without modal alerts.',
    tags: ['form', 'validation', 'accessibility'],
    usageNote: 'Show errors below the input only after interaction or submit attempt.',
    previewKey: 'inline-input',
    addedDate: '2026-11-12',
    code: `export function ValidatedField({
  id,
  label,
  value,
  onChange,
  error,
  helper,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helper?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[#1F1B18]">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? \`\${id}-err\` : helper ? \`\${id}-help\` : undefined}
        className={\`min-h-[42px] rounded-lg border bg-[#FCFBF8] px-3 text-sm text-[#1F1B18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] \${error ? 'border-[#99261B]' : 'border-[#DDD7CC]'}\`}
      />
      {error ? (
        <p id={\`\${id}-err\`} className="text-xs text-[#99261B]">{error}</p>
      ) : helper ? (
        <p id={\`\${id}-help\`} className="text-xs text-[#6B6058]">{helper}</p>
      ) : null}
    </div>
  );
}`,
  },
  {
    id: 'segmented-tabs',
    name: 'Sliding Segmented Tabs',
    category: 'navigation',
    summary: 'Compact horizontal switcher using a shared Framer Motion layoutId pill indicator.',
    tags: ['tabs', 'layoutId', 'navigation'],
    usageNote: 'Limit segmented groups to two through five concise single-word labels.',
    previewKey: 'segmented-tabs',
    addedDate: '2026-11-04',
    code: `import { motion } from 'motion/react';

export function SegmentedTabs({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div role="tablist" className="inline-flex rounded-xl border border-[#DDD7CC] bg-[#EAE5DC] p-1">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(option)}
            className={\`relative min-h-[34px] rounded-lg px-3.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-[#C2410C] \${active ? 'text-[#1F1B18]' : 'text-[#6B6058]'}\`}
          >
            {active && (
              <motion.span
                layoutId="segmented-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-lg bg-[#FCFBF8] border border-[#DDD7CC]"
              />
            )}
            <span className="relative z-10">{option}</span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    id: 'status-toast',
    name: 'Status Notification Trigger',
    category: 'feedback',
    summary: 'Accessible live-region notification card for copy confirmations and saved drafts.',
    tags: ['toast', 'aria-live', 'feedback'],
    usageNote: 'Keep toast messages under six words and never trap critical errors there.',
    previewKey: 'status-toast',
    addedDate: '2026-10-28',
    code: `export function StatusToast({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-2.5 rounded-xl border border-[#DDD7CC] bg-[#FCFBF8] px-4 py-2.5 text-sm text-[#1F1B18] shadow-[0_10px_30px_rgba(31,27,24,0.07)]"
    >
      <span className="h-2 w-2 rounded-full bg-[#165947]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}`,
  },
  {
    id: 'skeleton-card',
    name: 'Skeleton Loading Frame',
    category: 'feedback',
    summary: 'Fixed-height placeholder bars that match real content geometry to prevent layout shift.',
    tags: ['skeleton', 'cls', 'loading'],
    usageNote: 'Mirror the exact line count and corner radius of the settled component.',
    previewKey: 'skeleton-card',
    addedDate: '2026-10-21',
    code: `export function SkeletonRow() {
  return (
    <div className="rounded-xl border border-[#DDD7CC] bg-[#FCFBF8] p-4" aria-busy="true">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-[#DDD7CC]/70 animate-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-2/5 rounded bg-[#DDD7CC]/80 animate-pulse" />
          <div className="h-3 w-3/4 rounded bg-[#DDD7CC]/50 animate-pulse" />
        </div>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'disclosure-row',
    name: 'Keyboard Disclosure Row',
    category: 'overlays',
    summary: 'Expandable editorial accordion row with crisp hairline borders and zero height jank.',
    tags: ['accordion', 'disclosure', 'aria'],
    usageNote: 'Use disclosures for secondary notes or FAQ entries, not primary navigation.',
    previewKey: 'disclosure-row',
    addedDate: '2026-10-14',
    code: `import { useState } from 'react';

export function DisclosureRow({ title, body }: { title: string; body: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-y border-[#DDD7CC]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[48px] w-full items-center justify-between py-3 text-left text-sm font-medium text-[#1F1B18]"
      >
        <span>{title}</span>
        <span className="font-mono text-xs text-[#6B6058]">{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed text-[#514942]">{body}</p>
      )}
    </div>
  );
}`,
  },
  {
    id: 'action-menu',
    name: 'Anchored Action Menu',
    category: 'overlays',
    summary: 'Compact popover menu with keyboard Escape dismissal and hairline row dividers.',
    tags: ['menu', 'popover', 'overlay'],
    usageNote: 'Group destructive actions at the bottom with a clear horizontal divider.',
    previewKey: 'action-menu',
    addedDate: '2026-10-08',
    code: `export function ActionMenuList({
  items,
  onSelect,
}: {
  items: { id: string; label: string; destructive?: boolean }[];
  onSelect: (id: string) => void;
}) {
  return (
    <div role="menu" className="w-52 rounded-xl border border-[#DDD7CC] bg-[#FCFBF8] p-1.5 shadow-[0_10px_30px_rgba(31,27,24,0.07)]">
      {items.map((item) => (
        <button
          key={item.id}
          role="menuitem"
          type="button"
          onClick={() => onSelect(item.id)}
          className={\`flex min-h-[36px] w-full items-center rounded-lg px-3 text-left text-sm hover:bg-[#EAE5DC] \${item.destructive ? 'text-[#99261B]' : 'text-[#1F1B18]'}\`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'callout-banner',
    name: 'Editorial Callout Strip',
    category: 'feedback',
    summary: 'Calm inline message surface for info, caution, and confirmation states on warm paper.',
    tags: ['banner', 'callout', 'status'],
    usageNote: 'Use soft semantic backgrounds rather than saturated full-width alert bars.',
    previewKey: 'callout-banner',
    addedDate: '2026-09-29',
    code: `export function CalloutBanner({
  tone = 'info',
  title,
  description,
}: {
  tone?: 'info' | 'warn' | 'success';
  title: string;
  description: string;
}) {
  const map = {
    info: 'bg-[#FAEAE2] text-[#1F1B18] border-[#F2CBB8]',
    warn: 'bg-[#FBF0D9] text-[#8A530F] border-[#EED6A4]',
    success: 'bg-[#E4EFE7] text-[#165947] border-[#C1D9C8]',
  };
  return (
    <aside className={\`rounded-xl border px-4 py-3 text-sm \${map[tone]}\`}>
      <p className="font-medium">{title}</p>
      <p className="mt-0.5 text-current/85">{description}</p>
    </aside>
  );
}`,
  },
  {
    id: 'status-badges',
    name: 'Semantic Metadata Pills',
    category: 'data',
    summary: 'Compact, high-contrast status pills designed for version labels and review stages.',
    tags: ['badge', 'metadata', 'status'],
    usageNote: 'Limit a card row to two or three concise pills to avoid visual clutter.',
    previewKey: 'status-badges',
    addedDate: '2026-09-21',
    code: `export function StatusPill({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'neutral' | 'terracotta' | 'spruce' | 'ochre';
}) {
  const tones = {
    neutral: 'bg-[#EAE5DC] text-[#514942] border-[#DDD7CC]',
    terracotta: 'bg-[#FAEAE2] text-[#9A3412] border-[#F2CBB8]',
    spruce: 'bg-[#E4EFE7] text-[#165947] border-[#C1D9C8]',
    ochre: 'bg-[#FBF0D9] text-[#8A530F] border-[#EED6A4]',
  };
  return (
    <span className={\`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium \${tones[tone]}\`}>
      {label}
    </span>
  );
}`,
  },
  {
    id: 'pagination-bar',
    name: 'Tabular Pagination Bar',
    category: 'navigation',
    summary: 'Minimal page switcher using tabular numerals and generous mobile tap targets.',
    tags: ['pagination', 'tabular-nums', 'navigation'],
    usageNote: 'Keep previous and next buttons visible even when disabled for spatial stability.',
    previewKey: 'pagination-bar',
    addedDate: '2026-09-14',
    code: `export function PaginationBar({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (next: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="min-h-[38px] rounded-lg border border-[#DDD7CC] bg-[#FCFBF8] px-3 text-sm disabled:opacity-45"
      >
        Previous
      </button>
      <span className="font-mono text-xs text-[#6B6058] tabular-nums">
        Page {page} of {total}
      </span>
      <button
        type="button"
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
        className="min-h-[38px] rounded-lg border border-[#DDD7CC] bg-[#FCFBF8] px-3 text-sm disabled:opacity-45"
      >
        Next
      </button>
    </nav>
  );
}`,
  },
  {
    id: 'empty-state-panel',
    name: 'Actionable Empty State',
    category: 'data',
    summary: 'Clear no-results view with plain language explanation and a single reset button.',
    tags: ['empty-state', 'filter', 'recovery'],
    usageNote: 'Always offer a direct recovery action such as clearing active filters.',
    previewKey: 'empty-state',
    addedDate: '2026-09-03',
    code: `export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#C5BCAE] bg-[#F4F1EC] px-6 py-10 text-center">
      <h3 className="font-display text-2xl text-[#1F1B18]">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-[#514942]">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-4 min-h-[38px] rounded-lg border border-[#DDD7CC] bg-[#FCFBF8] px-4 text-sm font-medium text-[#1F1B18] hover:bg-[#EAE5DC]"
      >
        {actionLabel}
      </button>
    </div>
  );
}`,
  },
  {
    id: 'command-search-input',
    name: 'Inline Filter Search Box',
    category: 'inputs',
    summary: 'Fast client-side search field with monospace shortcut hint and clear control.',
    tags: ['search', 'command', 'input'],
    usageNote: 'Pair live filtering with an explicit result count using tabular numerals.',
    previewKey: 'command-search',
    addedDate: '2026-08-26',
    code: `export function SearchFilterBox({
  value,
  onChange,
  placeholder = 'Search patterns...',
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DDD7CC] bg-[#FCFBF8] px-3 focus-within:border-[#C2410C]">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-[#1F1B18] placeholder:text-[#6B6058] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="rounded px-2 py-1 text-xs font-medium text-[#514942] hover:bg-[#EAE5DC]"
        >
          Clear
        </button>
      )}
    </div>
  );
}`,
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'editorial-studio-home',
    name: 'Editorial Studio Index',
    domain: 'Product & Design Systems',
    layoutPattern: 'Hero Stage + Stat Strip + Bento Directory',
    summary: 'Balanced paper-canvas landing layout with an overlapping metric strip and category-tinted bento tiles.',
    sections: [
      'Static top bar with single right CTA',
      'Pastel-tinted rounded hero stage',
      'Overlapping 4-column tabular stat strip',
      '2-column principle specimen grid',
      'Interactive matrix split view',
      '7-card pastel directory grid',
    ],
    responsiveNotes: 'Collapses hero split to single column below 1024px; bento tiles stack cleanly on mobile with 16px gaps.',
    pastelVar: 'var(--pastel-sky)',
    previewType: 'editorial-studio',
    starterCode: `<main className="studio-container space-y-16 py-10">
  <section className="rounded-[20px] bg-[var(--pastel-sky)] p-8 lg:p-12">
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">{/* Headline & primary CTA */}</div>
      <div className="lg:col-span-5">{/* Specimen preview card */}</div>
    </div>
  </section>
  <section className="-mt-12 relative z-10 mx-auto max-w-5xl rounded-2xl border border-[var(--border-hairline)] bg-white">
    <div className="grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0 divide-[var(--border-hairline)]">
      {/* 4 tabular metrics */}
    </div>
  </section>
</main>`,
  },
  {
    id: 'docs-handbook',
    name: 'Documentation Handbook',
    domain: 'Developer Docs',
    layoutPattern: 'Fixed Sidebar + 65ch Reading Column',
    summary: 'Readable technical documentation frame pairing a quiet index rail with generous line height and on-page anchors.',
    sections: [
      'Compact pastel page banner',
      'Left section index rail (240px)',
      'Centered prose column capped at 65ch',
      'Right table of contents anchor list',
      'Previous / Next page hairline footer',
    ],
    responsiveNotes: 'Side rails collapse into an inline top drawer strip under 1024px so reading width stays comfortable.',
    pastelVar: 'var(--pastel-ice)',
    previewType: 'docs-handbook',
    starterCode: `<div className="studio-container grid gap-10 py-10 lg:grid-cols-[240px_minmax(0,1fr)_200px]">
  <aside aria-label="Docs navigation">{/* Route links */}</aside>
  <article className="max-w-[65ch] space-y-6">{/* Handbook content */}</article>
  <nav aria-label="On this page" className="hidden lg:block">{/* Anchors */}</nav>
</div>`,
  },
  {
    id: 'changelog-ledger',
    name: 'Release Changelog Ledger',
    domain: 'Product Updates',
    layoutPattern: 'Chronological Date Rail + Note Stack',
    summary: 'Clean two-column release history aligning monospace version dates on the left with scannable release cards on the right.',
    sections: [
      'Top filter tabs (All, Components, Tokens, Motion)',
      'Monospace sticky date & version rail',
      'Structured change bullets with semantic pills',
      'Code diff snippet preview row',
    ],
    responsiveNotes: 'Stacks date headers directly above each entry on viewports narrower than 768px.',
    pastelVar: 'var(--pastel-mint)',
    previewType: 'changelog-feed',
    starterCode: `<section className="studio-container space-y-8 py-10">
  {releases.map((release) => (
    <article key={release.version} className="grid gap-4 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-[180px_minmax(0,1fr)]">
      <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">{release.date}</div>
      <div className="space-y-3">{/* Release summary & details */}</div>
    </article>
  ))}
</section>`,
  },
  {
    id: 'pricing-ledger',
    name: 'Transparent Plan Comparison',
    domain: 'SaaS & Tooling',
    layoutPattern: '3-Tier Editorial Matrix + Hairline Table',
    summary: 'Honest, low-noise tier layout using a single terracotta accent border for the recommended plan and a clean feature matrix.',
    sections: [
      'Header with billing cadence toggle',
      '3-column flat cotton tier cards',
      'Comparison matrix with hairline rows',
      'Compact keyboard-accessible FAQ rows',
    ],
    responsiveNotes: 'Cards stack vertically on phones while the comparison table enables horizontal scroll with a sticky label column.',
    pastelVar: 'var(--pastel-cream)',
    previewType: 'pricing-ledger',
    starterCode: `<section className="studio-container space-y-10 py-10">
  <div className="grid gap-6 md:grid-cols-3">
    {/* Three flat cotton plan cards; highlight middle tier with 1px terracotta border */}
  </div>
  <div className="overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-white">
    <table className="w-full text-left text-sm">{/* Feature rows */}</table>
  </div>
</section>`,
  },
  {
    id: 'directory-index',
    name: 'Filterable Pattern Directory',
    domain: 'Catalogs & Libraries',
    layoutPattern: 'Top Filter Bar + 2-Column Specimen Grid',
    summary: 'Utilitarian index layout prioritizing instant client-side filtering, crisp specimen cards, and a forgiving empty state.',
    sections: [
      'Pastel category header banner',
      'Search input + pill filter bar + live count',
      '2-column interactive card grid',
      'Zero-result reset state',
    ],
    responsiveNotes: 'Single column below 1024px; filter pills wrap cleanly without clipping horizontally.',
    pastelVar: 'var(--pastel-lavender)',
    previewType: 'directory-index',
    starterCode: `<section className="studio-container space-y-6 py-10">
  <div className="flex flex-wrap items-center justify-between gap-4">
    {/* Search input and filter pills */}
  </div>
  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
    {/* Specimen cards */}
  </div>
</section>`,
  },
  {
    id: 'field-notes-magazine',
    name: 'Editorial Guides Reader',
    domain: 'Publishing & Research',
    layoutPattern: 'Featured Lead Banner + 2-Column Archive',
    summary: 'Magazine-inspired article index showcasing a full-width lead story above a balanced archive with a slide-over reader.',
    sections: [
      'Warm sand topic banner',
      'Full-width featured horizontal guide card',
      '2-column archive cards with metadata',
      'Accessible 65ch reading drawer',
    ],
    responsiveNotes: 'Featured lead splits horizontally above 768px and stacks image-free typographic blocks neatly on mobile.',
    pastelVar: 'var(--pastel-sand)',
    previewType: 'release-notes',
    starterCode: `<section className="studio-container space-y-8 py-10">
  <article className="grid overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white md:grid-cols-12">
    <div className="bg-[var(--pastel-sand)] p-8 md:col-span-5">{/* Featured label */}</div>
    <div className="p-8 md:col-span-7">{/* Lead summary */}</div>
  </article>
  <div className="grid gap-6 md:grid-cols-2">{/* Remaining essays */}</div>
</section>`,
  },
];

export const MOTION_PRESETS: MotionPreset[] = [
  {
    id: 'editorial-spring',
    name: 'Editorial Snappy Spring',
    kind: 'spring',
    params: { stiffness: 420, damping: 32, mass: 0.9 },
    durationLabel: '~340ms settle',
    curveLabel: 'spring(420, 32, 0.9)',
    summary: 'Fast initial response with minimal overshoot for panels, indicators, and toggled cards.',
    code: `<motion.div
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.9 }}
/>`,
  },
  {
    id: 'paper-decel',
    name: 'Paper Deceleration Curve',
    kind: 'easing',
    params: { bezier: [0.22, 1, 0.36, 1], duration: 0.42 },
    durationLabel: '420ms',
    curveLabel: 'cubic-bezier(0.22, 1, 0.36, 1)',
    summary: 'Weighted ease-out curve modeled after setting a heavy sheet of paper flat on a desk.',
    code: `<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
/>`,
  },
  {
    id: 'grid-stagger',
    name: 'Measured Row Stagger',
    kind: 'stagger',
    params: { delayStep: 0.045, duration: 0.28 },
    durationLabel: '45ms step',
    curveLabel: 'staggerChildren: 0.045',
    summary: 'Tight sequential reveal for directory tiles and menu rows that never slows navigation down.',
    code: `const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
};`,
  },
  {
    id: 'tactile-press',
    name: 'Tactile Tap Scale',
    kind: 'press',
    params: { tapScale: 0.97, hoverY: -1.5, duration: 0.14 },
    durationLabel: '140ms',
    curveLabel: 'scale(0.97) on press',
    summary: 'Crisp physical feedback on primary buttons and selectable swatches using transform only.',
    code: `<motion.button
  whileHover={{ y: -1.5 }}
  whileTap={{ scale: 0.97 }}
  transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
/>`,
  },
  {
    id: 'shared-pill-morph',
    name: 'Shared Pill Indicator',
    kind: 'morph',
    params: { stiffness: 480, damping: 36 },
    durationLabel: '~260ms glide',
    curveLabel: 'layoutId + spring(480, 36)',
    summary: 'Moves a single active highlight between tabs without triggering reflow on neighboring items.',
    code: `<motion.span
  layoutId="active-indicator"
  transition={{ type: 'spring', stiffness: 480, damping: 36 }}
  className="absolute inset-0 rounded-lg bg-[#FCFBF8] border border-[#DDD7CC]"
/>`,
  },
  {
    id: 'reduced-motion-fade',
    name: 'Reduced-Motion Fallback',
    kind: 'layout',
    params: { duration: 0.18, translateY: 0 },
    durationLabel: '180ms calm',
    curveLabel: 'opacity only (0px shift)',
    summary: 'Automatically drops spatial translation when the visitor prefers reduced motion.',
    code: `const prefersReduced = useReducedMotion();

<motion.div
  initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: prefersReduced ? 0.18 : 0.36 }}
/>`,
  },
];

export const COLOR_TOKENS: ColorTokenGroup[] = [
  {
    id: 'canvas-ink',
    title: 'Canvas & Ink',
    description: 'Warm stone linen ground paired with deep espresso ink so contrast stays comfortable without harsh pure black.',
    tokens: [
      {
        name: 'Stone Linen',
        token: '--bg-canvas',
        hex: '#F4F1EC',
        role: 'Global page background',
        contrastNote: '15.2:1 with Ink Primary',
      },
      {
        name: 'Cotton Stock',
        token: '--bg-surface',
        hex: '#FCFBF8',
        role: 'Cards, drawers, HUD, inputs',
        contrastNote: '16.5:1 with Ink Primary',
      },
      {
        name: 'Pressed Stone',
        token: '--bg-subtle',
        hex: '#EAE5DC',
        role: 'Tracks, hover fills, muted tags',
        contrastNote: '13.6:1 with Ink Primary',
      },
      {
        name: 'Hairline Border',
        token: '--border-hairline',
        hex: '#DDD7CC',
        role: 'Card edges and structural rules',
        contrastNote: 'Decorative 1px divider',
      },
      {
        name: 'Espresso Ink',
        token: '--ink-primary',
        hex: '#1F1B18',
        role: 'Headings and primary body copy',
        contrastNote: 'AAA on Canvas and Surface',
      },
      {
        name: 'Warm Umber',
        token: '--ink-secondary',
        hex: '#514942',
        role: 'Descriptions and secondary text',
        contrastNote: '7.8:1 on Canvas (AAA)',
      },
      {
        name: 'Stone Gray',
        token: '--ink-muted',
        hex: '#6B6058',
        role: 'Timestamps, labels, metadata',
        contrastNote: '5.4:1 on Canvas (AA)',
      },
    ],
  },
  {
    id: 'accent',
    title: 'Single Terracotta Accent',
    description: 'One purposeful kiln-vermilion accent family reserved for active states, primary calls to action, selection marquees, and focus rings.',
    tokens: [
      {
        name: 'Terracotta Accent',
        token: '--accent',
        hex: '#C2410C',
        role: 'Primary buttons, active links, focus ring',
        contrastNote: '5.18:1 with White text',
      },
      {
        name: 'Kiln Rust',
        token: '--accent-hover',
        hex: '#9A3412',
        role: 'Hover and pressed primary state',
        contrastNote: '7.31:1 with White text',
      },
      {
        name: 'Apricot Wash',
        token: '--accent-soft',
        hex: '#FAEAE2',
        role: 'Active pill fill and selection highlight',
        contrastNote: '6.24:1 with Kiln Rust text',
      },
    ],
  },
  {
    id: 'pastels',
    title: 'Category Pastels',
    description: 'Soft mineral tints code each studio wing on both the homepage directory and matching subpage banners.',
    tokens: [
      {
        name: 'Hero Warm Clay',
        token: '--pastel-sky',
        hex: '#F2E6DC',
        role: 'Homepage hero & Submit banner',
        contrastNote: '13.95:1 with Ink Primary',
      },
      {
        name: 'Components Mist Teal',
        token: '--pastel-ice',
        hex: '#E6EEF0',
        role: 'Components directory & banner',
        contrastNote: '14.54:1 with Ink Primary',
      },
      {
        name: 'Templates Eucalyptus',
        token: '--pastel-mint',
        hex: '#E4EFE7',
        role: 'Templates directory & banner',
        contrastNote: '14.49:1 with Ink Primary',
      },
      {
        name: 'Motion Ochre Butter',
        token: '--pastel-cream',
        hex: '#FBF0D9',
        role: 'Motion lab directory & banner',
        contrastNote: '15.12:1 with Ink Primary',
      },
      {
        name: 'Tokens Soft Coral',
        token: '--pastel-blush',
        hex: '#F9E5E1',
        role: 'Design tokens directory & banner',
        contrastNote: '14.10:1 with Ink Primary',
      },
      {
        name: 'Typography Dusty Plum',
        token: '--pastel-lavender',
        hex: '#ECE6F2',
        role: 'Typography lab directory & banner',
        contrastNote: '13.98:1 with Ink Primary',
      },
      {
        name: 'Icons Olive Moss',
        token: '--pastel-sage',
        hex: '#E9EFE2',
        role: 'Vector marks directory & banner',
        contrastNote: '14.58:1 with Ink Primary',
      },
      {
        name: 'Guides Raw Linen',
        token: '--pastel-sand',
        hex: '#F1E9DA',
        role: 'Field guides directory & banner',
        contrastNote: '14.17:1 with Ink Primary',
      },
    ],
  },
];

export const RADIUS_TOKENS: ScaleTokenItem[] = [
  { name: 'XS', token: '--radius-xs', value: '6px', pxValue: 6, usage: 'Inline badges, keyboard hints' },
  { name: 'SM', token: '--radius-sm', value: '10px', pxValue: 10, usage: 'Buttons, inputs, menu rows' },
  { name: 'MD', token: '--radius-md', value: '14px', pxValue: 14, usage: 'Compact panels, code blocks' },
  { name: 'LG', token: '--radius-lg', value: '20px', pxValue: 20, usage: 'Hero stage, banners, primary cards' },
  { name: 'XL', token: '--radius-xl', value: '28px', pxValue: 28, usage: 'Featured editorial frames' },
];

export const SPACING_TOKENS: ScaleTokenItem[] = [
  { name: 'space-1', token: '0.25rem', value: '4px', pxValue: 4, usage: 'Tight icon-to-label nudge' },
  { name: 'space-2', token: '0.5rem', value: '8px', pxValue: 8, usage: 'Related control gaps' },
  { name: 'space-3', token: '0.75rem', value: '12px', pxValue: 12, usage: 'Input padding and pill spacing' },
  { name: 'space-4', token: '1rem', value: '16px', pxValue: 16, usage: 'Compact card gutter' },
  { name: 'space-6', token: '1.5rem', value: '24px', pxValue: 24, usage: 'Standard card & grid spacing' },
  { name: 'space-8', token: '2rem', value: '32px', pxValue: 32, usage: 'Banner inner padding' },
  { name: 'space-12', token: '3rem', value: '48px', pxValue: 48, usage: 'Desktop hero breathing room' },
  { name: 'space-16', token: '4rem', value: '64px', pxValue: 64, usage: 'Section rhythm separation' },
];

export const SHADOW_TOKENS: ShadowTokenItem[] = [
  {
    name: 'Flat Hairline',
    token: 'border-hairline',
    value: '1px solid #DDD7CC',
    usage: 'Default cards and structural boundaries across warm stone linen.',
  },
  {
    name: 'Lift XS',
    token: '--shadow-xs',
    value: '0 1px 2px rgba(31, 27, 24, 0.04)',
    usage: 'Active segmented tabs and light interactive buttons.',
  },
  {
    name: 'Lift SM',
    token: '--shadow-sm',
    value: '0 2px 8px rgba(31, 27, 24, 0.05), 0 1px 2px rgba(31, 27, 24, 0.03)',
    usage: 'Overlapping stat strips and hovered specimen surfaces.',
  },
  {
    name: 'HUD Elevation',
    token: '--shadow-hud',
    value: '0 16px 40px rgba(31, 27, 24, 0.11), 0 2px 8px rgba(31, 27, 24, 0.05)',
    usage: 'Floating agent build log HUD, slide-over drawers, and toast cards.',
  },
];

export const TYPE_SCALE: TypeScaleStep[] = [
  {
    name: 'Display XL',
    role: 'Homepage hero H1',
    fontVar: 'var(--font-display)',
    size: 'clamp(2.75rem, 5vw, 4.25rem)',
    lineHeight: '1.04',
    tracking: '-0.02em',
    weight: '400',
    sample: 'Build interfaces that feel made',
  },
  {
    name: 'Display L',
    role: 'Subpage banner H1 & big counters',
    fontVar: 'var(--font-display)',
    size: 'clamp(2.25rem, 3.6vw, 3.25rem)',
    lineHeight: '1.08',
    tracking: '-0.015em',
    weight: '400',
    sample: 'Design tokens on warm paper',
  },
  {
    name: 'Heading',
    role: 'Major section titles',
    fontVar: 'var(--font-display)',
    size: '2rem',
    lineHeight: '1.15',
    tracking: '-0.01em',
    weight: '400',
    sample: 'System anatomy and coverage',
  },
  {
    name: 'Subhead',
    role: 'Card titles and drawer headers',
    fontVar: 'var(--font-sans)',
    size: '1.125rem',
    lineHeight: '1.35',
    tracking: '-0.01em',
    weight: '600',
    sample: 'Sliding segmented tabs with shared spring indicator',
  },
  {
    name: 'Body',
    role: 'Default prose and documentation',
    fontVar: 'var(--font-sans)',
    size: '0.9375rem',
    lineHeight: '1.6',
    tracking: '0em',
    weight: '400',
    sample: 'Clear spacing, calm contrast, and honest hierarchy reduce visual friction before a single animation plays.',
  },
  {
    name: 'Caption',
    role: 'Helper notes, metadata, secondary labels',
    fontVar: 'var(--font-sans)',
    size: '0.8125rem',
    lineHeight: '1.45',
    tracking: '0em',
    weight: '400',
    sample: 'Updated November 2026 in the local studio index',
  },
  {
    name: 'Mono',
    role: 'Token names, coordinates, build logs',
    fontVar: 'var(--font-mono)',
    size: '0.75rem',
    lineHeight: '1.5',
    tracking: '0.01em',
    weight: '400',
    sample: '00:01.4  Frame laid out hero stage  1216 x 460',
  },
];

export const TYPE_PAIRINGS: TypePairing[] = [
  {
    id: 'editorial-paper',
    name: 'Editorial Paper',
    displayFont: 'Instrument Serif',
    bodyFont: 'Geist',
    monoFont: 'Geist Mono',
    displayFamilyCss: "'Instrument Serif', Georgia, serif",
    bodyFamilyCss: "'Geist', system-ui, sans-serif",
    vibe: 'Warm, authored, restrained',
    sampleHeadline: 'Quiet structure lets the craft speak first',
    sampleBody: 'Crisp humanist grotesk copy keeps dense specifications legible while condensed serif headings carry rhythm and warmth.',
    useCase: 'Component studios, design system handbooks, editorial landing pages.',
    scaleSpec: 'Display 64px / 1.04 · Body 15px / 1.60 · Mono 12px / 1.50',
    cssSnippet: `--font-display: 'Instrument Serif', Georgia, serif;
--font-sans: 'Geist', system-ui, sans-serif;
--font-mono: 'Geist Mono', monospace;`,
  },
  {
    id: 'technical-journal',
    name: 'Technical Journal',
    displayFont: 'Geist (Semibold)',
    bodyFont: 'Geist',
    monoFont: 'Geist Mono',
    displayFamilyCss: "'Geist', system-ui, sans-serif",
    bodyFamilyCss: "'Geist', system-ui, sans-serif",
    vibe: 'Precise, compact, utilitarian',
    sampleHeadline: 'Consistent API surfaces across every breakpoint',
    sampleBody: 'A single grotesk family tuned with tight heading tracking creates immediate visual alignment inside dense documentation views.',
    useCase: 'API docs, changelogs, internal developer consoles.',
    scaleSpec: 'Display 44px / 1.12 · Body 14px / 1.58 · Mono 12px / 1.45',
    cssSnippet: `--font-display: 'Geist', system-ui, sans-serif;
--font-sans: 'Geist', system-ui, sans-serif;
--font-mono: 'Geist Mono', monospace;`,
  },
  {
    id: 'serif-broadsheet',
    name: 'Broadsheet Essay',
    displayFont: 'Instrument Serif Italic',
    bodyFont: 'Georgia',
    monoFont: 'Geist Mono',
    displayFamilyCss: "'Instrument Serif', Georgia, serif",
    bodyFamilyCss: "Georgia, 'Times New Roman', serif",
    vibe: 'Literary, measured, unhurried',
    sampleHeadline: 'Notes on spacing, rhythm, and durable defaults',
    sampleBody: 'Pairing serif headlines with classic serif prose rewards sustained reading inside long-form guides and architecture memos.',
    useCase: 'Field guides, engineering essays, research notes.',
    scaleSpec: 'Display 52px / 1.08 · Body 17px / 1.72 · Mono 13px / 1.50',
    cssSnippet: `--font-display: 'Instrument Serif', Georgia, serif;
--font-sans: Georgia, 'Times New Roman', serif;
--font-mono: 'Geist Mono', monospace;`,
  },
  {
    id: 'blueprint-spec',
    name: 'Blueprint Specification',
    displayFont: 'Geist Mono',
    bodyFont: 'Geist',
    monoFont: 'Geist Mono',
    displayFamilyCss: "'Geist Mono', monospace",
    bodyFamilyCss: "'Geist', system-ui, sans-serif",
    vibe: 'Architectural, drafted, exact',
    sampleHeadline: 'FRAME 1216x460 · GRID 12 COL',
    sampleBody: 'Monospace labels make dimensions, grid math, and token scales effortless to compare across horizontally aligned cards.',
    useCase: 'Inspector panels, token tables, build logs, layout blueprints.',
    scaleSpec: 'Display 28px / 1.25 · Body 14px / 1.55 · Mono 12px / 1.45',
    cssSnippet: `--font-display: 'Geist Mono', monospace;
--font-sans: 'Geist', system-ui, sans-serif;
--font-mono: 'Geist Mono', monospace;`,
  },
  {
    id: 'calm-catalog',
    name: 'Calm Catalog',
    displayFont: 'Instrument Serif',
    bodyFont: 'Geist',
    monoFont: 'Geist Mono',
    displayFamilyCss: "'Instrument Serif', Georgia, serif",
    bodyFamilyCss: "'Geist', system-ui, sans-serif",
    vibe: 'Approachable, tactile, orderly',
    sampleHeadline: 'Every reusable pattern kept in plain sight',
    sampleBody: 'Generous vertical padding and restrained ink weights prevent catalog grids from feeling crowded even at high density.',
    useCase: 'Directories, release archives, pricing ledgers.',
    scaleSpec: 'Display 48px / 1.08 · Body 15px / 1.58 · Mono 12px / 1.50',
    cssSnippet: `--font-display: 'Instrument Serif', Georgia, serif;
--font-sans: 'Geist', system-ui, sans-serif;
--font-mono: 'Geist Mono', monospace;`,
  },
];

export const ICON_SHAPES: IconShapeItem[] = [
  {
    id: 'frame-grid',
    name: 'Frame Grid',
    category: 'layout',
    viewBox: '0 0 24 24',
    keywords: ['layout', 'bento', 'grid', 'columns'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>',
  },
  {
    id: 'token-swatch',
    name: 'Token Swatch',
    category: 'interface',
    viewBox: '0 0 24 24',
    keywords: ['color', 'palette', 'swatch', 'token'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16M12 4v16"/></svg>',
  },
  {
    id: 'layer-stack',
    name: 'Layer Stack',
    category: 'layout',
    viewBox: '0 0 24 24',
    keywords: ['layers', 'z-index', 'elevation', 'stack'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/></svg>',
  },
  {
    id: 'corner-radius',
    name: 'Corner Radius',
    category: 'layout',
    viewBox: '0 0 24 24',
    keywords: ['radius', 'border', 'curve', 'corner'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11a7 7 0 0 1 7-7h9"/><circle cx="11" cy="11" r="1.5"/></svg>',
  },
  {
    id: 'arrow-diagonal',
    name: 'Arrow Out',
    category: 'arrows',
    viewBox: '0 0 24 24',
    keywords: ['arrow', 'external', 'link', 'open'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>',
  },
  {
    id: 'arrow-return',
    name: 'Replay Arrow',
    category: 'arrows',
    viewBox: '0 0 24 24',
    keywords: ['replay', 'undo', 'reset', 'refresh'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.34-5.66L4 8.7"/><path d="M4 4v4.7h4.7"/></svg>',
  },
  {
    id: 'cursor-pointer',
    name: 'Agent Cursor',
    category: 'interface',
    viewBox: '0 0 24 24',
    keywords: ['cursor', 'select', 'pointer', 'agent'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l14 6.5-6 2-2.5 6.5L5 4z"/></svg>',
  },
  {
    id: 'bezier-curve',
    name: 'Motion Curve',
    category: 'system',
    viewBox: '0 0 24 24',
    keywords: ['motion', 'easing', 'bezier', 'curve'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19C10 19 10 5 20 5"/><circle cx="4" cy="19" r="1.5"/><circle cx="20" cy="5" r="1.5"/><path d="M6 19h5M13 5h5"/></svg>',
  },
  {
    id: 'ruler-measure',
    name: 'Spacing Ruler',
    category: 'layout',
    viewBox: '0 0 24 24',
    keywords: ['spacing', 'measure', 'gap', 'scale'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/></svg>',
  },
  {
    id: 'copy-sheet',
    name: 'Copy Sheet',
    category: 'interface',
    viewBox: '0 0 24 24',
    keywords: ['copy', 'clipboard', 'duplicate', 'code'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  },
  {
    id: 'code-brackets',
    name: 'Code Brackets',
    category: 'system',
    viewBox: '0 0 24 24',
    keywords: ['code', 'jsx', 'markup', 'snippet'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/></svg>',
  },
  {
    id: 'type-baseline',
    name: 'Type Baseline',
    category: 'system',
    viewBox: '0 0 24 24',
    keywords: ['type', 'font', 'serif', 'baseline'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14M12 6v12M8.5 18h7"/><path d="M4 21h16"/></svg>',
  },
  {
    id: 'check-circle',
    name: 'Verified Check',
    category: 'interface',
    viewBox: '0 0 24 24',
    keywords: ['check', 'done', 'valid', 'success'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.3 2.3 4.7-5"/></svg>',
  },
  {
    id: 'focus-target',
    name: 'Focus Target',
    category: 'system',
    viewBox: '0 0 24 24',
    keywords: ['focus', 'ring', 'accessibility', 'a11y'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V6a2 2 0 0 1 2-2h3"/><path d="M15 4h3a2 2 0 0 1 2 2v3"/><path d="M20 15v3a2 2 0 0 1-2 2h-3"/><path d="M9 20H6a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="12" r="2.5"/></svg>',
  },
  {
    id: 'swap-arrows',
    name: 'Toggle Swap',
    category: 'arrows',
    viewBox: '0 0 24 24',
    keywords: ['swap', 'compare', 'exchange', 'arrows'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h14l-3.5-3.5"/><path d="M19 15H5l3.5 3.5"/></svg>',
  },
  {
    id: 'arrow-collapse',
    name: 'Collapse Chevron',
    category: 'arrows',
    viewBox: '0 0 24 24',
    keywords: ['chevron', 'accordion', 'expand', 'close'],
    svgMarkup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5 5 5-5"/></svg>',
  },
];

export const FIELD_GUIDES: FieldGuide[] = [
  {
    id: 'warm-paper-contrast',
    title: 'Choosing ink and borders on warm paper backgrounds',
    topic: 'Color & Contrast',
    date: 'Nov 14, 2026',
    readTime: '5 min read',
    summary: 'Why pure black and crisp white drop shadows feel harsh on stone grounds, and how ink-tinted tokens fix hierarchy.',
    author: 'Priya Subramanian',
    role: 'Design Systems Lead',
    bodyParagraphs: [
      'When teams move away from stark white backgrounds toward warmer stone linen surfaces like #F4F1EC, defaults borrowed from cool gray systems immediately look off. Pure black ink creates excessive contrast glare, while cold gray hairlines appear dirty against warm mineral undertones.',
      'Lowering primary ink slightly to a deep espresso charcoal such as #1F1B18 preserves a 15.2:1 contrast ratio while softening the visual edge between glyphs and paper. Pairing that ink with warm stone hairlines (#DDD7CC) separates surfaces cleanly without needing heavy shadows.',
      'Always test muted metadata copy directly against its rendered surface rather than pure white. A gray that barely hits 4.5:1 on #FCFBF8 often drops below WCAG AA once placed over a pastel card tint or subtle hover background.',
    ],
    keyTakeaway: 'Tint your borders, shadows, and muted text toward the same hue temperature as your canvas, and verify contrast on the darkest pastel surface.',
  },
  {
    id: 'compositor-motion-rules',
    title: 'Keeping UI motion strictly on the GPU compositor',
    topic: 'Motion Craft',
    date: 'Oct 29, 2026',
    readTime: '4 min read',
    summary: 'A practical checklist for eliminating scroll stutter by animating transform and opacity instead of layout geometry.',
    author: 'Henrik Dalgaard',
    role: 'Frontend Engineer',
    bodyParagraphs: [
      'Most janky interface transitions come from one habit: animating properties that force the browser to recalculate layout every frame. Changing width, height, top, left, or padding inside a scroll handler triggers expensive reflow across neighboring elements.',
      'Replace positional animation with translate3d(x, y, 0) and replace width-based reveals with scaleX or clipped opacity layers. Even multiplayer cursor overlays stay silky at 60fps across mobile viewports when anchored at (0, 0) and moved exclusively via transform.',
      'Finally, treat prefers-reduced-motion as a first-class branch rather than an afterthought. Users who opt out of spatial motion should still see crisp opacity fades and immediately settled content with zero blocked clicks.',
    ],
    keyTakeaway: 'Restrict runtime animations to transform and opacity, avoid transition: all, and verify every sequence settles cleanly under reduced motion.',
  },
  {
    id: 'mobile-navigation-no-hamburger',
    title: 'When a visible pill grid beats a hidden mobile menu',
    topic: 'Mobile UX',
    date: 'Oct 11, 2026',
    readTime: '4 min read',
    summary: 'Small studios and documentation hubs benefit when every section stays one tap away instead of hiding behind an icon.',
    author: 'Mei-Ling Zhou',
    role: 'Product Designer',
    bodyParagraphs: [
      'Hamburger menus make sense when an application holds twenty nested routes. For a focused eight-route studio or handbook, hiding navigation inside a drawer adds an unnecessary tap and cuts discovery of secondary tools like tokens or guides.',
      'A compact 4-column by 2-row pill grid directly beneath the wordmark stays comfortably above the fold on modern phones while keeping every destination visible at a glance. Giving each link a minimum height of 40px ensures reliable thumb ergonomics.',
      'Use a calm tinted pill background to mark the active route instead of shrinking font sizes or relying on thin underlines that disappear on bright outdoor screens.',
    ],
    keyTakeaway: 'For eight or fewer primary routes, keep mobile navigation visible as a clean wrapped pill grid with 40px minimum touch targets.',
  },
  {
    id: 'hairlines-over-nested-boxes',
    title: 'Replacing nested cards with hairlines and whitespace',
    topic: 'Layout Hierarchy',
    date: 'Sep 24, 2026',
    readTime: '3 min read',
    summary: 'How to structure dense component specimens and stat bars without falling into the card-inside-a-card trap.',
    author: 'Tomasz Zielinski',
    role: 'UI Architect',
    bodyParagraphs: [
      'Nested rounded boxes accumulate visual noise rapidly. Placing a bordered card inside another bordered card inside a shadowed container wastes horizontal pixels and blurs which surface actually responds to interaction.',
      'Instead, use a single outer surface and divide internal groups with crisp 1px hairline rules or generous whitespace. On stat strips, four equal columns separated by vertical hairlines communicate far more authority than four floating mini-cards.',
      'Reserve subtle box shadows solely for elements that genuinely float above the document flow, such as toast notifications, popovers, slide-over drawers, and build progress HUDs.',
    ],
    keyTakeaway: 'Keep border nesting flat: one elevated surface per band, separated internally by 1px rules and deliberate spacing.',
  },
  {
    id: 'honest-metrics-tabular-nums',
    title: 'Designing live counters that never jump or exaggerate',
    topic: 'Data Display',
    date: 'Sep 06, 2026',
    readTime: '3 min read',
    summary: 'Deriving displayed counts directly from source datasets and locking digit widths with tabular-nums.',
    author: 'Nadia Okafor',
    role: 'Staff Frontend Developer',
    bodyParagraphs: [
      'Proportional numerals look elegant inside prose, yet they wobble horizontally whenever a timer, step counter, or pagination indicator updates. Adding font-variant-numeric: tabular-nums snaps every digit to an equal advance width.',
      'Just as important is honesty in what metrics measure. Derive catalog counts directly from the length of the exported arrays so adding or removing a component updates every banner, badge, and stat strip automatically.',
      'Skip fabricated adoption numbers or arbitrary uptime claims; real structural counts carry far more credibility for engineers inspecting a design system.',
    ],
    keyTakeaway: 'Apply tabular-nums to every dynamic number and compute studio counts straight from your single source of truth arrays.',
  },
  {
    id: 'accessible-drawers-and-focus',
    title: 'Building slide-over drawers that respect the keyboard',
    topic: 'Accessibility',
    date: 'Aug 19, 2026',
    readTime: '5 min read',
    summary: 'The small interaction details that make blueprint inspectors and reading drawers feel solid without heavy libraries.',
    author: 'Daniela Morales',
    role: 'Accessibility Specialist',
    bodyParagraphs: [
      'Any overlay or drawer that responds to mouse clicks must also close predictably when the user presses Escape or clicks the dimmed backdrop. Binding a keydown listener inside an effect tied to open state keeps cleanup effortless.',
      'Give the drawer surface role="dialog", aria-modal="true", and a clear aria-labelledby heading. Keep the reading column capped near 65 characters so long-form guides remain comfortable even on wide desktop monitors.',
      'Avoid hiding focus rings on close buttons or tab toggles. A crisp 2px terracotta outline with a 2px offset matches the editorial palette while guaranteeing unmistakable keyboard location.',
    ],
    keyTakeaway: 'Wire Escape dismissal, dialog semantics, 65ch line lengths, and visible focus-visible outlines into every drawer from day one.',
  },
];

export const TOTAL_TOKEN_COUNT =
  COLOR_TOKENS.reduce((sum, group) => sum + group.tokens.length, 0) +
  RADIUS_TOKENS.length +
  SPACING_TOKENS.length +
  SHADOW_TOKENS.length;

export const STUDIO_COUNTS = {
  components: UI_COMPONENTS.length,
  templates: TEMPLATES.length,
  motion: MOTION_PRESETS.length,
  tokens: TOTAL_TOKEN_COUNT,
  typography: TYPE_PAIRINGS.length,
  icons: ICON_SHAPES.length,
  guides: FIELD_GUIDES.length,
};

export const BENTO_SECTIONS: BentoSection[] = [
  {
    id: 'components',
    title: 'Components',
    path: '/components',
    pastelVar: 'var(--pastel-ice)',
    description: 'Interactive React and Tailwind v4 primitives ready to test live and copy straight into product code.',
    count: STUDIO_COUNTS.components,
    countUnit: 'components',
    layoutSpan: 'card',
    tag: 'Interactive',
  },
  {
    id: 'templates',
    title: 'Templates',
    path: '/templates',
    pastelVar: 'var(--pastel-mint)',
    description: 'Architectural page blueprints with responsive rules and inspectable starter JSX.',
    count: STUDIO_COUNTS.templates,
    countUnit: 'blueprints',
    layoutSpan: 'card',
    tag: 'Layouts',
  },
  {
    id: 'motion',
    title: 'Motion',
    path: '/motion',
    pastelVar: 'var(--pastel-cream)',
    description: 'Playable springs, easing curves, staggers, and reduced-motion fallbacks built for the compositor.',
    count: STUDIO_COUNTS.motion,
    countUnit: 'presets',
    layoutSpan: 'card',
    tag: 'Lab',
  },
  {
    id: 'tokens',
    title: 'Tokens',
    path: '/tokens',
    pastelVar: 'var(--pastel-blush)',
    description: 'Warm stone colors, terracotta accent roles, radii, spacing ladders, and one-click CSS export.',
    count: STUDIO_COUNTS.tokens,
    countUnit: 'tokens',
    layoutSpan: 'card',
    tag: 'System',
  },
  {
    id: 'typography',
    title: 'Typography',
    path: '/typography',
    pastelVar: 'var(--pastel-lavender)',
    description: 'Live editable type tester pairing Instrument Serif, Geist, and Geist Mono across a modular scale.',
    count: STUDIO_COUNTS.typography,
    countUnit: 'pairings',
    layoutSpan: 'card',
    tag: 'Specimen',
  },
  {
    id: 'icons',
    title: 'Icons',
    path: '/icons',
    pastelVar: 'var(--pastel-sage)',
    description: 'Crisp minimalist geometric SVG marks with live size, stroke tint, and one-click markup copy.',
    count: STUDIO_COUNTS.icons,
    countUnit: 'marks',
    layoutSpan: 'card',
    tag: 'SVG',
  },
  {
    id: 'guides',
    title: 'Field Guides',
    path: '/guides',
    pastelVar: 'var(--pastel-sand)',
    description: 'Concise engineering notes on contrast, GPU-safe motion, accessible drawers, and hairline layout hierarchy.',
    count: STUDIO_COUNTS.guides,
    countUnit: 'guides',
    layoutSpan: 'wide',
    tag: 'Reading Room',
  },
];

const componentsByCategory = COMPONENT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
  label: cat.label,
  value: UI_COMPONENTS.filter((item) => item.category === cat.id).length,
}));

export const SYSTEM_MATRIX: SystemMatrixDomain[] = [
  {
    id: 'tokens',
    label: 'Tokens',
    path: '/tokens',
    count: STUDIO_COUNTS.tokens,
    unit: 'design tokens',
    pastelVar: 'var(--pastel-blush)',
    accentHex: '#B4422C',
    summary: 'Foundational color, radius, spacing, and hairline elevation variables exported as a single stylesheet.',
    breakdown: [
      { label: 'Color tokens', value: COLOR_TOKENS.reduce((acc, g) => acc + g.tokens.length, 0) },
      { label: 'Spacing steps', value: SPACING_TOKENS.length },
      { label: 'Radii & shadows', value: RADIUS_TOKENS.length + SHADOW_TOKENS.length },
    ],
    gridBox: { x: 16, y: 16, w: 230, h: 158 },
  },
  {
    id: 'icons',
    label: 'Vector Marks',
    path: '/icons',
    count: STUDIO_COUNTS.icons,
    unit: 'geometric marks',
    pastelVar: 'var(--pastel-sage)',
    accentHex: '#43643B',
    summary: 'Single-stroke geometric SVG symbols tuned to 1.5px stroke weight across four visual sizes.',
    breakdown: [
      { label: 'Interface', value: ICON_SHAPES.filter((i) => i.category === 'interface').length },
      { label: 'Layout', value: ICON_SHAPES.filter((i) => i.category === 'layout').length },
      { label: 'Arrows & system', value: ICON_SHAPES.filter((i) => i.category === 'arrows' || i.category === 'system').length },
    ],
    gridBox: { x: 256, y: 16, w: 170, h: 108 },
  },
  {
    id: 'components',
    label: 'Components',
    path: '/components',
    count: STUDIO_COUNTS.components,
    unit: 'live patterns',
    pastelVar: 'var(--pastel-ice)',
    accentHex: '#2C5F6E',
    summary: 'Interactive React primitives grouped across actions, inputs, navigation, feedback, data, and overlays.',
    breakdown: componentsByCategory.slice(0, 4),
    gridBox: { x: 256, y: 134, w: 170, h: 158 },
  },
  {
    id: 'templates',
    label: 'Templates',
    path: '/templates',
    count: STUDIO_COUNTS.templates,
    unit: 'layout blueprints',
    pastelVar: 'var(--pastel-mint)',
    accentHex: '#0F5C52',
    summary: 'Full-page structural wireframes covering editorial homepages, handbooks, changelogs, and catalogs.',
    breakdown: [
      { label: 'Editorial & docs', value: 3 },
      { label: 'Directory & ledgers', value: 3 },
    ],
    gridBox: { x: 16, y: 184, w: 112, h: 108 },
  },
  {
    id: 'motion',
    label: 'Motion',
    path: '/motion',
    count: STUDIO_COUNTS.motion,
    unit: 'playable presets',
    pastelVar: 'var(--pastel-cream)',
    accentHex: '#A6630C',
    summary: 'Compositor-safe springs, curves, staggers, and reduced-motion fallbacks ready to copy.',
    breakdown: [
      { label: 'Springs & morphs', value: MOTION_PRESETS.filter((m) => m.kind === 'spring' || m.kind === 'morph').length },
      { label: 'Easing & stagger', value: MOTION_PRESETS.filter((m) => m.kind === 'easing' || m.kind === 'stagger').length },
      { label: 'Press & fallback', value: MOTION_PRESETS.filter((m) => m.kind === 'press' || m.kind === 'layout').length },
    ],
    gridBox: { x: 138, y: 184, w: 108, h: 108 },
  },
  {
    id: 'typography',
    label: 'Typography',
    path: '/typography',
    count: STUDIO_COUNTS.typography,
    unit: 'type pairings',
    pastelVar: 'var(--pastel-lavender)',
    accentHex: '#634A7E',
    summary: 'Display, prose, and monospace pairings validated on a seven-step modular scale.',
    breakdown: [
      { label: 'Curated pairings', value: TYPE_PAIRINGS.length },
      { label: 'Scale steps', value: TYPE_SCALE.length },
    ],
    gridBox: { x: 436, y: 16, w: 108, h: 134 },
  },
  {
    id: 'guides',
    label: 'Field Guides',
    path: '/guides',
    count: STUDIO_COUNTS.guides,
    unit: 'engineering notes',
    pastelVar: 'var(--pastel-sand)',
    accentHex: '#7A5428',
    summary: 'Short practical essays explaining the design decisions behind every surface in the studio.',
    breakdown: [
      { label: 'Visual & contrast', value: 2 },
      { label: 'Motion & a11y', value: 2 },
      { label: 'Layout & mobile', value: 2 },
    ],
    gridBox: { x: 436, y: 160, w: 108, h: 132 },
  },
];

export const LATEST_ADDITIONS: LatestAddition[] = [
  {
    id: 'tactile-button',
    title: 'Tactile Action Button',
    kind: 'Component',
    path: '/components',
    date: 'Nov 18',
    note: 'Terracotta fill with crisp 0.98 press scale and focus ring',
  },
  {
    id: 'warm-paper-contrast',
    title: 'Warm paper ink & contrast',
    kind: 'Guide',
    path: '/guides',
    date: 'Nov 14',
    note: '5 min note on pairing espresso ink with stone linen grounds',
  },
];

export function buildTokensCssExport(): string {
  const lines: string[] = [':root {'];
  for (const group of COLOR_TOKENS) {
    lines.push(`  /* ${group.title} */`);
    for (const t of group.tokens) {
      lines.push(`  ${t.token}: ${t.hex};`);
    }
    lines.push('');
  }
  lines.push('  /* Radii */');
  for (const r of RADIUS_TOKENS) {
    lines.push(`  ${r.token}: ${r.value};`);
  }
  lines.push('');
  lines.push('  /* Shadows */');
  for (const s of SHADOW_TOKENS.filter((item) => item.token.startsWith('--'))) {
    lines.push(`  ${s.token}: ${s.value};`);
  }
  lines.push('}');
  return lines.join('\n');
}
