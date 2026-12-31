import { useBuild } from './BuildProvider';
import { AGENT_BY_NAME } from './buildSequence';

const MAX_VISIBLE_LOGS = 5;

export function BuildHud() {
  const { isBuilding, currentStep, totalSteps, logs, skipToEnd } = useBuild();

  if (!isBuilding) {
    return null;
  }

  const visibleLogs = logs.slice(-MAX_VISIBLE_LOGS);
  const progress =
    totalSteps > 0 ? Math.min(1, Math.max(0, currentStep / totalSteps)) : 0;

  return (
    <aside
      aria-label="Live build activity"
      aria-live="polite"
      className="fixed z-50 w-[min(calc(100vw-2rem),356px)] rounded-xl border border-[var(--border-hairline,#E5E2DC)] bg-[var(--bg-surface,#FFFFFF)] p-4 shadow-[0_10px_30px_rgba(20,25,35,0.09)]"
      style={{
        right: 'max(1rem, env(safe-area-inset-right))',
        bottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent,#2563EB)]"
          />
          <h2 className="truncate font-sans text-sm font-medium text-[var(--ink-primary,#141923)]">
            12 agents at work
          </h2>
        </div>

        <span className="shrink-0 rounded-md border border-[var(--border-hairline,#E5E2DC)] bg-[var(--bg-canvas,#FAF9F5)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--ink-secondary,#4B5563)] tabular-nums">
          {currentStep}/{totalSteps}
        </span>
      </div>

      {/* Compositor-only progress hairline */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--bg-canvas,#FAF9F5)]">
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--accent,#2563EB)] will-change-transform transition-transform duration-200 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Compact monospace log feed with colored agent badge pills */}
      <ol className="mt-3 flex flex-col gap-1.5" aria-label="Build log entries">
        {visibleLogs.length === 0 ? (
          <li className="flex items-baseline gap-2 font-mono text-[11px] leading-4 text-[var(--ink-muted,#5E6976)]">
            <span className="shrink-0 tabular-nums">00:00.0</span>
            <span className="truncate">Initializing build canvas</span>
          </li>
        ) : (
          visibleLogs.map((entry, idx) => {
            const isLatest = idx === visibleLogs.length - 1;
            const agent = AGENT_BY_NAME[entry.agentName];
            return (
              <li
                key={entry.id}
                className="flex min-w-0 items-center gap-2 font-mono text-[11px] leading-4"
                style={{ opacity: isLatest ? 1 : 0.78 }}
              >
                <span className="shrink-0 text-[var(--ink-muted,#5E6976)] tabular-nums">
                  {entry.timestamp}
                </span>
                <span
                  className="shrink-0 rounded-full px-1.5 py-px font-sans text-[10px] font-semibold leading-3"
                  style={{
                    backgroundColor: agent.color,
                    color: agent.textColor,
                  }}
                >
                  {agent.name}
                </span>
                <span
                  className={
                    isLatest
                      ? 'truncate text-[var(--ink-primary,#141923)]'
                      : 'truncate text-[var(--ink-secondary,#4B5563)]'
                  }
                >
                  {entry.logText}
                </span>
              </li>
            );
          })
        )}
      </ol>

      {/* Prominent Skip to end button */}
      <button
        type="button"
        onClick={skipToEnd}
        className="mt-3.5 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#141923] px-4 font-sans text-sm font-medium text-white transition-transform duration-150 ease-out hover:bg-[#1F2937] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent,#2563EB)] focus-visible:ring-offset-2 active:scale-[0.99]"
      >
        Skip to end
      </button>
    </aside>
  );
}

export default BuildHud;
