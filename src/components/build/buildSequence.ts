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

export type AgentPaletteKey = 'espresso' | 'terracotta' | 'spruce' | 'ochre';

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
  espresso: {
    bg: '#1F1B18',
    text: '#FCFBF8',
    border: '#14110F',
  },
  terracotta: {
    bg: '#C2410C',
    text: '#FFFFFF',
    border: '#9A3412',
  },
  spruce: {
    bg: '#0F5C52',
    text: '#FFFFFF',
    border: '#0B463E',
  },
  ochre: {
    bg: '#D4941C',
    text: '#1F1B18',
    border: '#B47B12',
  },
};

const AGENT_SPECS: Array<{
  name: AgentName;
  role: string;
  palette: AgentPaletteKey;
  defaultLog: string;
}> = [
  { name: 'Conductor', role: 'Orchestration', palette: 'espresso', defaultLog: 'coordinated the frame' },
  { name: 'Frame', role: 'Layout framing', palette: 'terracotta', defaultLog: 'laid out the frame' },
  { name: 'Type', role: 'Type hierarchy', palette: 'espresso', defaultLog: 'set display typography' },
  { name: 'Grid', role: 'Spatial rhythm', palette: 'ochre', defaultLog: 'snapped the grid columns' },
  { name: 'Palette', role: 'Surface tints', palette: 'spruce', defaultLog: 'painted surface tones' },
  { name: 'Motion', role: 'Timing curves', palette: 'terracotta', defaultLog: 'tuned motion curves' },
  { name: 'Token', role: 'CSS variables', palette: 'ochre', defaultLog: 'bound design tokens' },
  { name: 'Vector', role: 'SVG geometry', palette: 'spruce', defaultLog: 'drew vector geometry' },
  { name: 'Pulse', role: 'Interactive states', palette: 'terracotta', defaultLog: 'wired interactive states' },
  { name: 'Atlas', role: 'Directory structure', palette: 'espresso', defaultLog: 'linked route directory' },
  { name: 'Prism', role: 'Contrast check', palette: 'ochre', defaultLog: 'balanced ink contrast' },
  { name: 'Audit', role: 'Final verification', palette: 'spruce', defaultLog: 'verified layout spacing' },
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
  sky: '#F2E6DC',
  ice: '#E6EEF0',
  mint: '#E4EFE7',
  cream: '#FBF0D9',
  blush: '#F9E5E1',
  lavender: '#ECE6F2',
  sage: '#E9EFE2',
  sand: '#F1E9DA',
  neutral: '#EAE5DC',
};

export function formatBuildTimestamp(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((clamped % 1000) / 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}
