import type { ReactNode } from 'react';
import { BuildReveal, type BuildTone } from '../build/BuildReveal';

export interface PageBannerProps {
  title: string;
  subtitle: string;
  pastelVar: string;
  countLabel?: string;
  action?: ReactNode;
  className?: string;
}

const PASTEL_TO_TONE: Record<string, BuildTone> = {
  'var(--pastel-sky)': 'sky',
  'var(--pastel-ice)': 'ice',
  'var(--pastel-mint)': 'mint',
  'var(--pastel-cream)': 'cream',
  'var(--pastel-blush)': 'blush',
  'var(--pastel-lavender)': 'lavender',
  'var(--pastel-sage)': 'sage',
  'var(--pastel-sand)': 'sand',
};

export function PageBanner({
  title,
  subtitle,
  pastelVar,
  countLabel,
  action,
  className,
}: PageBannerProps) {
  const tone: BuildTone = PASTEL_TO_TONE[pastelVar] ?? 'neutral';

  return (
    <div data-section="" className={className}>
      <BuildReveal
        agent="Frame"
        log="framed the page banner"
        tone={tone}
        as="div"
        className="relative overflow-hidden rounded-[20px] border border-[var(--border-hairline)]"
      >
        <div
          className="relative overflow-hidden px-6 py-8 sm:px-9 sm:py-10"
          style={{ backgroundColor: pastelVar }}
        >
      {/* Subtle flat geometric architectural accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 200"
        fill="none"
        className="pointer-events-none absolute -bottom-6 -right-4 h-[190px] w-[300px] opacity-55 sm:h-[220px] sm:w-[340px]"
      >
        <rect
          x="130"
          y="42"
          width="176"
          height="138"
          rx="18"
          fill="var(--bg-surface)"
          fillOpacity="0.6"
        />
        <rect
          x="74"
          y="88"
          width="118"
          height="92"
          rx="14"
          fill="var(--bg-surface)"
          fillOpacity="0.48"
        />
        <circle cx="218" cy="110" r="34" fill="var(--bg-surface)" fillOpacity="0.52" />
        <line
          x1="130"
          y1="78"
          x2="306"
          y2="78"
          stroke="var(--ink-primary)"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="180"
          y1="42"
          x2="180"
          y2="180"
          stroke="var(--ink-primary)"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 max-w-2xl">
          {countLabel && (
            <p className="mb-3 inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-1 font-mono text-[12px] font-medium text-[var(--ink-secondary)] tabular-nums">
              {countLabel}
            </p>
          )}
          <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.03] tracking-[-0.02em] text-[var(--ink-primary)] text-balance">
            <span data-type="">{title}</span>
          </h1>
          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-[16px]">
            {subtitle}
          </p>
        </div>

        {action && <div className="relative z-10 shrink-0">{action}</div>}
      </div>
        </div>
      </BuildReveal>
    </div>
  );
}

export default PageBanner;
