// Remove product-photo background with BiRefNet in ComfyUI (127.0.0.1:8188). node cutout.mjs a.png b.png ...  -> <name>-cut.png (RGBA)
import fs from 'node:fs';
const API = 'http://127.0.0.1:8188', OUT = 'D:/ComfyUI (1)/ComfyUI/output';
for (const f of process.argv.slice(2)) {
  const fd = new FormData(); fd.append('image', new Blob([fs.readFileSync(f)]), f); fd.append('overwrite', 'true');
  const up = await (await fetch(`${API}/upload/image`, { method: 'POST', body: fd })).json();
  const prefix = 'cutout/' + f.replace(/\.png$/, '');
  const prompt = {
    1: { class_type: 'LoadImage', inputs: { image: up.name } },
    2: { class_type: 'LoadBackgroundRemovalModel', inputs: { bg_removal_name: 'birefnet.safetensors' } },
    3: { class_type: 'RemoveBackground', inputs: { bg_removal_model: ['2', 0], image: ['1', 0] } },
    6: { class_type: 'InvertMask', inputs: { mask: ['3', 0] } },
    4: { class_type: 'JoinImageWithAlpha', inputs: { image: ['1', 0], alpha: ['6', 0] } },
    5: { class_type: 'SaveImage', inputs: { images: ['4', 0], filename_prefix: prefix } },
  };
  const { prompt_id, error, node_errors } = await (await fetch(`${API}/prompt`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt }) })).json();
  if (!prompt_id) { console.log('ERR', JSON.stringify(error || node_errors)); continue; }
  let h; for (;;) { h = (await (await fetch(`${API}/history/${prompt_id}`)).json())[prompt_id]; if (h?.status?.completed || h?.status?.status_str === 'error') break; await new Promise((r) => setTimeout(r, 500)); }
  const img = Object.values(h.outputs)[0]?.images?.[0];
  if (!img) { console.log('ERR', f, JSON.stringify(h.status)); continue; }
  fs.copyFileSync(`${OUT}/${img.subfolder}/${img.filename}`, f.replace(/\.png$/, '-cut.png'));
  console.log('ok', f);
}
