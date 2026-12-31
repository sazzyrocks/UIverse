import { useMemo, useState } from 'react';
import { Check } from '@phosphor-icons/react';
import {
  buildTokensCssExport,
  COLOR_TOKENS,
  RADIUS_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
  TOTAL_TOKEN_COUNT,
} from '../data/uiverseData';
import { cn } from '../lib/utils';
import type { AgentName } from '../components/build/buildSequence';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import { CopyButton } from '../components/layout/CopyButton';
import { useToast } from '../components/layout/Toast';

type ColorCopyMode = 'var' | 'hex';

const SWATCH_AGENTS: AgentName[] = ['Palette', 'Token', 'Prism', 'Grid'];

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function TokensPage() {
  const [copyMode, setCopyMode] = useState<ColorCopyMode>('var');
  const [recentlyCopied, setRecentlyCopied] = useState<string | null>(null);
  const { showToast } = useToast();
  const fullCssExport = useMemo(() => buildTokensCssExport(), []);

  const handleSwatchCopy = async (tokenName: string, hex: string) => {
    const payload = copyMode === 'var' ? `var(${tokenName})` : hex;
    const ok = await copyText(payload);
    if (ok) {
      setRecentlyCopied(tokenName);
      showToast(`Copied ${payload}`, 'success');
      window.setTimeout(() => {
        setRecentlyCopied((prev) => (prev === tokenName ? null : prev));
      }, 1400);
    } else {
      showToast('Unable to copy automatically', 'error');
    }
  };

  return (
    <div className="studio-container space-y-10 py-8 sm:py-10">
      <PageBanner
        title="Tokens"
        subtitle="Warm stone linen colors, single terracotta accent roles, radius curves, spacing steps, and espresso-tinted elevation tokens backing every UIverse surface."
        pastelVar="var(--pastel-blush)"
        countLabel={`${TOTAL_TOKEN_COUNT} design tokens`}
        action={
          <CopyButton
            code={fullCssExport}
            label="Copy tokens.css"
            variant="primary"
            toastMessage="Copied full :root tokens.css"
          />
        }
      />

      {/* Color Tokens Band */}
      <section data-section="" className="space-y-6">
        <BuildReveal
          agent="Token"
          log="prepared token copy bar"
          label="Token export toolbar"
          tone="blush"
          as="div"
          className="rounded-[14px]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div>
              <h2 className="font-display text-[32px] leading-tight tracking-[-0.015em] text-[var(--ink-primary)]">
                Color tokens
              </h2>
              <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                Click any swatch to copy its CSS custom property or raw hex value.{' '}
                <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
                  (<span data-tally={TOTAL_TOKEN_COUNT}>{TOTAL_TOKEN_COUNT}</span> total tokens)
                </span>
              </p>
            </div>
            <div
              role="radiogroup"
              aria-label="Swatch copy format"
              className="inline-flex rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5"
            >
              {(
                [
                  { id: 'var', label: 'Copy CSS var' },
                  { id: 'hex', label: 'Copy hex' },
                ] as const
              ).map((mode) => {
                const active = copyMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    role="radio"
                    aria-checked={active}
                    type="button"
                    onClick={() => setCopyMode(mode.id)}
                    className={cn(
                      'min-h-[32px] cursor-pointer rounded-[8px] px-3 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]',
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    )}
                    style={active ? { boxShadow: 'var(--shadow-xs)' } : undefined}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </BuildReveal>

        <div className="space-y-8">
          {COLOR_TOKENS.map((group) => (
            <div key={group.id} className="space-y-3.5">
              <BuildReveal
                agent="Type"
                log={`labeled ${group.title}`}
                label={group.title}
                tone="blush"
                as="div"
              >
                <div>
                  <h3 className="text-[15px] font-semibold text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                    {group.description}
                  </p>
                </div>
              </BuildReveal>

              <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.tokens.map((item, idx) => {
                  const isCopied = recentlyCopied === item.token;
                  const swatchPaint = group.id === 'pastels' ? item.hex : undefined;
                  return (
                    <BuildReveal
                      key={item.token}
                      as="div"
                      agent={SWATCH_AGENTS[idx % SWATCH_AGENTS.length]}
                      log={`mixed ${item.name}`}
                      label={item.name}
                      tone="blush"
                      paint={swatchPaint}
                      className="min-w-0 rounded-[16px]"
                    >
                      <button
                        type="button"
                        onClick={() => handleSwatchCopy(item.token, item.hex)}
                        className="group flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left transition-[transform,border-color] duration-150 hover:border-[var(--border-strong)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <div
                          className="relative h-20 w-full border-b border-[var(--border-hairline)]"
                          style={{ backgroundColor: item.hex }}
                        >
                          {isCopied && (
                            <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                              <Check size={11} weight="bold" aria-hidden="true" />
                              Copied
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-1 p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-[13px] font-semibold text-[var(--ink-primary)]">
                              {item.name}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                              {item.hex}
                            </span>
                          </div>
                          <code className="font-mono text-[11.5px] text-[var(--accent-hover)]">
                            {item.token}
                          </code>
                          <p className="mt-1 text-[12px] leading-snug text-[var(--ink-secondary)]">
                            {item.role}
                          </p>
                          <p className="mt-auto pt-1.5 font-mono text-[10.5px] text-[var(--ink-muted)] tabular-nums">
                            {item.contrastNote}
                          </p>
                        </div>
                      </button>
                    </BuildReveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Radius & Spacing Band */}
      <section
        data-section=""
        className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-2"
      >
        {/* Radius scale */}
        <BuildReveal
          agent="Grid"
          log="measured radius scale"
          label="Radius scale"
          tone="blush"
          as="div"
          className="min-w-0 rounded-[20px]"
        >
          <div className="flex h-full flex-col space-y-4">
            <div>
              <h2 className="font-display text-[30px] leading-tight tracking-[-0.015em] text-[var(--ink-primary)]">
                Radius scale
              </h2>
              <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                Consistent corner geometry from small keyboard hints up to hero stages.
              </p>
            </div>
            <div className="flex-1 divide-y divide-[var(--border-hairline)] rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {RADIUS_TOKENS.map((item) => (
                <div
                  key={item.token}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className="h-12 w-12 shrink-0 border-2 border-[var(--accent)] bg-[var(--accent-soft)]"
                      style={{ borderRadius: item.value }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-[var(--ink-primary)]">
                          {item.name}
                        </span>
                        <code className="font-mono text-[11px] text-[var(--accent-hover)]">
                          {item.token}
                        </code>
                      </div>
                      <p className="truncate text-[12px] text-[var(--ink-secondary)]">
                        {item.usage}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] font-medium text-[var(--ink-primary)] tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BuildReveal>

        {/* Spacing scale */}
        <BuildReveal
          agent="Grid"
          log="plotted spacing ladder"
          label="Spacing scale"
          tone="blush"
          as="div"
          className="min-w-0 rounded-[20px]"
        >
          <div className="flex h-full flex-col space-y-4">
            <div>
              <h2 className="font-display text-[30px] leading-tight tracking-[-0.015em] text-[var(--ink-primary)]">
                Spacing scale
              </h2>
              <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                Visual ladder on a 4px base rhythm with rem and px equivalents.
              </p>
            </div>
            <div className="flex-1 divide-y divide-[var(--border-hairline)] rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {SPACING_TOKENS.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-[78px_minmax(0,1fr)_96px] items-center gap-3 px-5 py-3.5"
                >
                  <span className="font-mono text-[12px] font-medium text-[var(--ink-primary)]">
                    {item.name}
                  </span>
                  <div className="flex min-w-0 items-center">
                    <div
                      className="h-3 rounded-full bg-[var(--accent)]"
                      style={{
                        width: `${Math.min(100, (item.pxValue / 64) * 100)}%`,
                        minWidth: '8px',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-right font-mono text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                    {item.value} / {item.token}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BuildReveal>
      </section>

      {/* Elevation & Hairlines Band */}
      <section
        data-section=""
        className="space-y-5 border-t border-[var(--border-hairline)] pt-10"
      >
        <BuildReveal
          agent="Prism"
          log="titled elevation scale"
          label="Elevation heading"
          tone="blush"
          as="div"
        >
          <div>
            <h2 className="font-display text-[32px] leading-tight tracking-[-0.015em] text-[var(--ink-primary)]">
              Elevation &amp; hairlines
            </h2>
            <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
              Rest cards flat on warm stone with 1px rules; reserve soft espresso-tinted shadows for floating overlays.
            </p>
          </div>
        </BuildReveal>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHADOW_TOKENS.map((item) => {
            const isHairline = item.token === 'border-hairline';
            return (
              <BuildReveal
                key={item.token}
                agent="Prism"
                log={`layered ${item.name}`}
                label={item.name}
                tone="blush"
                as="div"
                className="min-w-0 rounded-[18px]"
              >
                <div
                  className={cn(
                    'flex h-full flex-col justify-between rounded-[18px] bg-[var(--bg-surface)] p-5',
                    isHairline
                      ? 'border border-[var(--border-hairline)]'
                      : 'border border-[var(--border-hairline)]/60'
                  )}
                  style={isHairline ? undefined : { boxShadow: item.value }}
                >
                  <div>
                    <span className="font-mono text-[11px] font-medium text-[var(--accent-hover)]">
                      {item.token}
                    </span>
                    <h3 className="mt-1 font-display text-[24px] leading-tight text-[var(--ink-primary)]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {item.usage}
                    </p>
                  </div>
                  <code className="mt-4 block truncate font-mono text-[10.5px] text-[var(--ink-muted)]">
                    {item.value}
                  </code>
                </div>
              </BuildReveal>
            );
          })}
        </div>
      </section>

      {/* Full CSS Export Bar */}
      <section data-section="">
        <BuildReveal
          agent="Token"
          log="prepared tokens.css export"
          label="Export tokens.css"
          tone="blush"
          as="div"
          className="rounded-[20px]"
        >
          <div className="flex flex-col items-start justify-between gap-4 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-[28px] leading-tight text-[var(--ink-primary)]">
                Export stylesheet variables
              </h2>
              <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                Copies the full <code className="font-mono text-[12px]">:root</code> block covering palette, pastels, radii, and subtle elevation shadows.
              </p>
            </div>
            <CopyButton
              code={fullCssExport}
              label="Copy tokens.css"
              variant="primary"
              toastMessage="Copied full :root tokens.css"
            />
          </div>
        </BuildReveal>
      </section>
    </div>
  );
}

export default TokensPage;
