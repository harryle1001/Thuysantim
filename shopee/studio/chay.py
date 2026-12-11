# Chạy cả bộ: python shopee/studio/chay.py [slug,...]  -> shopee/studio/xuat/<ma>-<slug>-<quy>.jpg
import json, subprocess, sys, os
D = 'shopee/studio'; cfg = json.load(open(f'{D}/san-pham.json', encoding='utf-8'))
GIAM42 = set(cfg.get('giam42', []))
chi = set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None
os.makedirs(f'{D}/xuat', exist_ok=True); os.makedirs(f'{D}/canh', exist_ok=True)
env = dict(os.environ, PLAYWRIGHT_BROWSERS_PATH=r'E:\ai-cache\ms-playwright')
for p in cfg['ds']:
    if chi and p['slug'] not in chi: continue
    if p['nen'] == 'q3': continue  # chai: làm khi có nền bục trống
    canh = f"{D}/canh/{p['slug']}.png"
    k = cfg['khung'][p['nen']]
    subprocess.run(['python', f'{D}/ghep.py', f"{D}/nen/{p['nen']}.png", f"nhan/out/{p['slug']}-{p['decal']}-truoc.png", *map(str, k), canh, '850', '850', '46', *map(str, cfg['than'][p['nen']])], check=True)
    o = dict(ten=p['ten'], phu=p['phu'], quy=p['quy'], giam=42 if p['slug'] in GIAM42 else 33)
    ra = f"{D}/xuat/{p['ma']}-{p['slug']}-{p['quy'].lower().replace(' ', '')}.jpg"
    subprocess.run(['node', f'{D}/render.mjs', canh, ra, json.dumps(o, ensure_ascii=False)], check=True, env=env)
