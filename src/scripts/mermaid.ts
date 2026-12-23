// Draws ```mermaid code blocks as diagrams. Mermaid is large, so it is only
// downloaded on pages that actually have a diagram. If anything fails, the
// original code block stays visible.

const blocks = document.querySelectorAll<HTMLElement>('.prose pre > code.language-mermaid');

const DANGEROUS_TAGS = new Set(['script', 'iframe', 'object', 'embed', 'link', 'meta', 'base']);
const DANGEROUS_URI = /^\s*(?:javascript|vbscript|data\s*:\s*text\/html)/i;

function parseSafeSvg(svgMarkup: string): SVGSVGElement | null {
  const doc = new DOMParser().parseFromString(svgMarkup, 'text/html');
  const svgEl = doc.body.querySelector('svg');
  if (!svgEl) return null;

  for (const el of Array.from(svgEl.querySelectorAll('*'))) {
    if (DANGEROUS_TAGS.has(el.tagName.toLowerCase())) {
      el.remove();
      continue;
    }
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
      } else if ((name === 'href' || name === 'xlink:href' || name === 'src') && DANGEROUS_URI.test(attr.value)) {
        el.removeAttribute(attr.name);
      }
    }
  }

  return document.importNode(svgEl, true) as SVGSVGElement;
}

async function renderDiagrams() {
  const { default: mermaid } = await import('mermaid');
  const isDark = document.documentElement.dataset.theme === 'dark';

  // Paleta Atlas Técnico — Monografía (claro) / Observatorio (oscuro)
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    fontFamily: 'Inter, system-ui, sans-serif',
    themeVariables: isDark
      ? {
          darkMode: true,
          background: '#000000',
          primaryColor: '#0C0C0D',
          primaryBorderColor: '#888885',
          primaryTextColor: '#EAEAE6',
          secondaryColor: '#0C0C0D',
          tertiaryColor: '#141416',
          lineColor: '#888885',
          textColor: '#EAEAE6',
          edgeLabelBackground: '#000000',
          clusterBkg: '#0C0C0D',
          clusterBorder: '#585855',
          fontSize: '14px',
        }
      : {
          darkMode: false,
          background: '#F8F7F4',
          primaryColor: '#FFFFFF',
          primaryBorderColor: '#525250',
          primaryTextColor: '#141416',
          secondaryColor: '#F1EFEA',
          tertiaryColor: '#FFFFFF',
          lineColor: '#525250',
          textColor: '#141416',
          edgeLabelBackground: '#F8F7F4',
          clusterBkg: '#F1EFEA',
          clusterBorder: '#767570',
          fontSize: '14px',
        },
  });

  for (const [i, code] of blocks.entries()) {
    const pre = code.parentElement!;
    try {
      const { svg } = await mermaid.render(`mermaid-${i}`, code.textContent ?? '');
      const svgNode = parseSafeSvg(svg);
      if (!svgNode) throw new Error('Mermaid did not return a valid SVG root.');
      const figure = document.createElement('figure');
      figure.className = 'diagram';
      figure.append(svgNode);
      pre.replaceWith(figure);
    } catch (error) {
      console.warn('Mermaid diagram could not be drawn, showing the code instead.', error);
    }
  }
}

if (blocks.length > 0) renderDiagrams();
