import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
// @ts-expect-error — a plain ESM build script, no type declarations.
import { buildColorLayer } from '../../build-color-layer.mjs';

/**
 * Composed colours whose opacity is a Brand `Opacity/*` variable (Relay exports
 * `opacityArg: { type: 'alias' }` for those) must derive from that variable, and an opacity alias
 * to anything else must fail the build rather than be guessed at.
 */
const BRAND = 'Brand';
const SET_ID = 'VariableCollectionId:1:1';

const color = (hex: string, alpha = 1) => {
  const n = parseInt(hex.slice(1), 16);
  return {
    colorSpace: 'srgb',
    components: [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255],
    alpha,
    hex,
  };
};
const alias = (name: string, set = BRAND) => ({
  targetVariableId: `VariableID:${name}`,
  targetVariableName: name,
  targetVariableSetId: SET_ID,
  targetVariableSetName: set,
});

type OpacityArg =
  { type: 'number'; value: number } | { type: 'alias'; alias: ReturnType<typeof alias> };

const composed = (palette: 'Light' | 'Dark', opacityArg: OpacityArg) => ({
  $type: 'color',
  $value: color('#1A39DE', 0.93),
  $extensions: {
    'com.figma.composedColor': {
      colorArg: { type: 'alias', alias: alias(`Colors/${palette}/Primary`) },
      opacityArg,
    },
  },
});

let dir: string;
const write = (file: string, json: object) =>
  writeFileSync(join(dir, file), JSON.stringify(json, null, 2));

function fixture(light: OpacityArg, dark: OpacityArg) {
  write('Brand.Default.tokens.json', {
    Colors: {
      Light: { Primary: { $type: 'color', $value: color('#1A39DE') } },
      Dark: { Primary: { $type: 'color', $value: color('#8296FF') } },
    },
    Opacity: { Interactive: { Hover: { $type: 'number', $value: 93 } } },
    $extensions: { 'com.figma.modeName': 'Default' },
  });
  write('Color mode.Lightmode.tokens.json', {
    Hover: composed('Light', light),
    $extensions: { 'com.figma.modeName': 'Lightmode' },
  });
  write('Color mode.Darkmode.tokens.json', {
    Hover: composed('Dark', dark),
    $extensions: { 'com.figma.modeName': 'Darkmode' },
  });
}

const hoverOpacity: OpacityArg = { type: 'alias', alias: alias('Opacity/Interactive/Hover') };

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'sds-color-layer-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('colour layer: Brand opacities', () => {
  it('emits Brand Opacity/* as --sds-opacity-* percentages', () => {
    fixture(hoverOpacity, hoverOpacity);
    const { css, opacityPaths } = buildColorLayer(dir);
    expect(css).toContain('--sds-opacity-interactive-hover: 93%;');
    expect(opacityPaths).toEqual([['opacity', 'interactive', 'hover']]);
  });

  it('mixes an aliased opacity through the Brand variable, under the per-token override', () => {
    fixture(hoverOpacity, hoverOpacity);
    const { css, summary } = buildColorLayer(dir);
    expect(css).toContain(
      'color-mix(in srgb, var(--sds-brand-light-primary) var(--sds-mix-hover, var(--sds-opacity-interactive-hover)), transparent)',
    );
    expect(summary.composedOnBrandOpacity).toBe(1);
  });

  it('keeps a numeric opacity as a literal percentage', () => {
    fixture({ type: 'number', value: 40 }, hoverOpacity);
    const { css } = buildColorLayer(dir);
    expect(css).toContain('var(--sds-mix-hover, 40%)');
    expect(css).toContain('var(--sds-mix-hover, var(--sds-opacity-interactive-hover))');
  });

  it('fails on an opacity alias outside Brand Opacity/*', () => {
    fixture({ type: 'alias', alias: alias('Opacity/Interactive/Hover', 'Globals') }, hoverOpacity);
    expect(() => buildColorLayer(dir)).toThrow(/isn't a Brand Opacity\/\* number/);
  });

  it('fails on an opacity alias to a Brand variable that is not an opacity', () => {
    fixture({ type: 'alias', alias: alias('Colors/Light/Primary') }, hoverOpacity);
    expect(() => buildColorLayer(dir)).toThrow(/isn't a Brand Opacity\/\* number/);
  });
});

// ─── Component tokens ─────────────────────────────────────────────────────────
// A component token linked to a core Brand token is an optional override, never declared: unset,
// it follows the core token. A literal value is the component's default, declared as is.

type BrandValue = object;
const ref = (name: string) => `{${name.split('/').join('.')}}`;

function componentFixture({
  light = { $type: 'color', $value: ref('Colors/Light/Primary') },
  dark = { $type: 'color', $value: ref('Colors/Dark/Primary') },
  opacity = { $type: 'number', $value: ref('Opacity/Interactive/Hover') },
}: { light?: BrandValue; dark?: BrandValue; opacity?: BrandValue } = {}) {
  write('Brand.Default.tokens.json', {
    Colors: {
      Light: { Primary: { $type: 'color', $value: color('#1A39DE') } },
      Dark: { Primary: { $type: 'color', $value: color('#8296FF') } },
    },
    Opacity: { Interactive: { Hover: { $type: 'number', $value: 93 } } },
    Component: {
      Table: {
        Colors: { Light: { Divider: light }, Dark: { Divider: dark } },
        Opacity: { Divider: opacity },
      },
    },
    $extensions: { 'com.figma.modeName': 'Default' },
  });
  const divider = (palette: 'Light' | 'Dark') => ({
    Component: {
      Table: {
        Divider: {
          $type: 'color',
          $value: color('#1A39DE', 0.93),
          $extensions: {
            'com.figma.composedColor': {
              colorArg: {
                type: 'alias',
                alias: alias(`Component/Table/Colors/${palette}/Divider`),
              },
              opacityArg: { type: 'alias', alias: alias('Component/Table/Opacity/Divider') },
            },
          },
        },
      },
    },
  });
  write('Color mode.Lightmode.tokens.json', {
    ...divider('Light'),
    $extensions: { 'com.figma.modeName': 'Lightmode' },
  });
  write('Color mode.Darkmode.tokens.json', {
    ...divider('Dark'),
    $extensions: { 'com.figma.modeName': 'Darkmode' },
  });
}

describe('colour layer: component tokens', () => {
  it('leaves linked component colours and opacities unset, falling back to Brand', () => {
    componentFixture();
    const { css, brandComponentPaths } = buildColorLayer(dir);
    expect(css).toContain(
      'color-mix(in srgb, var(--sds-brand-component-table-light-divider, var(--sds-brand-light-primary)) ' +
        'var(--sds-mix-component-table-divider, var(--sds-brand-component-table-opacity-divider, var(--sds-opacity-interactive-hover))), transparent)',
    );
    expect(css).not.toMatch(/--sds-brand-component-table-[a-z-]+:/);
    expect(brandComponentPaths).toEqual(
      expect.arrayContaining([
        ['component', 'table', 'light', 'divider'],
        ['component', 'table', 'dark', 'divider'],
        ['component', 'table', 'opacity', 'divider'],
      ]),
    );
  });

  it('declares a literal component opacity as the default', () => {
    componentFixture({ opacity: { $type: 'number', $value: 15 } });
    const { css, summary } = buildColorLayer(dir);
    expect(css).toContain('--sds-brand-component-table-opacity-divider: 15%;');
    expect(css).toContain(
      'var(--sds-mix-component-table-divider, var(--sds-brand-component-table-opacity-divider))',
    );
    expect(summary.componentDefaults).toBe(1);
  });

  it('declares a literal component colour as the default', () => {
    componentFixture({ light: { $type: 'color', $value: color('#FF0000') } });
    const { css } = buildColorLayer(dir);
    expect(css).toContain('--sds-brand-component-table-light-divider: #ff0000;');
    expect(css).toContain(
      'color-mix(in srgb, var(--sds-brand-component-table-light-divider) var(--sds-mix-component-table-divider',
    );
    // The dark palette's colour is still linked, so it stays an unset override.
    expect(css).toContain(
      'var(--sds-brand-component-table-dark-divider, var(--sds-brand-dark-primary))',
    );
  });

  it('fails on a component opacity linked to something other than a Brand opacity', () => {
    componentFixture({ opacity: { $type: 'number', $value: ref('Colors/Light/Primary') } });
    expect(() => buildColorLayer(dir)).toThrow(/isn't a Brand Opacity\/\* number/);
  });
});
