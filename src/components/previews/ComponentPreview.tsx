import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  Copy,
  Info,
  MagnifyingGlass,
  SlidersHorizontal,
  Trash,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import type { UIComponentItem } from '../../data/uiverseData';
import { cn } from '../../lib/utils';
import { useToast } from '../layout/Toast';

export interface ComponentPreviewProps {
  previewKey: UIComponentItem['previewKey'];
}

function TactileButtonPreview() {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState<'primary' | 'secondary' | 'ghost' | null>(null);

  const handlePress = (variant: 'primary' | 'secondary' | 'ghost') => {
    setLastAction(variant);
    if (variant === 'primary') {
      setCount((c) => c + 1);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => handlePress('primary')}
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-transparent bg-[var(--accent)] px-4 text-[13px] font-medium text-white transition-[transform,background-color] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Check size={14} weight="bold" aria-hidden="true" />
          <span>Save draft</span>
        </button>
        <button
          type="button"
          onClick={() => handlePress('secondary')}
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Preview
        </button>
        <button
          type="button"
          onClick={() => handlePress('ghost')}
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-transparent bg-transparent px-3.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Cancel
        </button>
      </div>
      <p className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
        {lastAction
          ? `Last press: ${lastAction} | Saved ${count} ${count === 1 ? 'time' : 'times'}`
          : 'Click any button to test press scale'}
      </p>
    </div>
  );
}

function InlineInputPreview() {
  const inputId = useId();
  const [value, setValue] = useState('editorial-card');
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  const slugPattern = /^[a-z0-9-]+$/;
  let error: string | undefined;
  if (touched || trimmed.length > 0) {
    if (trimmed.length === 0) {
      error = 'Enter a short token slug to continue.';
    } else if (trimmed.length < 3) {
      error = 'Use at least 3 characters.';
    } else if (!slugPattern.test(trimmed)) {
      error = 'Use lowercase letters, numbers, and hyphens only.';
    }
  }
  const isValid = trimmed.length >= 3 && slugPattern.test(trimmed);

  return (
    <div className="w-full max-w-[320px]">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="flex items-center justify-between text-[13px] font-medium text-[var(--ink-primary)]"
        >
          <span>Component slug</span>
          {isValid && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--status-success-ink)]">
              <Check size={12} weight="bold" aria-hidden="true" />
              Valid
            </span>
          )}
        </label>
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (!touched) setTouched(true);
          }}
          onBlur={() => setTouched(true)}
          placeholder="e.g. status-pill"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-err` : `${inputId}-help`}
          className={cn(
            'min-h-[42px] w-full rounded-[10px] border bg-[var(--bg-surface)] px-3 font-mono text-[13px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
            error ? 'border-[var(--status-error-ink)]' : 'border-[var(--border-hairline)]'
          )}
        />
        {error ? (
          <p id={`${inputId}-err`} className="text-[12px] leading-snug text-[var(--status-error-ink)]">
            {error}
          </p>
        ) : (
          <p id={`${inputId}-help`} className="text-[12px] leading-snug text-[var(--ink-muted)]">
            Try typing spaces or uppercase letters to see inline feedback.
          </p>
        )}
      </div>
    </div>
  );
}

function SegmentedTabsPreview() {
  const layoutGroup = useId();
  const prefersReducedMotion = useReducedMotion();
  const options = ['Overview', 'Tokens', 'Usage'] as const;
  const [active, setActive] = useState<(typeof options)[number]>('Overview');

  const descriptions: Record<(typeof options)[number], string> = {
    Overview: 'Flat white surfaces divided by 1px stone hairlines.',
    Tokens: 'Uses --bg-subtle track and --border-hairline active pill.',
    Usage: 'Keep labels concise at one word for crisp thumb targets.',
  };

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center gap-3.5">
      <div
        role="tablist"
        aria-label="Preview sections"
        className="inline-flex w-full rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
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
                'relative flex min-h-[34px] flex-1 cursor-pointer items-center justify-center rounded-[8px] px-3 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                isSelected ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${layoutGroup}-pill`}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 460, damping: 36 }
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
      <p className="min-h-[36px] text-center text-[13px] leading-snug text-[var(--ink-secondary)]">
        {descriptions[active]}
      </p>
    </div>
  );
}

function StatusToastPreview() {
  const { showToast } = useToast();
  const [fires, setFires] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-3.5">
      <div
        role="presentation"
        className="inline-flex items-center gap-2.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-[13px] text-[var(--ink-primary)]"
        style={{ boxShadow: 'var(--shadow-sm)' }}
      >
        <CheckCircle size={16} weight="fill" className="text-[var(--accent)]" aria-hidden="true" />
        <span className="font-medium">Draft saved locally</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setFires((n) => n + 1);
            showToast('Draft saved locally', 'success');
          }}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Bell size={14} weight="regular" aria-hidden="true" />
          <span>Trigger live toast</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setFires((n) => n + 1);
            showToast('Could not reach endpoint', 'error');
          }}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-transparent bg-[var(--bg-subtle)] px-3 text-[12px] font-medium text-[var(--ink-secondary)] transition-[transform,color] duration-150 hover:text-[var(--ink-primary)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Error variant
        </button>
      </div>
      {fires > 0 && (
        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          Dispatched {fires} {fires === 1 ? 'notification' : 'notifications'}
        </span>
      )}
    </div>
  );
}

function SkeletonCardPreview() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex w-full max-w-[330px] flex-col gap-3">
      <div
        aria-busy={loading}
        className="h-[80px] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
      >
        {loading ? (
          <div className="flex h-full items-center gap-3">
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-[8px] bg-[var(--border-hairline)]" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-3 w-2/5 animate-pulse rounded bg-[var(--border-hairline)]" />
              <div className="h-2.5 w-4/5 animate-pulse rounded bg-[var(--bg-subtle)]" />
            </div>
          </div>
        ) : (
          <div className="flex h-full items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-hairline)] bg-[var(--pastel-ice)] font-display text-[18px] text-[var(--ink-primary)]">
              Ui
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-[var(--ink-primary)]">
                Warm paper specimen
              </p>
              <p className="truncate text-[12px] text-[var(--ink-muted)]">
                Fixed 80px frame prevents shift
              </p>
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setLoading((prev) => !prev)}
        className="mx-auto inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[12px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <span>{loading ? 'Show settled content' : 'Replay skeleton state'}</span>
      </button>
    </div>
  );
}

function DisclosureRowPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const rows = [
    {
      title: 'Why keep borders at 1px hairline?',
      body: 'Subtle stone rules separate dense controls without stacking heavy shadows across warm stone surfaces.',
    },
    {
      title: 'Does this support keyboard focus?',
      body: 'Each row is a native button with aria-expanded and a visible terracotta focus-visible outline.',
    },
  ];

  return (
    <div className="w-full max-w-[340px] divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {rows.map((row, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={row.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[13px] font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--bg-canvas)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>{row.title}</span>
              <CaretDown
                size={14}
                weight="bold"
                aria-hidden="true"
                className={cn(
                  'shrink-0 text-[var(--ink-muted)] transition-transform duration-200',
                  isOpen && 'rotate-180 text-[var(--accent)]'
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
                  transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                  className="px-3.5 pb-3 text-[12px] leading-relaxed text-[var(--ink-secondary)]"
                >
                  {row.body}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function ActionMenuPreview() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string>('None selected');
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  const selectItem = (label: string) => {
    setPicked(label);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative flex w-full flex-col items-center gap-3">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <SlidersHorizontal size={14} weight="regular" aria-hidden="true" />
        <span>Pattern actions</span>
        <CaretDown
          size={13}
          weight="bold"
          aria-hidden="true"
          className={cn('text-[var(--ink-muted)] transition-transform duration-150', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -2, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
            className="absolute top-[46px] z-20 w-48 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <button
              role="menuitem"
              type="button"
              onClick={() => selectItem('Copied JSX')}
              className="flex min-h-[36px] w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 text-left text-[13px] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <Copy size={14} aria-hidden="true" className="text-[var(--ink-muted)]" />
              <span>Copy JSX</span>
            </button>
            <button
              role="menuitem"
              type="button"
              onClick={() => selectItem('Duplicated item')}
              className="flex min-h-[36px] w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 text-left text-[13px] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <Check size={14} aria-hidden="true" className="text-[var(--ink-muted)]" />
              <span>Duplicate draft</span>
            </button>
            <div className="my-1 border-t border-[var(--border-hairline)]" />
            <button
              role="menuitem"
              type="button"
              onClick={() => selectItem('Removed entry')}
              className="flex min-h-[36px] w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 text-left text-[13px] text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)]/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <Trash size={14} aria-hidden="true" />
              <span>Remove</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
        Selected: {picked}
      </p>
    </div>
  );
}

function CalloutBannerPreview() {
  const [tone, setTone] = useState<'info' | 'warn' | 'success'>('info');

  const styles = {
    info: {
      box: 'bg-[var(--accent-soft)] border-[#ECCBB9] text-[var(--ink-primary)]',
      icon: <Info size={16} weight="fill" className="text-[var(--accent)]" aria-hidden="true" />,
      title: 'Tokens synced locally',
      desc: 'CSS custom properties match tokens.css.',
    },
    warn: {
      box: 'bg-[var(--status-warn-bg)] border-[#E8D4A2] text-[var(--status-warn-ink)]',
      icon: <WarningCircle size={16} weight="fill" className="text-[var(--status-warn-ink)]" aria-hidden="true" />,
      title: 'Check muted contrast',
      desc: 'Verify ink readability over warm stone tints.',
    },
    success: {
      box: 'bg-[var(--status-success-bg)] border-[#BDD5C4] text-[var(--status-success-ink)]',
      icon: <CheckCircle size={16} weight="fill" className="text-[var(--status-success-ink)]" aria-hidden="true" />,
      title: 'Build check passed',
      desc: 'Zero layout shift across all routes.',
    },
  };

  const current = styles[tone];

  return (
    <div className="flex w-full max-w-[340px] flex-col gap-3">
      <aside className={cn('flex items-start gap-2.5 rounded-[12px] border px-3.5 py-3 text-[13px]', current.box)}>
        <span className="mt-0.5 shrink-0">{current.icon}</span>
        <div className="min-w-0">
          <p className="font-medium leading-snug">{current.title}</p>
          <p className="mt-0.5 text-[12px] leading-snug opacity-85">{current.desc}</p>
        </div>
      </aside>
      <div className="flex items-center justify-center gap-1.5">
        {(['info', 'warn', 'success'] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTone(item)}
            className={cn(
              'min-h-[30px] cursor-pointer rounded-full border px-3 text-[12px] font-medium capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
              tone === item
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            )}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function StatusBadgesPreview() {
  const [selected, setSelected] = useState<string>('Stable');
  const pills = [
    { label: 'Stable', cls: 'bg-[var(--pastel-mint)] text-[var(--status-success-ink)] border-[#BDD5C4]' },
    { label: 'v2.4', cls: 'bg-[var(--accent-soft)] text-[var(--accent-hover)] border-[#ECCBB9] font-mono tabular-nums' },
    { label: 'In review', cls: 'bg-[var(--pastel-cream)] text-[var(--status-warn-ink)] border-[#E8D4A2]' },
    { label: 'Draft', cls: 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] border-[var(--border-hairline)]' },
  ];

  return (
    <div className="flex w-full flex-col items-center gap-3.5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {pills.map((pill) => {
          const isSelected = selected === pill.label;
          return (
            <button
              key={pill.label}
              type="button"
              onClick={() => setSelected(pill.label)}
              className={cn(
                'inline-flex min-h-[30px] cursor-pointer items-center rounded-full border px-3 text-[12px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                pill.cls,
                isSelected ? 'ring-2 ring-[var(--accent-ring)] ring-offset-1 ring-offset-[var(--bg-canvas)]' : 'opacity-85 hover:opacity-100'
              )}
            >
              {pill.label}
            </button>
          );
        })}
      </div>
      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
        Active stage: {selected}
      </p>
    </div>
  );
}

function PaginationBarPreview() {
  const total = 6;
  const [page, setPage] = useState(2);

  return (
    <div className="w-full max-w-[320px] space-y-3">
      <nav
        aria-label="Preview pagination"
        className="flex items-center justify-between gap-2 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2"
      >
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <CaretLeft size={13} weight="bold" aria-hidden="true" />
          <span>Prev</span>
        </button>
        <span className="font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
          Page {page} of {total}
        </span>
        <button
          type="button"
          disabled={page >= total}
          onClick={() => setPage((p) => Math.min(total, p + 1))}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[13px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span>Next</span>
          <CaretRight size={13} weight="bold" aria-hidden="true" />
        </button>
      </nav>
      <div className="flex items-center justify-center gap-1.5">
        {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Go to page ${n}`}
            onClick={() => setPage(n)}
            className={cn(
              'h-2 cursor-pointer rounded-full transition-[transform,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
              n === page ? 'w-5 bg-[var(--accent)]' : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--ink-muted)]'
            )}
          />
        ))}
      </div>
    </div>
  );
}

function EmptyStatePreview() {
  const [empty, setEmpty] = useState(true);

  if (!empty) {
    return (
      <div className="flex w-full max-w-[320px] flex-col gap-2">
        <div className="divide-y divide-[var(--border-hairline)] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="flex items-center justify-between px-3.5 py-2.5 text-[13px]">
            <span className="font-medium text-[var(--ink-primary)]">Tactile Button</span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">actions</span>
          </div>
          <div className="flex items-center justify-between px-3.5 py-2.5 text-[13px]">
            <span className="font-medium text-[var(--ink-primary)]">Segmented Tabs</span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">navigation</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEmpty(true)}
          className="mx-auto min-h-[30px] cursor-pointer rounded-[8px] px-2.5 text-[12px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Simulate zero results
        </button>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-[320px] flex-col items-center rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-5 text-center">
      <p className="font-display text-[22px] leading-tight text-[var(--ink-primary)]">
        No matching items
      </p>
      <p className="mt-1 text-[12px] text-[var(--ink-secondary)]">
        Clear your search or active category to restore the list.
      </p>
      <button
        type="button"
        onClick={() => setEmpty(false)}
        className="mt-3 min-h-[34px] cursor-pointer rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-[12px] font-medium text-[var(--ink-primary)] transition-[transform,background-color] duration-150 hover:bg-[var(--bg-subtle)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        Reset filters
      </button>
    </div>
  );
}

function CommandSearchPreview() {
  const [query, setQuery] = useState('');
  const items = ['Tactile Button', 'Disclosure Row', 'Tabular Pagination', 'Callout Strip'];
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? items.filter((item) => item.toLowerCase().includes(normalized))
    : items;

  return (
    <div className="w-full max-w-[320px] space-y-2.5">
      <div className="flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 focus-within:border-[var(--accent)]">
        <MagnifyingGlass size={15} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter sample list..."
          aria-label="Filter sample list"
          className="w-full bg-transparent text-[13px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <X size={13} aria-hidden="true" />
          </button>
        ) : (
          <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
            /
          </kbd>
        )}
      </div>
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          {filtered.length} of {items.length} shown
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[12px] text-[var(--ink-secondary)]"
            >
              {item}
            </span>
          ))
        ) : (
          <span className="text-[12px] text-[var(--ink-muted)]">No matches for "{query}"</span>
        )}
      </div>
    </div>
  );
}

export function ComponentPreview({ previewKey }: ComponentPreviewProps) {
  switch (previewKey) {
    case 'tactile-button':
      return <TactileButtonPreview />;
    case 'inline-input':
      return <InlineInputPreview />;
    case 'segmented-tabs':
      return <SegmentedTabsPreview />;
    case 'status-toast':
      return <StatusToastPreview />;
    case 'skeleton-card':
      return <SkeletonCardPreview />;
    case 'disclosure-row':
      return <DisclosureRowPreview />;
    case 'action-menu':
      return <ActionMenuPreview />;
    case 'callout-banner':
      return <CalloutBannerPreview />;
    case 'status-badges':
      return <StatusBadgesPreview />;
    case 'pagination-bar':
      return <PaginationBarPreview />;
    case 'empty-state':
      return <EmptyStatePreview />;
    case 'command-search':
      return <CommandSearchPreview />;
  }
}

export default ComponentPreview;
