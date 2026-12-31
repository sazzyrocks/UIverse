import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowCounterClockwise, Play } from '@phosphor-icons/react';
import { MOTION_PRESETS, type MotionPreset } from '../data/uiverseData';
import { cn } from '../lib/utils';
import type { AgentName } from '../components/build/buildSequence';
import { BuildReveal } from '../components/build/BuildReveal';
import { PageBanner } from '../components/layout/PageBanner';
import { CopyButton } from '../components/layout/CopyButton';

const MOTION_AGENTS: AgentName[] = ['Motion', 'Pulse', 'Type', 'Prism'];

function SpringPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [toggled, setToggled] = useState(false);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="relative flex h-14 items-center overflow-hidden rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3">
        <div className="w-full">
          <motion.div
            animate={{ x: toggled ? 196 : 0 }}
            transition={
              prefersReduced
                ? { duration: 0.14 }
                : { type: 'spring', stiffness: 420, damping: 32, mass: 0.9 }
            }
            className="h-8 w-20 rounded-[8px] border border-[var(--accent-hover)] bg-[var(--accent)]"
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setToggled((prev) => !prev)}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Play size={12} weight="fill" aria-hidden="true" />
          <span>{toggled ? 'Spring back' : 'Play spring'}</span>
        </button>
        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          x: {toggled ? '196px' : '0px'}
        </span>
      </div>
    </div>
  );
}

function EasingPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [runKey, setRunKey] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const replay = () => {
    setAtEnd(false);
    setRunKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setAtEnd(true));
    });
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="space-y-2.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
        <div className="flex items-center gap-2.5">
          <span className="w-12 shrink-0 font-mono text-[10px] text-[var(--ink-muted)]">
            paper
          </span>
          <div className="flex-1 overflow-hidden">
            <motion.div
              key={`paper-${runKey}`}
              initial={{ x: 0 }}
              animate={{ x: atEnd ? 168 : 0 }}
              transition={
                prefersReduced
                  ? { duration: 0.14 }
                  : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
              }
              className="h-5 w-14 rounded-[6px] bg-[var(--accent)]"
            />
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-12 shrink-0 font-mono text-[10px] text-[var(--ink-muted)]">
            linear
          </span>
          <div className="flex-1 overflow-hidden">
            <motion.div
              key={`linear-${runKey}`}
              initial={{ x: 0 }}
              animate={{ x: atEnd ? 168 : 0 }}
              transition={
                prefersReduced
                  ? { duration: 0.14 }
                  : { duration: 0.42, ease: 'linear' }
              }
              className="h-5 w-14 rounded-[6px] bg-[var(--border-strong)]"
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={replay}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
          <span>Replay race</span>
        </button>
        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          420ms compare
        </span>
      </div>
    </div>
  );
}

function StaggerPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [runKey, setRunKey] = useState(0);
  const rows = ['Header bar', 'Hero stage', 'Metric strip', 'Directory'];

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        {rows.map((label, idx) => (
          <motion.div
            key={`${label}-${runKey}`}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0.12 : 0.28,
              delay: prefersReduced ? 0 : idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2"
          >
            <span className="truncate text-[12px] font-medium text-[var(--ink-primary)]">
              {label}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
              {idx * 45}ms
            </span>
          </motion.div>
        ))}
      </div>
      <div>
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
          <span>Replay stagger</span>
        </button>
      </div>
    </div>
  );
}

function PressPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [taps, setTaps] = useState(0);

  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 py-2">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { y: -1.5 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
          onClick={() => setTaps((n) => n + 1)}
          className="min-h-[42px] cursor-pointer rounded-[10px] bg-[var(--accent)] px-5 text-[13px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Press &amp; hold me
        </motion.button>
        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { y: -1.5 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
          onClick={() => setTaps((n) => n + 1)}
          className="min-h-[42px] cursor-pointer rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-[13px] font-medium text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Secondary target
        </motion.button>
      </div>
      <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
        Tap count: {taps}
      </span>
    </div>
  );
}

function MorphPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const id = useId();
  const options = ['Canvas', 'Surface', 'Hairline'] as const;
  const [active, setActive] = useState<(typeof options)[number]>('Canvas');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 py-2">
      <div
        role="tablist"
        aria-label="Morph indicator demo"
        className="inline-flex rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
      >
        {options.map((option) => {
          const isSelected = option === active;
          return (
            <button
              key={option}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActive(option)}
              className={cn(
                'relative min-h-[36px] cursor-pointer rounded-[8px] px-4 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                isSelected ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${id}-morph-pill`}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 480, damping: 36 }
                  }
                  className="absolute inset-0 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  style={{ boxShadow: 'var(--shadow-xs)' }}
                />
              )}
              <span className="relative z-10">{option}</span>
            </button>
          );
        })}
      </div>
      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
        Selected: {active}
      </span>
    </div>
  );
}

function ReducedMotionPlayground({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [simulateReduced, setSimulateReduced] = useState(Boolean(prefersReduced));
  const [runKey, setRunKey] = useState(0);
  const effectiveReduced = Boolean(prefersReduced) || simulateReduced;

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex h-16 items-center justify-center rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4">
        <motion.div
          key={`${runKey}-${effectiveReduced}`}
          initial={{ opacity: 0, y: effectiveReduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: effectiveReduced ? 0.18 : 0.36 }}
          className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--pastel-cream)] px-4 py-2 text-[13px] font-medium text-[var(--ink-primary)]"
        >
          {effectiveReduced ? 'Opacity only (0px shift)' : 'Opacity + 12px glide'}
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
            <span>Replay</span>
          </button>
          <button
            type="button"
            aria-pressed={simulateReduced}
            onClick={() => {
              setSimulateReduced((v) => !v);
              setRunKey((k) => k + 1);
            }}
            className={cn(
              'min-h-[34px] cursor-pointer rounded-[8px] border px-3 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
              simulateReduced
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            )}
          >
            {simulateReduced ? 'Reduced: On' : 'Reduced: Off'}
          </button>
        </div>
      </div>
    </div>
  );
}

function renderPlayground(preset: MotionPreset, prefersReduced: boolean | null) {
  switch (preset.kind) {
    case 'spring':
      return <SpringPlayground prefersReduced={prefersReduced} />;
    case 'easing':
      return <EasingPlayground prefersReduced={prefersReduced} />;
    case 'stagger':
      return <StaggerPlayground prefersReduced={prefersReduced} />;
    case 'press':
      return <PressPlayground prefersReduced={prefersReduced} />;
    case 'morph':
      return <MorphPlayground prefersReduced={prefersReduced} />;
    case 'layout':
      return <ReducedMotionPlayground prefersReduced={prefersReduced} />;
  }
}

export function MotionPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="studio-container space-y-8 py-8 sm:py-10">
      <PageBanner
        title="Motion"
        subtitle="Compositor-only motion recipes tuned for warm editorial interfaces. Every preset animates transform and opacity exclusively and drops spatial drift under reduced motion."
        pastelVar="var(--pastel-cream)"
        countLabel={`${MOTION_PRESETS.length} playable presets`}
      />

      <section data-section="" className="space-y-6">
        <BuildReveal
          agent="Pulse"
          log="checked motion preferences"
          label="Motion preferences"
          tone="cream"
          as="div"
          className="rounded-[14px]"
        >
          <aside
            role="status"
            className={cn(
              'flex flex-wrap items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-[13px]',
              prefersReducedMotion
                ? 'border-[#E8D4A2] bg-[var(--pastel-cream)] text-[var(--status-warn-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
            )}
          >
            <span>
              {prefersReducedMotion
                ? 'Reduced motion is active in your system settings. Playgrounds below switch to calm opacity transitions with zero spatial shift.'
                : 'System motion preference is standard. All six playgrounds animate compositor properties (transform and opacity) only.'}
            </span>
            <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums">
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[var(--ink-primary)]">
                transform + opacity
              </span>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[var(--ink-muted)]">
                <span data-tally={MOTION_PRESETS.length}>{MOTION_PRESETS.length}</span> presets
              </span>
            </div>
          </aside>
        </BuildReveal>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {MOTION_PRESETS.map((preset, idx) => (
            <BuildReveal
              key={preset.id}
              as="article"
              agent={MOTION_AGENTS[idx % MOTION_AGENTS.length]}
              log={`tuned ${preset.name}`}
              label={preset.name}
              tone="cream"
              className="min-w-0 rounded-[20px]"
            >
              <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      {preset.kind}
                    </span>
                    <h2 className="mt-0.5 font-display text-[26px] leading-[1.12] tracking-[-0.01em] text-[var(--ink-primary)]">
                      {preset.name}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--pastel-cream)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-primary)] tabular-nums">
                    {preset.durationLabel}
                  </span>
                </div>

                <div className="specimen-grid flex min-h-[172px] items-center justify-center border-b border-[var(--border-hairline)] p-5">
                  {renderPlayground(preset, prefersReducedMotion)}
                </div>

                <div className="flex flex-1 flex-col gap-4 px-5 py-4">
                  <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {preset.summary}
                  </p>

                  <div className="mt-auto space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                      <code className="font-mono text-[12px] text-[var(--accent-hover)] tabular-nums">
                        {preset.curveLabel}
                      </code>
                      <CopyButton
                        code={preset.code}
                        label="Copy motion"
                        variant="subtle"
                        toastMessage={`Copied ${preset.name}`}
                      />
                    </div>

                    <pre className="code-scroll overflow-x-auto rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 font-mono text-[11.5px] leading-[1.55] text-[var(--ink-primary)]">
                      <code>{preset.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </BuildReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MotionPage;
