// Generates 1200×630 Open Graph cards ("Atlas Técnico" — Papel Cálido #F8F7F4, Newsreader, JetBrains Mono, SQ ligature)
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
const PAD_X = 64;
const PAD_Y = 48;
const INNER_W = OG_WIDTH - PAD_X * 2;
const INNER_H = OG_HEIGHT - PAD_Y * 2;

const c = {
  bg: '#F8F7F4',
  textPrimary: '#141416',
  textSecondary: '#525250',
  textMuted: '#767570',
  border: 'rgba(17, 17, 19, 0.16)',
  accent: '#09090B',
};

export interface OgCard {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tags?: string[];
}

const root = process.cwd();
const fontFile = (pkg: string, file: string) =>
  fs.readFile(path.join(root, 'node_modules', '@fontsource', pkg, 'files', file));

let assets: Promise<{ fonts: Parameters<typeof satori>[1]['fonts']; blackhole: string }> | undefined;

function loadAssets() {
  assets ??= (async () => {
    const [
      serifReg,
      serifExt,
      monoReg,
      monoExt,
      interReg,
      interExt,
      blackholePng,
    ] = await Promise.all([
      fontFile('newsreader', 'newsreader-latin-400-normal.woff'),
      fontFile('newsreader', 'newsreader-latin-ext-400-normal.woff'),
      fontFile('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'),
      fontFile('jetbrains-mono', 'jetbrains-mono-latin-ext-400-normal.woff'),
      fontFile('inter', 'inter-latin-400-normal.woff'),
      fontFile('inter', 'inter-latin-ext-400-normal.woff'),
      sharp(path.join(root, 'public', 'brand', 'symbol-light.png')).resize(320, 320).png().toBuffer(),
    ]);

    return {
      fonts: [
        { name: 'Newsreader', data: serifReg, weight: 400, style: 'normal' },
        { name: 'Newsreader', data: serifExt, weight: 400, style: 'normal' },
        { name: 'JetBrains Mono', data: monoReg, weight: 400, style: 'normal' },
        { name: 'JetBrains Mono', data: monoExt, weight: 400, style: 'normal' },
        { name: 'Inter', data: interReg, weight: 400, style: 'normal' },
        { name: 'Inter', data: interExt, weight: 400, style: 'normal' },
      ],
      blackhole: `data:image/png;base64,${blackholePng.toString('base64')}`,
    };
  })();
  return assets;
}

interface Node {
  type: string;
  props: Record<string, unknown>;
}
type Child = Node | string | false | undefined;
function h(type: string, style: Record<string, unknown>, ...children: Child[]): Node {
  const kids = children.filter((child) => child !== false && child !== undefined);
  return { type, props: { style, children: kids.length === 1 ? kids[0] : kids } };
}

function titleSize(title: string) {
  if (title.length > 68) return 44;
  if (title.length > 42) return 52;
  if (title.length > 24) return 62;
  return 76;
}

export async function renderOgImage(card: OgCard) {
  const { fonts, blackhole } = await loadAssets();

  const tree = h(
    'div',
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      padding: `${PAD_Y}px ${PAD_X}px`,
      background: c.bg,
      color: c.textPrimary,
      overflow: 'hidden',
    },
    // Explicit inner container so top/bottom rules, content, and SQ monogram fit precisely within margins
    h(
      'div',
      {
        width: INNER_W,
        height: INNER_H,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      },
      // Top star-chart rule
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          width: INNER_W,
          gap: 14,
        },
        h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 16, color: c.textMuted }, '+'),
        h('div', { display: 'flex', flex: 1, height: 1, background: c.border }),
        h(
          'div',
          {
            display: 'flex',
            fontFamily: 'JetBrains Mono',
            fontSize: 14,
            letterSpacing: '0.16em',
            color: c.textSecondary,
          },
          'MSQUINTANA.COM',
        ),
        h('div', { display: 'flex', width: 32, height: 1, background: c.border }),
        h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 16, color: c.textMuted }, '+'),
      ),
      // Main 2-column row: editorial text left, official SQ Editorial Ligature right
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: INNER_W,
          flex: 1,
          gap: 48,
          paddingBlock: 16,
        },
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 680,
          },
          h(
            'div',
            {
              display: 'flex',
              fontFamily: 'JetBrains Mono',
              fontSize: 17,
              letterSpacing: '0.18em',
              color: c.textSecondary,
              marginBottom: 20,
            },
            card.eyebrow.toUpperCase(),
          ),
          h(
            'div',
            {
              display: 'flex',
              fontFamily: 'Newsreader',
              fontSize: titleSize(card.title),
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: c.textPrimary,
              maxHeight: 220,
              overflow: 'hidden',
            },
            card.title,
          ),
          card.subtitle &&
            h(
              'div',
              {
                display: 'flex',
                marginTop: 20,
                fontFamily: 'Inter',
                fontSize: 21,
                lineHeight: 1.5,
                color: c.textSecondary,
                maxHeight: 98,
                overflow: 'hidden',
              },
              card.subtitle,
            ),
        ),
        {
          type: 'img',
          props: {
            src: blackhole,
            width: 310,
            height: 310,
            style: {
              flexShrink: 0,
              opacity: 0.96,
            },
          },
        },
      ),
      // Bottom tags + star-chart rule
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          width: INNER_W,
        },
        card.tags && card.tags.length > 0
          ? h(
              'div',
              { display: 'flex', gap: 10 },
              ...card.tags.slice(0, 3).map((tag) =>
                h(
                  'div',
                  {
                    display: 'flex',
                    padding: '4px 12px',
                    border: `1px solid ${c.border}`,
                    fontFamily: 'JetBrains Mono',
                    fontSize: 13,
                    letterSpacing: '0.12em',
                    color: c.textSecondary,
                  },
                  tag.toUpperCase(),
                ),
              ),
            )
          : false,
        h(
          'div',
          {
            display: 'flex',
            alignItems: 'center',
            width: INNER_W,
            gap: 14,
          },
          h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 16, color: c.textMuted }, '+'),
          h('div', { display: 'flex', flex: 1, height: 1, background: c.border }),
          h('div', { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 16, color: c.textMuted }, '+'),
        ),
      ),
    ),
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], { width: OG_WIDTH, height: OG_HEIGHT, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
}
