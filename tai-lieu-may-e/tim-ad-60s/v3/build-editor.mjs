// Builds the editor artifact page v3/editor/index.html from editor.src.html, embedding the SAME stage CSS and block
// drawing code the video renderer uses (scene-lib.mjs). Run from tim-ad-60s/: node v3/build-editor.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import * as L from './scene-lib.mjs';
import { assets, fontFaces } from './assets.mjs';

const a = assets();
const lib = [`const FX = ${JSON.stringify(L.FX)};`, `const esc = ${L.esc.toString()};`, `const rich = ${L.rich.toString()};`,
  L.activeIndex.toString(), L.blockHtml.toString()].join('\n');
const html = readFileSync('v3/editor.src.html', 'utf8')
  .replace('/*@@STAGE_CSS@@*/', () => L.css(fontFaces('inline')))
  .replace('/*@@LIB@@*/', () => lib)
  .replace('/*@@ASSETS@@*/{}', () => JSON.stringify({ logo: a.logo, clear: 'clear.webp', mix: 'mix.webp', hepa: 'hepa.webp' }));
writeFileSync('v3/editor/index.html', html);
console.log('editor', (html.length / 1024).toFixed(0), 'KB');
