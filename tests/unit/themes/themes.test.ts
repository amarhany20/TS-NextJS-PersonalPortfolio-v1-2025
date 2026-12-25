import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { DEFAULT_THEME_ID, getThemeById, listThemeSummaries, listThemes } from '@/themes';

const GLOBALS_CSS_PATH = path.resolve(process.cwd(), 'src/app/globals.css');

describe('Theme registry & CSS parity', () => {
  it('registers 11 unique themes including the default theme', () => {
    const themes = listThemes();
    const ids = themes.map((t) => t.id);

    expect(themes.length).toBe(11);
    expect(new Set(ids).size).toBe(themes.length);
    expect(getThemeById(DEFAULT_THEME_ID)?.id).toBe('professional-dark');
    expect(listThemeSummaries().length).toBe(themes.length);
  });

  it('defines a matching :root[data-theme] block with --accent-contrast in globals.css for every theme', () => {
    const css = readFileSync(GLOBALS_CSS_PATH, 'utf8');

    for (const theme of listThemes()) {
      const selector = `:root[data-theme='${theme.id}']`;
      const startIndex = css.indexOf(selector);
      expect(startIndex, `Missing CSS block for ${theme.id}`).toBeGreaterThan(-1);

      const endIndex = css.indexOf('}', startIndex);
      const block = css.slice(startIndex, endIndex);
      expect(block, `Missing --accent-contrast in ${theme.id}`).toContain('--accent-contrast:');
      expect(block, `Missing --background in ${theme.id}`).toContain('--background:');
      expect(block, `Missing --foreground in ${theme.id}`).toContain('--foreground:');
      expect(block, `Missing --accent-primary in ${theme.id}`).toContain('--accent-primary:');
    }
  });
});
