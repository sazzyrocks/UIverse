import React from 'react';
import { TONE_PAINT_HEX, type AgentName, type BuildTone } from './buildSequence';

export type { BuildTone };

export type BuildRevealElement =
  | 'section'
  | 'div'
  | 'article'
  | 'aside'
  | 'footer'
  | 'header';

export interface BuildRevealProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
  dimensions?: string;
  tone?: BuildTone;
  as?: BuildRevealElement;
  agent?: AgentName;
  log?: string;
  paint?: string;
  flash?: boolean;
}

/**
 * Zero-state, zero-effect declarative block wrapper consumed imperatively by BuildProvider.
 * Keeps exact natural height during build (CLS = 0) and leaves zero overlays once settled.
 */
export function BuildReveal({
  id,
  children,
  className,
  label,
  dimensions,
  tone = 'neutral',
  as = 'section',
  agent,
  log,
  paint,
  flash,
}: BuildRevealProps) {
  const Tag = as as React.ElementType;
  const resolvedPaint = paint ?? (tone !== 'neutral' ? TONE_PAINT_HEX[tone] : undefined);

  return (
    <Tag
      id={id}
      className={className}
      data-block=""
      data-agent={agent}
      data-log={log}
      data-paint={resolvedPaint}
      data-label={label}
      data-dims={dimensions}
      data-flash-ready={flash ? '' : undefined}
    >
      <div className="build-fill">{children}</div>
    </Tag>
  );
}

export default BuildReveal;
