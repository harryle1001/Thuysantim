// Shared look of every on-screen block for the Thủy Sản Tím film. Used by render.mjs (video) and build-editor.mjs (artifact editor),
// so what is dragged in the editor is exactly what gets rendered. Coordinates: 1080x1920 frame, (x, y) = centre of the block.
export const PHI = 1.61803;

export function css(fontFaces) {
  return `${fontFaces}
.stg{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;font-family:BV,"Segoe UI",sans-serif;color:#fff;
 --tim:#4a044e;--tim2:#6b2a8e;--gold:#c9a45c;--teal:#0e9f8e;--navy:#1e0b3a}
.stg *{margin:0;box-sizing:border-box}
.blk{position:absolute;transform:translate(-50%,-50%);text-align:center;white-space:pre-line;max-width:900px}
.fx{position:absolute;inset:0}
.k-scrim{background:radial-gradient(ellipse 780px 660px at 540px 760px,rgba(20,6,36,.55),rgba(20,6,36,0) 72%)}
.k-top{background:linear-gradient(180deg,rgba(20,6,36,.6),rgba(20,6,36,0) 42%)}
.k-dim{background:linear-gradient(180deg,rgba(30,8,52,.12),rgba(30,8,52,.55) 50%,rgba(30,8,52,.18))}
.k-stage{background:radial-gradient(ellipse 900px 900px at 540px 860px,#fff 0%,#f4eff9 55%,#e9e0f3 100%)}
.k-stage .arc{position:absolute;border-radius:50%;border-style:solid}
.k-title{font-weight:700;line-height:1.35;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6);width:max-content}
.k-num{font-weight:700;line-height:1;color:var(--gold);text-shadow:0 6px 26px rgba(0,0,0,.5)}
.k-chip{font-weight:700;letter-spacing:.12em;padding:.38em 1em;border-radius:42px;background:var(--gold);color:#2a1440;width:max-content}
.k-pill{display:flex;align-items:center;gap:16px;font-weight:700;line-height:1.35;padding:.38em 1em;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim);box-shadow:0 10px 42px rgba(0,0,0,.35);width:max-content}
.k-pill i{font-style:normal;display:inline-grid;place-items:center;width:1.24em;height:1.24em;border-radius:50%;background:var(--tim2);color:#fff;font-size:.68em;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.k-pillp{font-weight:700;line-height:1.4;padding:.35em 1em;border-radius:42px;background:var(--tim);color:#fff;width:max-content}
.k-plum{font-weight:700;line-height:1.35;color:var(--tim);width:max-content}
.k-caption{font-family:CG,serif;font-style:italic;line-height:1.35;color:var(--tim);width:max-content}
.k-small{font-weight:500;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6);width:max-content}
.k-sub{font-weight:600;line-height:1.4;padding:.24em .62em;border-radius:16px;background:rgba(18,6,32,.78);width:max-content;max-width:880px}
.k-bubme,.k-bubtim{font-weight:600;line-height:1.4;padding:.6em .9em;border-radius:30px;text-align:left;box-shadow:0 10px 32px rgba(0,0,0,.3);width:max-content;max-width:700px}
.k-bubme{background:#e7f1ff;color:#13304f}
.k-bubtim{background:#fff;color:var(--tim)}
.k-bubtim b{display:block;color:var(--teal);font-size:.76em;letter-spacing:.08em}
.k-brand{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.4);padding:52px 52px 46px;display:flex;flex-direction:column;align-items:center;width:max-content}
.k-brand img{display:block}
.k-brand .nm{font-weight:600;letter-spacing:.3em;padding-left:.3em;color:var(--tim);margin-top:26px}
.k-brand .sl{font-family:CG,serif;font-style:italic;line-height:1.3;color:#a8823c;margin-top:10px}
.k-logo img{display:block}
.k-prods{display:flex;align-items:flex-end;gap:26px}
.k-prods .pr{display:flex;flex-direction:column;align-items:center}
.k-prods img{display:block;filter:drop-shadow(0 26px 26px rgba(40,10,60,.22))}
.k-prods .n{font-weight:700;font-size:30px;color:var(--tim);margin-top:16px;white-space:nowrap}
.k-prods .dim{opacity:.38}
`;
}

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// simple markup in text: *word* = gold highlight
export const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<b style="color:#f3d48a">$1</b>');

export const FX = ['scrim', 'top', 'dim', 'stage'];
// Which product is highlighted at time t (prods block): hl = [{t, i}, ...], i = -1 = all equal
export function activeIndex(b, t) {
  let k = -1;
  for (const h of b.hl || []) if (t >= h.t) k = h.i;
  return k;
}

export function blockHtml(b, A, t = 0) {
  if (FX.includes(b.kind)) {
    const arcs = b.kind === 'stage' ? `<div class="arc" style="width:1300px;height:1300px;right:-760px;bottom:-760px;border-width:42px;border-color:#5b2a9e"></div>
<div class="arc" style="width:1130px;height:1130px;right:-675px;bottom:-675px;border-width:42px;border-color:#0e9f8e"></div>
<div class="arc" style="width:960px;height:960px;right:-590px;bottom:-590px;border-width:42px;border-color:#6b4a2a"></div>` : '';
    return `<div class="fx k-${b.kind}" data-id="${b.id}">${arcs}</div>`;
  }
  const st = `left:${b.x}px;top:${b.y}px;font-size:${b.size}px`;
  const open = `<div class="blk k-${b.kind}" data-id="${b.id}" style="${st}">`;
  switch (b.kind) {
    case 'pill': return `${open}<i>✓</i><span>${rich(b.text)}</span></div>`;
    case 'bubtim': return `${open}<b>KỸ THUẬT VIÊN TÍM</b>${rich(b.text)}</div>`;
    case 'brand': return `<div class="blk k-brand" data-id="${b.id}" style="left:${b.x}px;top:${b.y}px"><img src="${A.logo}" style="width:${b.size}px;height:${b.size}px"><div class="nm" style="font-size:${Math.round(b.size * 0.17)}px">${rich(b.text || 'THỦY SẢN TÍM')}</div><div class="sl" style="font-size:${Math.round(b.size * 0.17)}px">${rich(b.slogan ?? 'Tinh hoa sinh học · Vững vàng mùa vụ')}</div></div>`;
    case 'logo': return `<div class="blk k-logo" data-id="${b.id}" style="left:${b.x}px;top:${b.y}px"><img src="${A.logo}" style="width:${b.size}px;height:${b.size}px"></div>`;
    case 'prods': {
      const k = activeIndex(b, t);
      const items = (b.items || []).map((it, i) => `<div class="pr ${k === -1 || k === i ? '' : 'dim'}"><img src="${A[it.img]}" style="width:${Math.round(it.w * (b.size / 100) * (k === i ? 1.1 : 1))}px"><div class="n">${esc(it.name)}</div></div>`).join('');
      return `<div class="blk k-prods" data-id="${b.id}" style="left:${b.x}px;top:${b.y}px">${items}</div>`;
    }
    default: return `${open}${rich(b.text)}</div>`;
  }
}
