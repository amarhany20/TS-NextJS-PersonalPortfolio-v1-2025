import type { ThemeDefinition, ThemeSummary } from './types';

const professionalDark: ThemeDefinition = {
  id: 'professional-dark',
  name: 'Professional Dark',
  description: 'High-contrast dark theme tuned for dashboards and hero copy.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['dark', 'professional', 'default'],
  accent: '#ffd600',
  previewGradient: 'linear-gradient(135deg, #14171f 0%, #0f1118 65%, #272b38 100%)',
  tokens: {
    background: '#111216',
    foreground: '#f5f5f7',
    sidebar: '#181a1b',
    accentPrimary: '#ffd600',
    accentSecondary: '#058ddb',
    accentMuted: '#22242b',
    textSecondary: '#bdbdbd',
    cardBg: '#22242b',
    border: '#242424',
    success: '#38d996',
    danger: '#fa5252',
    warning: '#fcc419',
  },
};

const modernGradient: ThemeDefinition = {
  id: 'modern-gradient',
  name: 'Modern Gradient',
  description: 'Vibrant purples, punchy blues, and glass panels for bold campaigns.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['gradient', 'vibrant'],
  accent: '#8b5dff',
  previewGradient: 'linear-gradient(135deg, #2d1b69 0%, #0f8bd8 55%, #f44f9c 100%)',
  tokens: {
    background: '#050818',
    foreground: '#fdf4ff',
    sidebar: '#080c1f',
    accentPrimary: '#905CFF',
    accentSecondary: '#FF6EA9',
    accentMuted: '#111432',
    textSecondary: '#d9d6f0',
    cardBg: '#0f1733',
    border: '#1b1f3a',
    success: '#47e6b1',
    danger: '#ff5f87',
    warning: '#ffd166',
  },
};

const minimalLight: ThemeDefinition = {
  id: 'minimal-light',
  name: 'Minimal Light',
  description: 'Clean light surfaces with gentle blues for case studies and resumes.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['light', 'minimal'],
  accent: '#0ea5e9',
  previewGradient: 'linear-gradient(145deg, #fefefe 0%, #d9e8ff 60%, #eef2ff 100%)',
  tokens: {
    background: '#f8fafc',
    foreground: '#0f172a',
    sidebar: '#ffffff',
    accentPrimary: '#0ea5e9',
    accentSecondary: '#6366f1',
    accentMuted: '#e2e8f0',
    textSecondary: '#64748b',
    cardBg: '#ffffff',
    border: '#d0d8e8',
    success: '#22c55e',
    danger: '#ef4444',
    warning: '#f59e0b',
  },
};

const oceanBlue: ThemeDefinition = {
  id: 'ocean-blue',
  name: 'Ocean Blue',
  description: 'Cool blues and teals with a modern, calming aesthetic.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['blue', 'ocean', 'cool', 'modern'],
  accent: '#00d4ff',
  previewGradient: 'linear-gradient(135deg, #0a1929 0%, #0d4f7c 50%, #00d4ff 100%)',
  tokens: {
    background: '#0a1929',
    foreground: '#e8f4f8',
    sidebar: '#0f2338',
    accentPrimary: '#00d4ff',
    accentSecondary: '#14b8a6',
    accentMuted: '#1a3a52',
    textSecondary: '#94a3b8',
    cardBg: '#112240',
    border: '#1e3a5f',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
  },
};

const sunsetEditorial: ThemeDefinition = {
  id: 'sunset-editorial',
  name: 'Sunset Editorial',
  description: 'Warm copper, ember, and ink tones for a premium editorial portfolio feel.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['warm', 'editorial', 'premium'],
  accent: '#ff9f1c',
  previewGradient: 'linear-gradient(135deg, #2a1410 0%, #7a3b1f 52%, #ff9f1c 100%)',
  tokens: {
    background: '#120d0d',
    foreground: '#fff4e6',
    sidebar: '#1d1412',
    accentPrimary: '#ff9f1c',
    accentSecondary: '#ff5d3d',
    accentMuted: '#2c1f1b',
    textSecondary: '#d7c1af',
    cardBg: '#1f1715',
    border: '#3b2822',
    success: '#52d681',
    danger: '#ff6b6b',
    warning: '#ffd166',
  },
};

const forestNoir: ThemeDefinition = {
  id: 'forest-noir',
  name: 'Forest Noir',
  description: 'Deep woodland greens with brass accents for a focused, high-trust look.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['dark', 'green', 'elegant'],
  accent: '#7ddf64',
  previewGradient: 'linear-gradient(135deg, #07130f 0%, #123728 52%, #7ddf64 100%)',
  tokens: {
    background: '#09110f',
    foreground: '#edf7ef',
    sidebar: '#0d1815',
    accentPrimary: '#7ddf64',
    accentSecondary: '#c4a35a',
    accentMuted: '#14221d',
    textSecondary: '#a9bbb1',
    cardBg: '#101a17',
    border: '#21332c',
    success: '#51d88a',
    danger: '#f87171',
    warning: '#fbbf24',
  },
};

const paperSlate: ThemeDefinition = {
  id: 'paper-slate',
  name: 'Paper Slate',
  description:
    'Editorial off-white surfaces with sharp slate contrast for a clean knowledge-first aesthetic.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['light', 'editorial', 'clean'],
  accent: '#2563eb',
  previewGradient: 'linear-gradient(145deg, #fffdf7 0%, #e6ecf5 58%, #cdd7e6 100%)',
  tokens: {
    background: '#f7f4ed',
    foreground: '#16202a',
    sidebar: '#ffffff',
    accentPrimary: '#2563eb',
    accentSecondary: '#0f766e',
    accentMuted: '#e2eaf4',
    textSecondary: '#475569',
    cardBg: '#fffdf8',
    border: '#cbd5e1',
    success: '#16a34a',
    danger: '#dc2626',
    warning: '#d97706',
  },
};

const nordicFrost: ThemeDefinition = {
  id: 'nordic-frost',
  name: 'Nordic Frost',
  description: 'Crisp Scandinavian ice-blue surfaces with deep sky and indigo accents.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['light', 'nordic', 'crisp', 'modern'],
  accent: '#0369a1',
  previewGradient: 'linear-gradient(145deg, #f8fafc 0%, #dbeafe 55%, #0369a1 100%)',
  tokens: {
    background: '#f1f5f9',
    foreground: '#0f172a',
    sidebar: '#ffffff',
    accentPrimary: '#0369a1',
    accentSecondary: '#4f46e5',
    accentMuted: '#e2e8f0',
    textSecondary: '#475569',
    cardBg: '#ffffff',
    border: '#cbd5e1',
    success: '#15803d',
    danger: '#dc2626',
    warning: '#b45309',
  },
};

const midnightCrimson: ThemeDefinition = {
  id: 'midnight-crimson',
  name: 'Midnight Crimson',
  description: 'Obsidian dark canvas paired with bold crimson highlights and ivory typography.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['dark', 'crimson', 'bold'],
  accent: '#e11d48',
  previewGradient: 'linear-gradient(135deg, #0d0a0c 0%, #4c0519 52%, #e11d48 100%)',
  tokens: {
    background: '#0d0a0c',
    foreground: '#faf5f7',
    sidebar: '#151013',
    accentPrimary: '#e11d48',
    accentSecondary: '#f97316',
    accentMuted: '#2a1d24',
    textSecondary: '#c9b6c0',
    cardBg: '#1b1418',
    border: '#32232b',
    success: '#34d399',
    danger: '#fb7185',
    warning: '#fbbf24',
  },
};

const amberGraphite: ThemeDefinition = {
  id: 'amber-graphite',
  name: 'Amber Graphite',
  description: 'Architectural warm graphite surfaces accented with brushed amber gold and teal.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['dark', 'warm', 'architectural'],
  accent: '#f59e0b',
  previewGradient: 'linear-gradient(135deg, #141413 0%, #3d311c 52%, #f59e0b 100%)',
  tokens: {
    background: '#141413',
    foreground: '#f6f4ef',
    sidebar: '#1c1b19',
    accentPrimary: '#f59e0b',
    accentSecondary: '#2dd4bf',
    accentMuted: '#2d2b26',
    textSecondary: '#b8b3a6',
    cardBg: '#22211e',
    border: '#35332d',
    success: '#4ade80',
    danger: '#f87171',
    warning: '#facc15',
  },
};

const sageLinen: ThemeDefinition = {
  id: 'sage-linen',
  name: 'Sage Linen',
  description: 'Calm botanical linen tones with deep emerald accents for serene readability.',
  author: 'Portfolio Template',
  version: '1.0.0',
  tags: ['light', 'botanical', 'calm'],
  accent: '#15803d',
  previewGradient: 'linear-gradient(145deg, #f4f6f1 0%, #d8e8d4 58%, #15803d 100%)',
  tokens: {
    background: '#f4f6f1',
    foreground: '#14221a',
    sidebar: '#fbfcf9',
    accentPrimary: '#15803d',
    accentSecondary: '#0d9488',
    accentMuted: '#e3ebe0',
    textSecondary: '#4b5d52',
    cardBg: '#ffffff',
    border: '#cfd9c8',
    success: '#15803d',
    danger: '#dc2626',
    warning: '#b45309',
  },
};

const THEME_REGISTRY: ThemeDefinition[] = [
  professionalDark,
  modernGradient,
  minimalLight,
  oceanBlue,
  sunsetEditorial,
  forestNoir,
  paperSlate,
  nordicFrost,
  midnightCrimson,
  amberGraphite,
  sageLinen,
];

export const DEFAULT_THEME_ID = professionalDark.id;

export function listThemes(): ThemeDefinition[] {
  return [...THEME_REGISTRY];
}

export function getThemeById(themeId?: string | null): ThemeDefinition | undefined {
  if (!themeId) {
    return undefined;
  }

  return THEME_REGISTRY.find((theme) => theme.id === themeId);
}

export function getThemeSummary(themeId?: string | null): ThemeSummary {
  const theme = getThemeById(themeId) ?? THEME_REGISTRY[0];
  return toSummary(theme);
}

export function toSummary(theme: ThemeDefinition): ThemeSummary {
  return {
    id: theme.id,
    name: theme.name,
    description: theme.description,
    accent: theme.accent,
    previewGradient: theme.previewGradient,
    version: theme.version,
    tags: theme.tags,
  };
}

export function listThemeSummaries(): ThemeSummary[] {
  return THEME_REGISTRY.map(toSummary);
}

export type { ThemeDefinition, ThemeSummary, ThemeTokens } from './types';
