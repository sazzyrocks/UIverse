import { useMemo, useState } from 'react';
import {
  ArrowCounterClockwise,
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
} from '@phosphor-icons/react';
import { BuildReveal } from '../components/build/BuildReveal';
import { CopyButton } from '../components/layout/CopyButton';
import { PageBanner } from '../components/layout/PageBanner';
import { cn } from '../lib/utils';
import {
  STUDIO_COUNTS,
  TYPE_PAIRINGS,
  TYPE_SCALE,
  type TypePairing,
} from '../data/uiverseData';
import type { AgentName } from '../components/build/buildSequence';

const PAIRING_AGENTS: AgentName[] = ['Type', 'Prism', 'Frame', 'Grid', 'Palette'];

type TextAlignment = 'left' | 'center' | 'right';

const DEFAULT_HEADLINE = 'Quiet structure lets the craft speak first';
const DEFAULT_BODY =
  'Generous spacing, deep charcoal ink, and disciplined scale keep dense interface specs effortless to scan across desktop and mobile screens.';

const DISPLAY_SIZE_STEPS = [
  { label: 'S', value: 36 },
  { label: 'M', value: 48 },
  { label: 'L', value: 60 },
  { label: 'XL', value: 72 },
] as const;

const LINE_HEIGHT_OPTIONS = [
  { label: 'Tight', value: 1.04 },
  { label: 'Snug', value: 1.12 },
  { label: 'Balanced', value: 1.24 },
  { label: 'Open', value: 1.38 },
] as const;

const ALIGNMENT_OPTIONS: {
  id: TextAlignment;
  label: string;
  icon: typeof TextAlignLeft;
}[] = [
  { id: 'left', label: 'Left', icon: TextAlignLeft },
  { id: 'center', label: 'Center', icon: TextAlignCenter },
  { id: 'right', label: 'Right', icon: TextAlignRight },
];

export function TypographyPage() {
  const [headlineText, setHeadlineText] = useState(DEFAULT_HEADLINE);
  const [bodyText, setBodyText] = useState(DEFAULT_BODY);
  const [displaySize, setDisplaySize] = useState(52);
  const [lineHeight, setLineHeight] = useState(1.08);
  const [alignment, setAlignment] = useState<TextAlignment>('left');
  const [syncLiveCopy, setSyncLiveCopy] = useState(true);
  const [italicDisplay, setItalicDisplay] = useState(false);

  const isModified = useMemo(
    () =>
      headlineText !== DEFAULT_HEADLINE ||
      bodyText !== DEFAULT_BODY ||
      displaySize !== 52 ||
      lineHeight !== 1.08 ||
      alignment !== 'left' ||
      italicDisplay ||
      !syncLiveCopy,
    [
      headlineText,
      bodyText,
      displaySize,
      lineHeight,
      alignment,
      italicDisplay,
      syncLiveCopy,
    ]
  );

  const handleReset = () => {
    setHeadlineText(DEFAULT_HEADLINE);
    setBodyText(DEFAULT_BODY);
    setDisplaySize(52);
    setLineHeight(1.08);
    setAlignment('left');
    setSyncLiveCopy(true);
    setItalicDisplay(false);
  };

  const bodyLineHeight = useMemo(() => {
    if (lineHeight <= 1.06) return 1.5;
    if (lineHeight <= 1.15) return 1.6;
    if (lineHeight <= 1.28) return 1.68;
    return 1.75;
  }, [lineHeight]);

  const alignmentClass =
    alignment === 'center'
      ? 'text-center mx-auto'
      : alignment === 'right'
        ? 'text-right ml-auto'
        : 'text-left';

  return (
    <div className="studio-container space-y-10 py-8 sm:space-y-12 sm:py-10">
      <PageBanner
        title="Typography"
        subtitle="Test display, prose, and monospace pairings directly on warm cream paper. Edit headlines live, adjust scale and rhythm, and copy exact CSS font stacks."
        pastelVar="var(--pastel-lavender)"
        countLabel={`${STUDIO_COUNTS.typography} pairings, ${TYPE_SCALE.length} scale steps`}
        action={
          isModified ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-sans text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,opacity] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98]"
            >
              <ArrowCounterClockwise size={15} aria-hidden="true" />
              <span>Reset tester</span>
            </button>
          ) : undefined
        }
      />

      <section data-section="">
        <BuildReveal
          agent="Type"
          log="mounted live specimen tester"
          tone="lavender"
          as="div"
          className="rounded-[20px]"
        >
          <div className="paper-card p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <div>
              <h2 className="font-display text-[1.75rem] leading-tight text-[var(--ink-primary)]">
                Live specimen tester
              </h2>
              <p className="mt-1 font-sans text-[14px] text-[var(--ink-secondary)]">
                Type or paste your own interface copy to preview hierarchy across every pairing below.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 font-sans text-[13px] font-medium text-[var(--ink-secondary)]">
              <input
                type="checkbox"
                checked={syncLiveCopy}
                onChange={(e) => setSyncLiveCopy(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Apply custom text to all pairings</span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="specimen-headline-input"
                  className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                >
                  Headline specimen
                </label>
                <input
                  id="specimen-headline-input"
                  type="text"
                  value={headlineText}
                  onChange={(e) => setHeadlineText(e.target.value)}
                  placeholder="Enter a headline to test..."
                  className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 font-sans text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--accent)] focus-visible:bg-[var(--bg-surface)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="specimen-body-input"
                  className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                >
                  Body copy specimen
                </label>
                <textarea
                  id="specimen-body-input"
                  rows={3}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Enter supporting paragraph text..."
                  className="w-full resize-y rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 font-sans text-[14px] leading-relaxed text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--accent)] focus-visible:bg-[var(--bg-surface)]"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="specimen-size-range"
                    className="font-sans text-[13px] font-medium text-[var(--ink-primary)]"
                  >
                    Display size
                  </label>
                  <span className="font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
                    {displaySize}px
                  </span>
                </div>
                <input
                  id="specimen-size-range"
                  type="range"
                  min={28}
                  max={80}
                  step={1}
                  value={displaySize}
                  onChange={(e) => setDisplaySize(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[var(--accent)]"
                />
                <div className="flex flex-wrap gap-2">
                  {DISPLAY_SIZE_STEPS.map((step) => {
                    const active = displaySize === step.value;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => setDisplaySize(step.value)}
                        className={cn(
                          'inline-flex min-h-[34px] min-w-[54px] items-center justify-center rounded-lg border px-2.5 font-mono text-[12px] font-medium tabular-nums transition-[transform,opacity] duration-150 active:scale-[0.98]',
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                        )}
                      >
                        {step.label} {step.value}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                    Line height
                  </span>
                  <div
                    role="group"
                    aria-label="Display line height"
                    className="grid grid-cols-2 gap-1.5"
                  >
                    {LINE_HEIGHT_OPTIONS.map((option) => {
                      const active = lineHeight === option.value;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => setLineHeight(option.value)}
                          aria-pressed={active}
                          className={cn(
                            'min-h-[36px] rounded-lg border px-2.5 font-sans text-[12px] font-medium tabular-nums transition-[transform,opacity] duration-150 active:scale-[0.98]',
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                          )}
                        >
                          {option.label} {option.value.toFixed(2)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-sans text-[13px] font-medium text-[var(--ink-primary)]">
                    Alignment & style
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div
                      role="group"
                      aria-label="Text alignment"
                      className="inline-flex flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5"
                    >
                      {ALIGNMENT_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const active = alignment === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAlignment(opt.id)}
                            aria-label={`Align ${opt.label.toLowerCase()}`}
                            aria-pressed={active}
                            className={cn(
                              'inline-flex min-h-[32px] flex-1 items-center justify-center rounded-md transition-[transform,opacity] duration-150 active:scale-[0.97]',
                              active
                                ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-[var(--shadow-xs)]'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                            )}
                          >
                            <Icon size={16} aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setItalicDisplay((prev) => !prev)}
                      aria-pressed={italicDisplay}
                      aria-label="Toggle italic display"
                      className={cn(
                        'inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded-lg border px-2.5 font-display text-[17px] italic transition-[transform,opacity] duration-150 active:scale-[0.98]',
                        italicDisplay
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                      )}
                    >
                      Aa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="specimen-grid mt-6 overflow-hidden rounded-2xl border border-[var(--border-hairline)] px-6 py-8 sm:px-9 sm:py-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
              <span>Instrument Serif / Geist / Geist Mono</span>
              <span>
                {displaySize}px / {lineHeight.toFixed(2)} lh / {alignment}
              </span>
            </div>
            <div className={cn('max-w-4xl', alignmentClass)}>
              <p
                className={cn(
                  'font-display text-[var(--ink-primary)] break-words',
                  italicDisplay && 'italic'
                )}
                style={{
                  fontSize: `clamp(1.75rem, 6vw, ${displaySize}px)`,
                  lineHeight,
                  letterSpacing: '-0.02em',
                }}
              >
                {headlineText.trim() || 'Start typing a headline above'}
              </p>
              <p
                className={cn(
                  'mt-4 max-w-[65ch] font-sans text-[15px] text-[var(--ink-secondary)] sm:text-[16px]',
                  alignmentClass
                )}
                style={{ lineHeight: bodyLineHeight }}
              >
                {bodyText.trim() || 'Supporting body text previews here with balanced contrast.'}
              </p>
            </div>
          </div>
          </div>
        </BuildReveal>
      </section>

      <section data-section="" className="space-y-5">
        <BuildReveal
          agent="Conductor"
          log="titled pairing showcase"
          tone="lavender"
          as="div"
          className="rounded-xl"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-[2rem] leading-tight text-[var(--ink-primary)]">
                Curated pairings
              </h2>
              <p className="mt-1 font-sans text-[14px] text-[var(--ink-secondary)]">
                Five font stacks tuned for editorial systems, technical docs, and dense catalogs.
              </p>
            </div>
            <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
              {TYPE_PAIRINGS.length} stacks
            </span>
          </div>
        </BuildReveal>

        <div className="space-y-4">
          {TYPE_PAIRINGS.map((pairing: TypePairing, index) => {
            const displayIsMono = pairing.displayFont.toLowerCase().includes('mono');
            const displayIsItalic =
              italicDisplay || pairing.displayFont.toLowerCase().includes('italic');
            const headline = syncLiveCopy
              ? headlineText.trim() || pairing.sampleHeadline
              : pairing.sampleHeadline;
            const body = syncLiveCopy
              ? bodyText.trim() || pairing.sampleBody
              : pairing.sampleBody;
            const agent = PAIRING_AGENTS[index % PAIRING_AGENTS.length];

            return (
              <BuildReveal
                key={pairing.id}
                as="article"
                agent={agent}
                log={`set ${pairing.name}`}
                tone="lavender"
                className="rounded-[20px]"
              >
                <div className="paper-card grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[var(--pastel-lavender)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-primary)] tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="font-sans text-[12px] font-medium text-[var(--ink-muted)]">
                          {pairing.vibe}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-[var(--ink-primary)]">
                        {pairing.name}
                      </h3>
                      <p className="mt-2 font-sans text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                        {pairing.useCase}
                      </p>
                    </div>

                    <dl className="space-y-1.5 border-t border-[var(--border-hairline)] pt-4 font-sans text-[12px]">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[var(--ink-muted)]">Display</dt>
                        <dd className="font-medium text-[var(--ink-primary)]">
                          {pairing.displayFont}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[var(--ink-muted)]">Body</dt>
                        <dd className="font-medium text-[var(--ink-primary)]">
                          {pairing.bodyFont}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[var(--ink-muted)]">Mono</dt>
                        <dd className="font-mono text-[11px] text-[var(--ink-primary)]">
                          {pairing.monoFont}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-8 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
                    <div className={cn('min-w-0 max-w-full', alignmentClass)}>
                      <p
                        className={cn(
                          'break-words text-[var(--ink-primary)]',
                          displayIsItalic && 'italic',
                          pairing.displayFont.includes('Semibold') && 'font-semibold tracking-[-0.025em]'
                        )}
                        style={{
                          fontFamily: pairing.displayFamilyCss,
                          fontSize: displayIsMono
                            ? `clamp(1.25rem, 2.8vw, ${Math.min(displaySize, 34)}px)`
                            : `clamp(1.7rem, 3.8vw, ${Math.min(displaySize, 56)}px)`,
                          lineHeight: displayIsMono ? 1.25 : lineHeight,
                          letterSpacing: displayIsMono ? '-0.01em' : '-0.018em',
                        }}
                      >
                        {headline}
                      </p>
                      <p
                        className={cn(
                          'mt-3 max-w-[62ch] text-[15px] text-[var(--ink-secondary)]',
                          alignmentClass
                        )}
                        style={{
                          fontFamily: pairing.bodyFamilyCss,
                          lineHeight: bodyLineHeight,
                        }}
                      >
                        {body}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="mb-1.5 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                          {pairing.scaleSpec}
                        </p>
                        <pre className="code-scroll overflow-x-auto font-mono text-[12px] leading-relaxed text-[var(--ink-primary)]">
                          <code>{pairing.cssSnippet}</code>
                        </pre>
                      </div>
                      <CopyButton
                        code={pairing.cssSnippet}
                        label="Copy CSS"
                        toastMessage={`Copied ${pairing.name} CSS`}
                      />
                    </div>
                  </div>
                </div>
              </BuildReveal>
            );
          })}
        </div>
      </section>

      <section data-section="">
        <BuildReveal
          agent="Grid"
          log="aligned modular type scale"
          tone="lavender"
          as="div"
          className="rounded-[20px]"
        >
          <div className="paper-card overflow-hidden">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8">
            <div>
              <h2 className="font-display text-[2rem] leading-tight text-[var(--ink-primary)]">
                Modular type scale
              </h2>
              <p className="mt-1 font-sans text-[14px] text-[var(--ink-secondary)]">
                Seven consistent steps mapped directly to CSS variables in tokens.css.
              </p>
            </div>
            <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
              {TYPE_SCALE.length} steps
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-sans text-[12px] font-medium text-[var(--ink-muted)]">
                  <th className="px-6 py-3.5 sm:pl-8">Token</th>
                  <th className="px-4 py-3.5">Size</th>
                  <th className="px-4 py-3.5">Line</th>
                  <th className="px-4 py-3.5">Track</th>
                  <th className="px-4 py-3.5">Weight</th>
                  <th className="px-6 py-3.5 sm:pr-8">Live sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {TYPE_SCALE.map((step) => {
                  const isDisplay = step.name.startsWith('Display');
                  const isMono = step.name === 'Mono';
                  return (
                    <tr
                      key={step.name}
                      className="align-baseline transition-[opacity] duration-150 hover:bg-[var(--bg-canvas)]/60"
                    >
                      <td className="px-6 py-5 sm:pl-8">
                        <p className="font-sans text-[14px] font-semibold text-[var(--ink-primary)]">
                          {step.name}
                        </p>
                        <p className="mt-0.5 font-sans text-[12px] text-[var(--ink-muted)]">
                          {step.role}
                        </p>
                        <code className="mt-1 inline-block rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                          {step.fontVar}
                        </code>
                      </td>
                      <td className="px-4 py-5 font-mono text-[12px] text-[var(--ink-primary)] tabular-nums">
                        {step.size}
                      </td>
                      <td className="px-4 py-5 font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
                        {step.lineHeight}
                      </td>
                      <td className="px-4 py-5 font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
                        {step.tracking}
                      </td>
                      <td className="px-4 py-5 font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
                        {step.weight}
                      </td>
                      <td className="px-6 py-5 sm:pr-8">
                        <p
                          className="max-w-[36ch] text-[var(--ink-primary)]"
                          style={{
                            fontFamily: step.fontVar,
                            fontSize: isDisplay
                              ? step.name === 'Display XL'
                                ? 'clamp(1.75rem, 2.8vw, 2.5rem)'
                                : 'clamp(1.5rem, 2.3vw, 2.1rem)'
                              : step.size,
                            lineHeight: step.lineHeight,
                            letterSpacing: step.tracking,
                            fontWeight: Number(step.weight),
                          }}
                        >
                          {isMono ? (
                            <span className="tabular-nums">{step.sample}</span>
                          ) : (
                            step.sample
                          )}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </div>
        </BuildReveal>
      </section>
    </div>
  );
}

export default TypographyPage;
