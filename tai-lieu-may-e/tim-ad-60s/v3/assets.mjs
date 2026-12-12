// Logo (new TIM circle, plum gradient), product cut-outs and brand fonts for v3 — as data URIs, so the same assets
// work in the Playwright renderer and inside the self-contained editor artifact.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const TIM = 'D:/CLAUDE CODE/Thuysantim';
const b64 = (p, t) => `data:${t};base64,` + readFileSync(p).toString('base64');

export function assets() {
  // logo-tim.svg is the white version; switch its two fills to the file's own plum gradients (#rg ring, #tg letters)
  let svg = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8'); let n = 0;
  svg = svg.replace(/fill="#ffffff"/g, () => (n++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"'));
  return {
    logo: 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'),
    clear: b64('sp/clear.png', 'image/png'), mix: b64('sp/mix.png', 'image/png'), hepa: b64('sp/hepa.png', 'image/png'),
  };
}

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
// mode 'file' = file:// URLs (renderer), 'inline' = base64 (artifact)
export function fontFaces(mode = 'file') {
  const src = (f) => (mode === 'file' ? pathToFileURL(`${TIM}/nhan/fonts/${f}`).href : b64(`${TIM}/nhan/fonts/${f}`, 'font/woff2'));
  let s = '';
  for (const w of [500, 600, 700]) {
    s += `@font-face{font-family:BV;font-weight:${w};src:url(${src(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)}) format("woff2");unicode-range:${VI}}`;
    s += `@font-face{font-family:BV;font-weight:${w};src:url(${src(`be-vietnam-pro-latin-${w}-normal.woff2`)}) format("woff2");unicode-range:${LA}}`;
  }
  s += `@font-face{font-family:CG;font-style:italic;font-weight:500;src:url(${src('cormorant-garamond-vietnamese-500-italic.woff2')}) format("woff2");unicode-range:${VI}}`;
  s += `@font-face{font-family:CG;font-style:italic;font-weight:500;src:url(${src('cormorant-garamond-latin-500-italic.woff2')}) format("woff2");unicode-range:${LA}}`;
  return s;
}
