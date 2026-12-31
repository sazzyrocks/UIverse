export type AgentName =
  | 'Conductor'
  | 'Frame'
  | 'Type'
  | 'Grid'
  | 'Palette'
  | 'Motion'
  | 'Token'
  | 'Vector'
  | 'Pulse'
  | 'Atlas'
  | 'Prism'
  | 'Audit';

export type AgentPaletteKey = 'charcoal' | 'cobalt' | 'amber' | 'coral';

export type BuildTone =
  | 'sky'
  | 'ice'
  | 'mint'
  | 'cream'
  | 'blush'
  | 'lavender'
  | 'sage'
  | 'sand'
  | 'neutral';

export interface AgentPalette {
  bg: string;
  text: string;
  border: string;
}

export interface AgentDefinition {
  name: AgentName;
  role: string;
  palette: AgentPaletteKey;
  color: string;
  textColor: string;
  borderColor: string;
  defaultLog: string;
}

export interface SectionMeta {
  label?: string;
  dimensions?: string;
}

export const AGENT_PALETTES: Record<AgentPaletteKey, AgentPalette> = {
  charcoal: {
    bg: '#141923',
    text: '#FFFFFF',
    border: '#1F2937',
  },
  cobalt: {
    bg: '#2563EB',
    text: '#FFFFFF',
    border: '#1D4ED8',
  },
  amber: {
    bg: '#D97706',
    text: '#141923',
    border: '#B45309',
  },
  coral: {
    bg: '#E11D48',
    text: '#FFFFFF',
    border: '#BE123C',
  },
};

const AGENT_SPECS: Array<{
  name: AgentName;
  role: string;
  palette: AgentPaletteKey;
  defaultLog: string;
}> = [
  { name: 'Conductor', role: 'Orchestration', palette: 'charcoal', defaultLog: 'coordinated the frame' },
  { name: 'Frame', role: 'Layout framing', palette: 'cobalt', defaultLog: 'laid out the frame' },
  { name: 'Type', role: 'Type hierarchy', palette: 'charcoal', defaultLog: 'set display typography' },
  { name: 'Grid', role: 'Spatial rhythm', palette: 'amber', defaultLog: 'snapped the grid columns' },
  { name: 'Palette', role: 'Surface tints', palette: 'coral', defaultLog: 'painted surface tones' },
  { name: 'Motion', role: 'Timing curves', palette: 'cobalt', defaultLog: 'tuned motion curves' },
  { name: 'Token', role: 'CSS variables', palette: 'amber', defaultLog: 'bound design tokens' },
  { name: 'Vector', role: 'SVG geometry', palette: 'coral', defaultLog: 'drew vector geometry' },
  { name: 'Pulse', role: 'Interactive states', palette: 'cobalt', defaultLog: 'wired interactive states' },
  { name: 'Atlas', role: 'Directory structure', palette: 'charcoal', defaultLog: 'linked route directory' },
  { name: 'Prism', role: 'Contrast check', palette: 'amber', defaultLog: 'balanced ink contrast' },
  { name: 'Audit', role: 'Final verification', palette: 'coral', defaultLog: 'verified layout spacing' },
];

export const AGENTS: AgentDefinition[] = AGENT_SPECS.map((spec) => {
  const palette = AGENT_PALETTES[spec.palette];
  return {
    name: spec.name,
    role: spec.role,
    palette: spec.palette,
    color: palette.bg,
    textColor: palette.text,
    borderColor: palette.border,
    defaultLog: spec.defaultLog,
  };
});

export const AGENT_BY_NAME: Record<AgentName, AgentDefinition> = AGENTS.reduce(
  (acc, agent) => {
    acc[agent.name] = agent;
    return acc;
  },
  {} as Record<AgentName, AgentDefinition>,
);

export const TONE_PAINT_HEX: Record<BuildTone, string> = {
  sky: '#BFDBFE',
  ice: '#BAE6FD',
  mint: '#BBF7D0',
  cream: '#FDE68A',
  blush: '#FECDD3',
  lavender: '#DDD6FE',
  sage: '#C8E1C8',
  sand: '#EBDCC0',
  neutral: '#E5E2DC',
};

export function formatBuildTimestamp(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((clamped % 1000) / 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}
