import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { cn } from '../../lib/utils';
import { useToast } from './Toast';

export interface CopyButtonProps {
  code: string;
  label?: string;
  variant?: 'primary' | 'subtle' | 'icon';
  ariaLabel?: string;
  className?: string;
  toastMessage?: string;
}

async function writeTextWithFallback(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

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

export function CopyButton({
  code,
  label = 'Copy',
  variant = 'subtle',
  ariaLabel,
  className,
  toastMessage = 'Copied to clipboard',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const ok = await writeTextWithFallback(code);
    if (ok) {
      setCopied(true);
      showToast(toastMessage, 'success');
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 1800);
    } else {
      showToast('Unable to copy automatically', 'error');
    }
  }, [code, showToast, toastMessage]);

  const computedAriaLabel =
    ariaLabel ?? (copied ? 'Copied to clipboard' : label);

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={computedAriaLabel}
        title={computedAriaLabel}
        className={cn(
          'inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-[transform,opacity] duration-150 hover:text-[var(--ink-primary)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
          copied && 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]',
          className
        )}
      >
        {copied ? (
          <Check size={15} weight="bold" aria-hidden="true" />
        ) : (
          <Copy size={15} weight="regular" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={computedAriaLabel}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg font-sans text-[13px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
        variant === 'primary'
          ? 'min-h-[38px] bg-[var(--accent)] px-3.5 py-2 text-white hover:bg-[var(--accent-hover)]'
          : 'min-h-[34px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]',
        copied &&
          variant === 'subtle' &&
          'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]',
        className
      )}
    >
      {copied ? (
        <Check size={14} weight="bold" aria-hidden="true" />
      ) : (
        <Copy size={14} weight="regular" aria-hidden="true" />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

export default CopyButton;
