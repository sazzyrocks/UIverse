import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle, Info, WarningCircle, X } from '@phosphor-icons/react';
import { cn } from '../../lib/utils';

export type ToastVariant = 'default' | 'success' | 'error';

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const AUTO_DISMISS_MS = 2600;
const MAX_VISIBLE_TOASTS = 3;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<Map<number, number>>(new Map());
  const prefersReducedMotion = useReducedMotion();

  const dismissToast = useCallback((id: number) => {
    const timerId = timersRef.current.get(id);
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'default') => {
      const id = nextIdRef.current++;
      setToasts((prev) => {
        const next = [...prev, { id, message, variant }];
        if (next.length > MAX_VISIBLE_TOASTS) {
          const evicted = next.slice(0, next.length - MAX_VISIBLE_TOASTS);
          for (const item of evicted) {
            const existingTimer = timersRef.current.get(item.id);
            if (existingTimer !== undefined) {
              window.clearTimeout(existingTimer);
              timersRef.current.delete(item.id);
            }
          }
          return next.slice(-MAX_VISIBLE_TOASTS);
        }
        return next;
      });

      const timerId = window.setTimeout(() => {
        dismissToast(id);
      }, AUTO_DISMISS_MS);
      timersRef.current.set(id, timerId);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timerId of timers.values()) {
        window.clearTimeout(timerId);
      }
      timers.clear();
    };
  }, []);

  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed left-4 right-4 flex flex-col items-center gap-2 sm:left-1/2 sm:right-auto sm:w-auto sm:-translate-x-1/2"
        style={{
          bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
          zIndex: 'var(--z-toast)',
        }}
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.98 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.12 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                'pointer-events-auto flex w-full max-w-sm items-center gap-2.5 rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] sm:w-auto sm:min-w-[220px]',
                toast.variant === 'error'
                  ? 'border-[var(--status-error-ink)]/35'
                  : 'border-[var(--border-hairline)]'
              )}
              style={{
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <span className="shrink-0" aria-hidden="true">
                {toast.variant === 'success' ? (
                  <CheckCircle
                    size={16}
                    weight="fill"
                    className="text-[var(--accent)]"
                  />
                ) : toast.variant === 'error' ? (
                  <WarningCircle
                    size={16}
                    weight="fill"
                    style={{ color: 'var(--status-error-ink)' }}
                  />
                ) : (
                  <Info
                    size={16}
                    weight="fill"
                    className="text-[var(--ink-muted)]"
                  />
                )}
              </span>
              <span className="min-w-0 flex-1 font-sans text-[13px] font-medium leading-snug">
                {toast.message}
              </span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="ml-1 inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] transition-[opacity,transform] duration-150 hover:text-[var(--ink-primary)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              >
                <X size={14} weight="regular" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export default ToastProvider;
