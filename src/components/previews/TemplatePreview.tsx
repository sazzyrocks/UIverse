import type { TemplateItem } from '../../data/uiverseData';
import { cn } from '../../lib/utils';

export interface TemplatePreviewProps {
  previewType: TemplateItem['previewType'];
  pastelVar: string;
  className?: string;
}

export function TemplatePreview({
  previewType,
  pastelVar,
  className,
}: TemplatePreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex h-[220px] w-full flex-col overflow-hidden rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5',
        className
      )}
    >
      {previewType === 'editorial-studio' && (
        <div className="flex h-full flex-col gap-2">
          {/* Top nav strip */}
          <div className="flex h-5 items-center justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5">
            <div className="h-1.5 w-10 rounded-full bg-[var(--ink-primary)]/70" />
            <div className="flex gap-1.5">
              <div className="h-1 w-5 rounded-full bg-[var(--border-strong)]" />
              <div className="h-1 w-5 rounded-full bg-[var(--border-strong)]" />
              <div className="h-1 w-5 rounded-full bg-[var(--border-strong)]" />
            </div>
            <div className="h-2.5 w-8 rounded-full bg-[var(--accent)]/85" />
          </div>

          {/* Hero stage */}
          <div
            className="grid flex-1 grid-cols-12 gap-2.5 rounded-[10px] border border-[var(--border-hairline)] p-3"
            style={{ backgroundColor: pastelVar }}
          >
            <div className="col-span-7 flex flex-col justify-center gap-1.5">
              <div className="h-2.5 w-4/5 rounded-full bg-[var(--ink-primary)]/80" />
              <div className="h-2.5 w-3/5 rounded-full bg-[var(--ink-primary)]/60" />
              <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--ink-secondary)]/30" />
              <div className="mt-1.5 h-4 w-16 rounded-[5px] bg-[var(--accent)]" />
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
              <div className="h-1.5 w-2/3 rounded-full bg-[var(--ink-primary)]/50" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)]" />
                <div className="h-1.5 w-4/5 rounded-full bg-[var(--bg-subtle)]" />
              </div>
              <div className="h-4 rounded-[4px] bg-[var(--accent-soft)]" />
            </div>
          </div>

          {/* Overlapping 4-column stat strip */}
          <div className="-mt-4 mx-3 grid h-8 grid-cols-4 divide-x divide-[var(--border-hairline)] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="flex flex-col items-center justify-center gap-0.5">
                <div className="h-1.5 w-5 rounded-full bg-[var(--ink-primary)]/70" />
                <div className="h-1 w-7 rounded-full bg-[var(--border-strong)]" />
              </div>
            ))}
          </div>

          {/* Bento footer row */}
          <div className="grid h-10 grid-cols-3 gap-2">
            <div className="rounded-[7px] border border-[var(--border-hairline)] bg-[var(--pastel-ice)]" />
            <div className="rounded-[7px] border border-[var(--border-hairline)] bg-[var(--pastel-mint)]" />
            <div className="rounded-[7px] border border-[var(--border-hairline)] bg-[var(--pastel-cream)]" />
          </div>
        </div>
      )}

      {previewType === 'docs-handbook' && (
        <div className="flex h-full flex-col gap-2.5">
          <div
            className="flex h-10 items-center justify-between rounded-[8px] border border-[var(--border-hairline)] px-3"
            style={{ backgroundColor: pastelVar }}
          >
            <div className="space-y-1">
              <div className="h-2 w-24 rounded-full bg-[var(--ink-primary)]/75" />
              <div className="h-1 w-36 rounded-full bg-[var(--ink-secondary)]/35" />
            </div>
            <div className="h-3.5 w-12 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-2.5">
            <div className="col-span-3 flex flex-col gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
              <div className="h-2 w-full rounded bg-[var(--accent-soft)]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[var(--border-strong)]" />
              <div className="h-1.5 w-3/4 rounded-full bg-[var(--border-strong)]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[var(--border-strong)]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[var(--border-strong)]" />
            </div>
            <div className="col-span-6 flex flex-col gap-2 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div className="h-2.5 w-3/4 rounded-full bg-[var(--ink-primary)]/75" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
                <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
                <div className="h-1.5 w-5/6 rounded-full bg-[var(--border-hairline)]" />
              </div>
              <div className="mt-1 h-9 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]" />
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
                <div className="h-1.5 w-2/3 rounded-full bg-[var(--border-hairline)]" />
              </div>
            </div>
            <div className="col-span-3 flex flex-col gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-2">
              <div className="h-1 w-2/3 rounded-full bg-[var(--ink-muted)]/40" />
              <div className="h-1 w-full rounded-full bg-[var(--border-hairline)]" />
              <div className="h-1 w-5/6 rounded-full bg-[var(--border-hairline)]" />
              <div className="h-1 w-3/4 rounded-full bg-[var(--border-hairline)]" />
            </div>
          </div>
        </div>
      )}

      {previewType === 'changelog-feed' && (
        <div className="flex h-full flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-12 rounded-full bg-[var(--accent)]" />
            <div className="h-5 w-16 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
            <div className="h-5 w-14 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
          </div>
          <div className="flex flex-1 flex-col divide-y divide-[var(--border-hairline)] rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {[pastelVar, 'var(--pastel-ice)', 'var(--pastel-cream)'].map((tint, idx) => (
              <div key={idx} className="grid flex-1 grid-cols-12 items-center gap-2 px-3 py-2">
                <div className="col-span-3 space-y-1">
                  <div className="h-1.5 w-12 rounded-full bg-[var(--ink-muted)]/55" />
                  <div
                    className="h-3 w-9 rounded-full border border-[var(--border-hairline)]"
                    style={{ backgroundColor: tint }}
                  />
                </div>
                <div className="col-span-9 space-y-1.5">
                  <div className="h-2 w-2/3 rounded-full bg-[var(--ink-primary)]/70" />
                  <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
                  <div className="h-1.5 w-4/5 rounded-full bg-[var(--border-hairline)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewType === 'pricing-ledger' && (
        <div className="flex h-full flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-20 rounded-full bg-[var(--ink-primary)]/70" />
            <div className="flex h-5 w-20 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5">
              <div className="h-full w-1/2 rounded-full bg-[var(--bg-surface)]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((col) => (
              <div
                key={col}
                className={cn(
                  'flex h-[96px] flex-col justify-between rounded-[9px] border bg-[var(--bg-surface)] p-2.5',
                  col === 1 ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]'
                )}
              >
                <div className="space-y-1">
                  <div className="h-1.5 w-10 rounded-full bg-[var(--ink-muted)]/50" />
                  <div className="h-3 w-12 rounded-full bg-[var(--ink-primary)]/80" />
                </div>
                <div className="space-y-1">
                  <div className="h-1 w-full rounded-full bg-[var(--border-hairline)]" />
                  <div className="h-1 w-4/5 rounded-full bg-[var(--border-hairline)]" />
                </div>
                <div
                  className={cn(
                    'h-4 rounded-[5px]',
                    col === 1 ? 'bg-[var(--accent)]' : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                  )}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col divide-y divide-[var(--border-hairline)] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5">
            {[0, 1, 2].map((row) => (
              <div key={row} className="grid flex-1 grid-cols-4 items-center gap-2">
                <div className="h-1.5 w-4/5 rounded-full bg-[var(--ink-secondary)]/35" />
                <div className="mx-auto h-1.5 w-4 rounded-full bg-[var(--border-strong)]" />
                <div className="mx-auto h-1.5 w-4 rounded-full bg-[var(--accent)]/70" />
                <div className="mx-auto h-1.5 w-4 rounded-full bg-[var(--border-strong)]" />
              </div>
            ))}
          </div>
        </div>
      )}

      {previewType === 'directory-index' && (
        <div className="flex h-full flex-col gap-2">
          <div
            className="flex h-9 items-center justify-between rounded-[8px] border border-[var(--border-hairline)] px-3"
            style={{ backgroundColor: pastelVar }}
          >
            <div className="h-2 w-24 rounded-full bg-[var(--ink-primary)]/75" />
            <div className="h-3 w-12 rounded-full bg-[var(--bg-surface)]/90" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-5 flex-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
            <div className="h-5 w-10 rounded-full bg-[var(--accent-soft)]" />
            <div className="h-5 w-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
            <div className="h-5 w-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
          </div>
          <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2">
            {[0, 1, 2, 3].map((card) => (
              <div
                key={card}
                className="flex flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2"
              >
                <div className="h-7 rounded-[5px] bg-[var(--bg-canvas)]" />
                <div className="flex items-center justify-between gap-1">
                  <div className="h-1.5 w-1/2 rounded-full bg-[var(--ink-primary)]/60" />
                  <div className="h-2 w-6 rounded-full bg-[var(--bg-subtle)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewType === 'release-notes' && (
        <div className="flex h-full flex-col gap-2.5">
          <div
            className="flex h-8 items-center rounded-[8px] border border-[var(--border-hairline)] px-3"
            style={{ backgroundColor: pastelVar }}
          >
            <div className="h-2 w-24 rounded-full bg-[var(--ink-primary)]/75" />
          </div>
          <div className="grid h-[76px] grid-cols-12 overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div
              className="col-span-5 flex flex-col justify-between p-2.5"
              style={{ backgroundColor: pastelVar }}
            >
              <div className="h-2.5 w-12 rounded-full bg-[var(--bg-surface)]/85" />
              <div className="h-1.5 w-16 rounded-full bg-[var(--ink-primary)]/40" />
            </div>
            <div className="col-span-7 flex flex-col justify-center gap-1.5 p-3">
              <div className="h-2 w-4/5 rounded-full bg-[var(--ink-primary)]/75" />
              <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[var(--border-hairline)]" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {[0, 1].map((card) => (
              <div
                key={card}
                className="flex flex-col justify-between rounded-[9px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
              >
                <div className="h-2 w-10 rounded-full bg-[var(--bg-subtle)]" />
                <div className="space-y-1">
                  <div className="h-2 w-4/5 rounded-full bg-[var(--ink-primary)]/65" />
                  <div className="h-1.5 w-full rounded-full bg-[var(--border-hairline)]" />
                </div>
                <div className="h-1 w-1/3 rounded-full bg-[var(--border-strong)]" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TemplatePreview;
