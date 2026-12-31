import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';
import {
  AGENTS,
  AGENT_BY_NAME,
  formatBuildTimestamp,
  type AgentDefinition,
  type AgentName,
  type SectionMeta,
} from './buildSequence';
import './buildEngine.css';

export type BuildSectionState = 'hidden' | 'wireframe' | 'mosaic' | 'skeleton' | 'settled';

export interface BuildLogEntry {
  id: string;
  agentName: AgentName;
  timestamp: string;
  logText: string;
  targetSectionId: string;
}

export interface BuildActionsValue {
  skipToEnd: () => void;
  replayBuild: () => void;
  registerSection: (id: string, meta?: SectionMeta) => void;
  unregisterSection: (id: string) => void;
}

export interface BuildRefsValue {
  pageRef: React.RefObject<HTMLDivElement | null>;
  layerRef: React.RefObject<HTMLDivElement | null>;
  isPlaying: boolean;
}

export interface BuildContextValue {
  isBuilding: boolean;
  isComplete: boolean;
  currentStep: number;
  totalSteps: number;
  logs: BuildLogEntry[];
  activeSectionId: string | null;
  sectionStates: Record<string, BuildSectionState>;
  skipToEnd: () => void;
  replayBuild: () => void;
  registerSection: (id: string, meta?: SectionMeta) => void;
  unregisterSection: (id: string) => void;
}

const BuildActionsContext = createContext<BuildActionsValue | null>(null);
const BuildRefsContext = createContext<BuildRefsValue | null>(null);
const BuildContext = createContext<BuildContextValue | null>(null);

const CURSOR_SVG_MARKUP =
  '<svg viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="M2.2 1.8L17.4 10.6L10.3 12.1L7.2 19.2L2.2 1.8Z" fill="VAR_COLOR" />' +
  '</svg>';

const SCROLL_CANCEL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

interface CursorState {
  agent: AgentDefinition;
  el: HTMLDivElement;
  x: number;
  y: number;
  busy: boolean;
  orbitAngle: number;
  orbitRadius: number;
  orbitSpeed: number;
  tween: {
    sx: number;
    sy: number;
    tx: number;
    ty: number;
    bow: number;
    start: number;
    duration: number;
    onUpdate?: (eased: number, cx: number, cy: number) => void;
    resolve: () => void;
  } | null;
}

interface TallyRestoreEntry {
  el: HTMLElement;
  finalText: string;
}

interface TypeRestoreEntry {
  el: HTMLElement;
  originalColor: string;
  overlay: HTMLSpanElement | null;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function hasVisibleMainBlocks(page: HTMLElement): boolean {
  const mainEl = page.querySelector('main');
  const scope = mainEl ?? page;
  const candidates = scope.querySelectorAll<HTMLElement>('[data-block]');
  for (let i = 0; i < candidates.length; i += 1) {
    const rect = candidates[i].getBoundingClientRect();
    if (rect.width > 4 && rect.height > 4) {
      return true;
    }
  }
  return false;
}

function waitForMainBlocks(
  page: HTMLElement,
  signal: AbortSignal,
  timeoutMs = 650,
): Promise<boolean> {
  if (signal.aborted) return Promise.resolve(false);
  if (hasVisibleMainBlocks(page)) return Promise.resolve(true);

  return new Promise((resolve) => {
    let settled = false;
    let observer: MutationObserver | null = null;
    let timerId = 0;
    let rafId = 0;

    const done = (found: boolean) => {
      if (settled) return;
      settled = true;
      if (observer) observer.disconnect();
      if (timerId) window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
      signal.removeEventListener('abort', onAbort);
      resolve(found);
    };

    const check = () => {
      if (signal.aborted) {
        done(false);
        return;
      }
      if (hasVisibleMainBlocks(page)) {
        done(true);
      }
    };

    const onAbort = () => done(false);
    signal.addEventListener('abort', onAbort, { once: true });

    const observeTarget = page.querySelector('main') ?? page;
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(check);
      });
      observer.observe(observeTarget, { childList: true, subtree: true });
    }

    timerId = window.setTimeout(() => {
      done(hasVisibleMainBlocks(page));
    }, timeoutMs);
  });
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function getDomDepth(el: HTMLElement, stopAt: HTMLElement): number {
  let depth = 0;
  let curr: HTMLElement | null = el.parentElement;
  while (curr && curr !== stopAt) {
    if (curr.hasAttribute('data-block')) depth += 1;
    curr = curr.parentElement;
  }
  return depth;
}

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  if (signal.aborted || ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    const id = window.setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      window.clearTimeout(id);
      resolve();
    };
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

function formatTallyValue(val: number, decimals: number): string {
  if (decimals > 0) {
    return val.toFixed(decimals);
  }
  return Math.round(val).toLocaleString('en-US');
}

function spawnPixelDissolve(
  block: HTMLElement,
  paintColor: string,
  width: number,
  height: number,
  isAborted: () => boolean,
): void {
  const cols = 10;
  const rows = Math.max(3, Math.min(8, Math.round((height / Math.max(width, 1)) * cols * 1.15)));
  const grid = document.createElement('div');
  grid.className = 'build-pixels';
  grid.setAttribute('aria-hidden', 'true');
  grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  grid.style.setProperty('--c', paintColor);

  const frag = document.createDocumentFragment();
  for (let r = 0; r < rows; r += 1) {
    const rowFromBottom = rows - 1 - r;
    for (let c = 0; c < cols; c += 1) {
      const cell = document.createElement('span');
      const jitter = ((r * 13 + c * 7) % 11) * 14;
      const delay = rowFromBottom * 34 + jitter;
      cell.style.animationDelay = `${delay}ms`;
      frag.appendChild(cell);
    }
  }
  grid.appendChild(frag);
  block.appendChild(grid);

  const cleanupMs = rows * 34 + 11 * 14 + 760;
  window.setTimeout(() => {
    if (grid.parentNode) {
      grid.parentNode.removeChild(grid);
    }
    if (!isAborted() && block.hasAttribute('data-flash')) {
      block.removeAttribute('data-flash');
    }
  }, cleanupMs);
}

function createMarqueeElement(x: number, y: number): {
  el: HTMLDivElement;
  label: HTMLElement;
} {
  const el = document.createElement('div');
  el.className = 'build-mark';
  el.style.left = `${x.toFixed(1)}px`;
  el.style.top = `${y.toFixed(1)}px`;
  el.style.width = '2px';
  el.style.height = '2px';

  for (const pos of ['tl', 'tr', 'bl', 'br']) {
    const handle = document.createElement('span');
    handle.className = 'build-mark-handle';
    handle.setAttribute('data-pos', pos);
    handle.style.opacity = '0';
    el.appendChild(handle);
  }

  const label = document.createElement('b');
  label.textContent = '0 x 0';
  el.appendChild(label);

  return { el, label };
}

function setMarqueeHandlesVisible(markEl: HTMLDivElement, visible: boolean): void {
  const handles = markEl.querySelectorAll<HTMLElement>('.build-mark-handle');
  handles.forEach((h) => {
    h.style.opacity = visible ? '1' : '0';
  });
}

function pickCursor(
  cursors: CursorState[],
  preferredName: string | undefined,
  fallbackIndex: number,
): CursorState {
  if (preferredName && preferredName in AGENT_BY_NAME) {
    const match = cursors.find((c) => c.agent.name === preferredName && !c.busy);
    if (match) return match;
  }
  const idle = cursors.find((c) => !c.busy);
  if (idle) return idle;
  return cursors[fallbackIndex % cursors.length];
}

function animateTallyElement(
  el: HTMLElement,
  signal: AbortSignal,
  registerRestore: (entry: TallyRestoreEntry) => void,
): void {
  const rawTarget = el.getAttribute('data-tally');
  if (rawTarget === null) return;

  const finalText = el.textContent ?? rawTarget;
  const parsedMatch = rawTarget.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!parsedMatch) return;

  const prefix = parsedMatch[1] ?? '';
  const numStr = parsedMatch[2];
  const suffix = parsedMatch[3] ?? '';
  const targetNum = Number(numStr);
  if (!Number.isFinite(targetNum)) return;

  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  registerRestore({ el, finalText });

  const duration = 560;
  const start = performance.now();
  let rafId = 0;

  const step = (now: number) => {
    if (signal.aborted) {
      el.textContent = finalText;
      return;
    }
    const t = Math.min(1, (now - start) / duration);
    const eased = easeOutCubic(t);
    const value = targetNum * eased;
    el.textContent = `${prefix}${formatTallyValue(value, decimals)}${suffix}`;
    if (t < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      el.textContent = finalText;
    }
  };

  signal.addEventListener(
    'abort',
    () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.textContent = finalText;
    },
    { once: true },
  );

  el.textContent = `${prefix}${formatTallyValue(0, decimals)}${suffix}`;
  rafId = window.requestAnimationFrame(step);
}

function animateTypeElement(
  el: HTMLElement,
  signal: AbortSignal,
  registerRestore: (entry: TypeRestoreEntry) => void,
): void {
  const fullText = el.textContent ?? '';
  if (!fullText.trim()) return;

  const computed = window.getComputedStyle(el);
  const originalColor = el.style.color;
  const overlay = document.createElement('span');
  overlay.className = 'build-typing-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.setProperty('--build-type-color', computed.color || '#141923');

  const textNode = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'build-caret';
  overlay.appendChild(textNode);
  overlay.appendChild(caret);

  el.classList.add('build-typing');
  el.appendChild(overlay);

  const entry: TypeRestoreEntry = { el, originalColor, overlay };
  registerRestore(entry);

  const duration = Math.min(620, Math.max(260, fullText.length * 20));
  const start = performance.now();
  let rafId = 0;

  const cleanup = () => {
    el.classList.remove('build-typing');
    el.style.color = originalColor;
    if (overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
  };

  const step = (now: number) => {
    if (signal.aborted) {
      cleanup();
      return;
    }
    const t = Math.min(1, (now - start) / duration);
    const charCount = Math.round(t * fullText.length);
    textNode.data = fullText.slice(0, charCount);
    if (t < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      window.setTimeout(() => {
        cleanup();
      }, 120);
    }
  };

  signal.addEventListener(
    'abort',
    () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      cleanup();
    },
    { once: true },
  );

  rafId = window.requestAnimationFrame(step);
}

export interface BuildProviderProps {
  children: React.ReactNode;
}

export function BuildProvider({ children }: BuildProviderProps) {
  const { pathname } = useLocation();

  const pageRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [totalSteps, setTotalSteps] = useState<number>(0);
  const [logs, setLogs] = useState<BuildLogEntry[]>([]);

  const runIdRef = useRef<number>(0);
  const abortRef = useRef<AbortController | null>(null);
  const cursorRafRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const scrollCancelledRef = useRef<boolean>(false);
  const registeredSectionsRef = useRef<Set<string>>(new Set());
  const tallyRestoresRef = useRef<TallyRestoreEntry[]>([]);
  const typeRestoresRef = useRef<TypeRestoreEntry[]>([]);
  const prevPathnameRef = useRef<string | null>(null);

  const cancelFollowScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  const teardownVisuals = useCallback(() => {
    if (cursorRafRef.current !== null) {
      window.cancelAnimationFrame(cursorRafRef.current);
      cursorRafRef.current = null;
    }
    cancelFollowScroll();

    // Restore any active tally counters cleanly
    for (const entry of tallyRestoresRef.current) {
      entry.el.textContent = entry.finalText;
    }
    tallyRestoresRef.current = [];

    // Restore any active typewriter headings cleanly
    for (const entry of typeRestoresRef.current) {
      entry.el.classList.remove('build-typing');
      entry.el.style.color = entry.originalColor;
      if (entry.overlay && entry.overlay.parentNode) {
        entry.overlay.parentNode.removeChild(entry.overlay);
      }
    }
    typeRestoresRef.current = [];

    // Clear imperative layer (cursors, marquees)
    const layer = layerRef.current;
    if (layer) {
      layer.textContent = '';
    }

    // Settle all blocks and remove transient pixel grids
    const page = pageRef.current;
    if (page) {
      page.removeAttribute('data-build-playing');
      const blocks = page.querySelectorAll<HTMLElement>('[data-block]');
      blocks.forEach((block) => {
        block.setAttribute('data-state', 'done');
        block.removeAttribute('data-flash');
      });
      const pixels = page.querySelectorAll<HTMLElement>('.build-pixels');
      pixels.forEach((p) => {
        if (p.parentNode) p.parentNode.removeChild(p);
      });
    }
  }, [cancelFollowScroll]);

  const finishBuildCleanly = useCallback(
    (runId: number) => {
      if (runIdRef.current !== runId) return;
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      teardownVisuals();
      setIsPlaying(false);
      setIsComplete(true);
    },
    [teardownVisuals],
  );

  const followScrollTo = useCallback(
    (targetY: number, durationMs: number, signal: AbortSignal) => {
      if (
        signal.aborted ||
        scrollCancelledRef.current ||
        prefersReducedMotion() ||
        typeof window === 'undefined'
      ) {
        return;
      }
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const clampedTarget = Math.min(Math.max(0, targetY), maxScroll);
      const startY = window.scrollY;
      const delta = clampedTarget - startY;
      if (Math.abs(delta) < 32) return;

      cancelFollowScroll();
      const startTime = performance.now();

      const step = (now: number) => {
        if (signal.aborted || scrollCancelledRef.current) {
          scrollRafRef.current = null;
          return;
        }
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = easeOutCubic(t);
        window.scrollTo({ top: startY + delta * eased, behavior: 'instant' });
        if (t < 1) {
          scrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollRafRef.current = null;
        }
      };

      scrollRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFollowScroll],
  );

  const runBuild = useCallback(
    async () => {
      runIdRef.current += 1;
      const runId = runIdRef.current;

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;
      const { signal } = controller;

      teardownVisuals();
      scrollCancelledRef.current = false;

      if (prefersReducedMotion()) {
        setIsPlaying(false);
        setIsComplete(true);
        return;
      }

      const page = pageRef.current;
      const layer = layerRef.current;
      if (!page || !layer) {
        setIsPlaying(false);
        setIsComplete(true);
        return;
      }

      // Wait until <main> has mounted at least one visible [data-block] so lazy
      // <Suspense> routes never start early with only the <footer> in the DOM.
      const mainReady = await waitForMainBlocks(page, signal, 650);
      if (signal.aborted || runIdRef.current !== runId || !mainReady) {
        finishBuildCleanly(runId);
        return;
      }

      // One frame settle so fonts/layout boxes for the newly mounted lazy route stabilize
      await sleep(16, signal);
      if (signal.aborted || runIdRef.current !== runId) return;

      const rawBlocks = Array.from(
        page.querySelectorAll<HTMLElement>('[data-block]'),
      ).filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 4 && rect.height > 4;
      });

      if (rawBlocks.length === 0) {
        finishBuildCleanly(runId);
        return;
      }

      // Listen for user scroll intent to immediately yield scroll control
      const onUserScroll = () => {
        scrollCancelledRef.current = true;
        cancelFollowScroll();
      };
      const onUserKey = (e: KeyboardEvent) => {
        if (SCROLL_CANCEL_KEYS.has(e.key)) {
          scrollCancelledRef.current = true;
          cancelFollowScroll();
        }
      };
      window.addEventListener('wheel', onUserScroll, { passive: true, signal });
      window.addEventListener('touchmove', onUserScroll, { passive: true, signal });
      window.addEventListener('keydown', onUserKey, { signal });

      // Measure blocks in document space and sort by (top, domDepth, left)
      const pageRect = page.getBoundingClientRect();
      const measured = rawBlocks
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            el,
            x: r.left - pageRect.left,
            y: r.top - pageRect.top,
            w: Math.max(24, r.width),
            h: Math.max(18, r.height),
            depth: getDomDepth(el, page),
          };
        })
        .sort((a, b) => {
          if (Math.abs(a.y - b.y) > 28) return a.y - b.y;
          if (a.depth !== b.depth) return a.depth - b.depth;
          return a.x - b.x;
        });

      // Mark all blocks waiting BEFORE activating data-build-playing (CLS = 0)
      for (const item of measured) {
        item.el.setAttribute('data-state', 'wait');
      }
      page.setAttribute('data-build-playing', '');

      // Batch consecutive blocks sharing the same vertical row (up to 7 concurrent)
      const rowTolerance = Math.min(220, window.innerHeight * 0.25);
      const batches: typeof measured[] = [];
      let idx = 0;
      while (idx < measured.length) {
        const startItem = measured[idx];
        const batch: typeof measured = [startItem];
        idx += 1;
        while (idx < measured.length && batch.length < 7) {
          const candidate = measured[idx];
          const isDescendantOfBatch = batch.some((parent) =>
            parent.el.contains(candidate.el),
          );
          if (isDescendantOfBatch) break;
          if (candidate.y <= startItem.y + rowTolerance) {
            batch.push(candidate);
            idx += 1;
          } else {
            break;
          }
        }
        batches.push(batch);
      }

      // Initialize HUD state once
      const total = measured.length;
      const runStartMs = performance.now();
      let completedCount = 0;
      setTotalSteps(total);
      setCurrentStep(0);
      setLogs([]);
      setIsComplete(false);
      setIsPlaying(true);

      // Create all 12 imperative cursor elements inside the document-space layer
      const startCenterX = Math.max(180, pageRect.width * 0.5);
      const startCenterY = Math.max(120, Math.min(340, measured[0].y + 120));
      const focus = { x: startCenterX, y: startCenterY };

      const cursors: CursorState[] = AGENTS.map((agent, i) => {
        const el = document.createElement('div');
        el.className = 'build-cursor';
        el.style.setProperty('--c', agent.color);
        el.style.setProperty('--on', agent.textColor);
        el.innerHTML =
          CURSOR_SVG_MARKUP.replace('VAR_COLOR', agent.color) +
          `<span class="build-cursor-pill">${agent.name}</span>`;

        const angle = (i / AGENTS.length) * Math.PI * 2;
        const radius = 90 + (i % 3) * 44;
        const initX = Math.max(24, Math.min(pageRect.width - 120, startCenterX + Math.cos(angle) * radius));
        const initY = Math.max(24, startCenterY + Math.sin(angle) * radius * 0.55);
        el.style.transform = `translate3d(${initX.toFixed(1)}px, ${initY.toFixed(1)}px, 0)`;
        layer.appendChild(el);

        return {
          agent,
          el,
          x: initX,
          y: initY,
          busy: false,
          orbitAngle: angle,
          orbitRadius: 70 + (i % 4) * 34,
          orbitSpeed: 0.7 + (i % 3) * 0.25,
          tween: null,
        };
      });

      // Single rAF loop driving curved bow tweens + idle swarming orbit
      let lastFrameTime = performance.now();
      const tickCursors = (now: number) => {
        if (signal.aborted || runIdRef.current !== runId) {
          cursorRafRef.current = null;
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
        lastFrameTime = now;

        for (let i = 0; i < cursors.length; i += 1) {
          const c = cursors[i];
          if (c.tween) {
            const tw = c.tween;
            const rawT = Math.min(1, (now - tw.start) / tw.duration);
            const eased = easeInOutQuad(rawT);
            const dx = tw.tx - tw.sx;
            const dy = tw.ty - tw.sy;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            const arc = Math.sin(Math.PI * eased) * tw.bow;
            c.x = tw.sx + dx * eased + nx * arc;
            c.y = tw.sy + dy * eased + ny * arc;
            if (tw.onUpdate) {
              tw.onUpdate(eased, c.x, c.y);
            }
            if (rawT >= 1) {
              const done = tw.resolve;
              c.tween = null;
              done();
            }
          } else {
            c.orbitAngle += c.orbitSpeed * dt;
            const targetX = focus.x + Math.cos(c.orbitAngle) * c.orbitRadius;
            const targetY = focus.y + Math.sin(c.orbitAngle) * (c.orbitRadius * 0.45);
            const alpha = 1 - Math.exp(-3.6 * dt);
            c.x += (targetX - c.x) * alpha;
            c.y += (targetY - c.y) * alpha;
          }
          c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`;
        }

        cursorRafRef.current = window.requestAnimationFrame(tickCursors);
      };
      cursorRafRef.current = window.requestAnimationFrame(tickCursors);

      const moveCursorTo = (
        c: CursorState,
        tx: number,
        ty: number,
        duration: number,
        bow: number,
        onUpdate?: (eased: number, cx: number, cy: number) => void,
      ): Promise<void> => {
        if (signal.aborted) return Promise.resolve();
        return new Promise((resolve) => {
          c.tween = {
            sx: c.x,
            sy: c.y,
            tx,
            ty,
            bow,
            start: performance.now(),
            duration: Math.max(80, duration),
            onUpdate,
            resolve,
          };
        });
      };

      // Unified timing profile across Home and all subpages
      const sweepMs = 270;
      const dragMs = 250;
      const roughHoldMs = 180;
      const interBatchMs = 90;

      // Execute batches sequentially; sibling blocks inside each batch execute concurrently!
      for (let bIdx = 0; bIdx < batches.length; bIdx += 1) {
        if (signal.aborted || runIdRef.current !== runId) return;
        const batch = batches[bIdx];

        // Compute batch centroid for idle swarm & scroll tracking
        let sumX = 0;
        let sumY = 0;
        let minTop = Infinity;
        for (const item of batch) {
          sumX += item.x + item.w * 0.5;
          sumY += item.y + item.h * 0.5;
          if (item.y < minTop) minTop = item.y;
        }
        focus.x = sumX / batch.length;
        focus.y = sumY / batch.length;

        if (bIdx > 0) {
          const desiredTop = minTop - Math.min(180, window.innerHeight * 0.22);
          const currentTop = window.scrollY;
          const viewportBottom = currentTop + window.innerHeight;
          if (minTop < currentTop + 60 || minTop > viewportBottom - 180) {
            followScrollTo(desiredTop, 420, signal);
          }
        }

        await Promise.all(
          batch.map(async (item, itemIdx) => {
            if (signal.aborted || runIdRef.current !== runId) return;
            const preferred = item.el.getAttribute('data-agent') ?? undefined;
            const cursor = pickCursor(cursors, preferred, completedCount + itemIdx);
            cursor.busy = true;

            // Re-measure right before drawing marquee for pixel accuracy
            const pr = page.getBoundingClientRect();
            const rr = item.el.getBoundingClientRect();
            const bx = rr.left - pr.left;
            const by = rr.top - pr.top;
            const bw = Math.max(24, rr.width);
            const bh = Math.max(18, rr.height);
            const bowSign = (itemIdx % 2 === 0 ? 1 : -1) * (18 + (itemIdx % 3) * 14);

            // 1. Curved sweep to block top-left
            await moveCursorTo(cursor, bx, by, sweepMs + (itemIdx % 3) * 35, bowSign);
            if (signal.aborted || runIdRef.current !== runId) return;

            // 2. Drag growing dashed selection marquee updating live W x H
            const mark = createMarqueeElement(bx, by);
            layer.appendChild(mark.el);

            await moveCursorTo(
              cursor,
              bx + bw,
              by + bh,
              dragMs + (itemIdx % 2) * 30,
              0,
              (eased) => {
                const curW = Math.max(4, Math.round(bw * eased));
                const curH = Math.max(4, Math.round(bh * eased));
                mark.el.style.width = `${curW}px`;
                mark.el.style.height = `${curH}px`;
                mark.label.textContent = `${curW} x ${curH}`;
              },
            );
            if (signal.aborted || runIdRef.current !== runId) {
              if (mark.el.parentNode) mark.el.parentNode.removeChild(mark.el);
              return;
            }

            // 3. Snap solid border + corner handles + rough hairline skeleton
            mark.el.style.width = `${Math.round(bw)}px`;
            mark.el.style.height = `${Math.round(bh)}px`;
            mark.label.textContent = `${Math.round(bw)} x ${Math.round(bh)}`;
            mark.el.setAttribute('data-set', '');
            setMarqueeHandlesVisible(mark.el, true);
            item.el.setAttribute('data-state', 'rough');

            await sleep(roughHoldMs, signal);
            if (signal.aborted || runIdRef.current !== runId) {
              if (mark.el.parentNode) mark.el.parentNode.removeChild(mark.el);
              return;
            }

            // 4. Reveal real block + one-shot pixel dissolve + tally + typewriter
            item.el.setAttribute('data-state', 'done');
            if (item.el.hasAttribute('data-flash-ready')) {
              item.el.setAttribute('data-flash', '');
            }

            const paintColor =
              item.el.getAttribute('data-paint') || cursor.agent.color;
            spawnPixelDissolve(item.el, paintColor, bw, bh, () => signal.aborted);

            // Count up any [data-tally] elements inside this block
            const tallyEls = item.el.querySelectorAll<HTMLElement>('[data-tally]');
            tallyEls.forEach((tEl) => {
              animateTallyElement(tEl, signal, (entry) => {
                tallyRestoresRef.current.push(entry);
              });
            });

            // Typewrite any [data-type] elements inside this block
            const typeEls = item.el.querySelectorAll<HTMLElement>('[data-type]');
            typeEls.forEach((tEl) => {
              animateTypeElement(tEl, signal, (entry) => {
                typeRestoresRef.current.push(entry);
              });
            });

            // Update HUD log once per completed block
            completedCount += 1;
            const customLog = item.el.getAttribute('data-log');
            const label = item.el.getAttribute('data-label');
            const logText =
              customLog ||
              (label ? `${cursor.agent.name} placed ${label.toLowerCase()}` : `${cursor.agent.name} ${cursor.agent.defaultLog}`);
            const entry: BuildLogEntry = {
              id: `${runId}-${completedCount}`,
              agentName: cursor.agent.name,
              timestamp: formatBuildTimestamp(performance.now() - runStartMs),
              logText,
              targetSectionId: item.el.id || `block-${completedCount}`,
            };

            setCurrentStep(completedCount);
            setLogs((prev) => [...prev.slice(-7), entry]);

            cursor.busy = false;
            window.setTimeout(() => {
              if (mark.el.parentNode) {
                mark.el.parentNode.removeChild(mark.el);
              }
            }, 130);
          }),
        );

        await sleep(interBatchMs, signal);
      }

      // Brief grace period for final pixel dissolve / typewriter finish
      await sleep(480, signal);
      finishBuildCleanly(runId);
    },
    [cancelFollowScroll, finishBuildCleanly, followScrollTo, teardownVisuals],
  );

  const skipToEnd = useCallback(() => {
    runIdRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    teardownVisuals();
    setIsPlaying(false);
    setIsComplete(true);
  }, [teardownVisuals]);

  const replayBuild = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    void runBuild();
  }, [runBuild]);

  const registerSection = useCallback((id: string, _meta?: SectionMeta) => {
    registeredSectionsRef.current.add(id);
  }, []);

  const unregisterSection = useCallback((id: string) => {
    registeredSectionsRef.current.delete(id);
  }, []);

  // Automatically trigger build on initial mount and route changes
  useEffect(() => {
    const isRouteChange = prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (isRouteChange && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (prefersReducedMotion()) {
      setIsPlaying(false);
      setIsComplete(true);
      return;
    }

    const kickId = window.setTimeout(() => {
      void runBuild();
    }, 16);

    return () => {
      window.clearTimeout(kickId);
      runIdRef.current += 1;
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      teardownVisuals();
    };
  }, [pathname, runBuild, teardownVisuals]);

  const actionsValue = useMemo<BuildActionsValue>(
    () => ({
      skipToEnd,
      replayBuild,
      registerSection,
      unregisterSection,
    }),
    [skipToEnd, replayBuild, registerSection, unregisterSection],
  );

  const refsValue = useMemo<BuildRefsValue>(
    () => ({
      pageRef,
      layerRef,
      isPlaying,
    }),
    [isPlaying],
  );

  const contextValue = useMemo<BuildContextValue>(
    () => ({
      isBuilding: isPlaying,
      isComplete,
      currentStep,
      totalSteps,
      logs,
      activeSectionId: null,
      sectionStates: {},
      skipToEnd,
      replayBuild,
      registerSection,
      unregisterSection,
    }),
    [
      isPlaying,
      isComplete,
      currentStep,
      totalSteps,
      logs,
      skipToEnd,
      replayBuild,
      registerSection,
      unregisterSection,
    ],
  );

  return (
    <BuildActionsContext.Provider value={actionsValue}>
      <BuildRefsContext.Provider value={refsValue}>
        <BuildContext.Provider value={contextValue}>{children}</BuildContext.Provider>
      </BuildRefsContext.Provider>
    </BuildActionsContext.Provider>
  );
}

/**
 * Stable build actions (skipToEnd, replayBuild, register/unregister) —
 * NEVER re-renders consumers like Footer during build ticks.
 */
export function useBuildActions(): BuildActionsValue {
  const ctx = useContext(BuildActionsContext);
  if (!ctx) {
    throw new Error('useBuildActions must be used within a BuildProvider');
  }
  return ctx;
}

/**
 * Document-space refs for App.tsx root wrapper (`pageRef`, `isPlaying`)
 * and AgentCursors (`layerRef`). Only re-renders when `isPlaying` flips.
 */
export function useBuildRefs(): BuildRefsValue {
  const ctx = useContext(BuildRefsContext);
  if (!ctx) {
    throw new Error('useBuildRefs must be used within a BuildProvider');
  }
  return ctx;
}

export function useBuild(): BuildContextValue {
  const ctx = useContext(BuildContext);
  if (!ctx) {
    throw new Error('useBuild must be used within a BuildProvider');
  }
  return ctx;
}
