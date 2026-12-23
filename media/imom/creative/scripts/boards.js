// Writes Library.dc.html (player + filterable grid) and Schedule.dc.html (calendar) from schedule.json and blobs.json.
// Usage: node boards.js <schedule.json> <blobs.json> <projectDir>
const fs = require('fs'); const path = require('path');
const [, , schedFile, blobFile, proj] = process.argv;
const rows = JSON.parse(fs.readFileSync(schedFile, 'utf8'));
const blobs = JSON.parse(fs.readFileSync(blobFile, 'utf8')); // file -> {video, poster}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CATK = { 'General (V1)': 'G', 'Pre-Christmas': 'P', 'Christmas': 'C', 'Christmas haiku': 'H' };
const data = rows.map(r => ({
  id: r.id, k: CATK[r.category], cat: r.category, title: r.title, when: `${r.day} ${r.date.slice(8)}.${r.date.slice(5, 7)} · ${r.time}`, format: r.format,
  hook: r.onscreen, caption: r.caption, src: '/_blob/' + blobs[r.file].video, poster: '/_blob/' + blobs[r.file].poster
}));
const head = (title, w, h) => `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Silkscreen&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
video{display:block;background:#000}
</style>
</helmet>`;

// ---------- Library ----------
const lib = `${head('IMOM December creative library')}
<div style="width: 1900px; height: 1180px; box-sizing: border-box; padding: 44px 52px; background: #000000; color: #FFFFFF; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; gap: 24px">

<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px">
<div style="font-family: Silkscreen, monospace; font-size: 12px; letter-spacing: 0.06em; color: #8C8C8C">BIBLIOTECĂ · DECEMBRIE 2026 · ${data.length} CREATIVES · FĂRĂ VAN GOGH</div>
<h1 style="margin: 0; font-size: 38px; font-weight: 600; line-height: 1.05; letter-spacing: -0.01em">Toate creative-urile, în ordinea din calendar</h1>
</div>
<div style="display: flex; gap: 6px" role="group" aria-label="Categorie">
<sc-for list="{{ tabs }}" as="b" hint-placeholder-count="5">
<button type="button" onClick="{{ b.pick }}" aria-pressed="{{ b.pressed }}" style="min-height: 44px; padding: 0 16px; border: 1px solid #3A3A3A; font-family: Silkscreen, monospace; font-size: 12px; cursor: pointer; {{ b.style }}">{{ b.label }}</button>
</sc-for>
</div>
</div>

<div style="display: flex; gap: 40px; align-items: flex-start; min-height: 0">
<div style="width: 360px; flex: none; display: flex; flex-direction: column; gap: 14px">
<video src="{{ cur.src }}" poster="{{ cur.poster }}" controls playsinline loop preload="metadata" aria-label="{{ cur.title }}" style="width: 360px; height: 640px"></video>
<span style="font-family: Silkscreen, monospace; font-size: 12px; color: #00FF00">{{ cur.id }} · {{ cur.cat }} · {{ cur.format }}</span>
<span style="font-size: 22px; font-weight: 600; line-height: 1.2">{{ cur.title }}</span>
<span style="font-family: Silkscreen, monospace; font-size: 12px; color: #FFFFFF">{{ cur.when }}</span>
<span style="font-size: 13px; line-height: 1.45; color: #BDBDBD">Pe ecran: {{ cur.hook }}</span>
<div style="padding: 12px 14px; border: 1px solid #2A2A2A; font-size: 13px; line-height: 1.5; color: #D6D6D6">{{ cur.caption }}</div>
</div>

<div style="flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(11, 1fr); gap: 12px 10px; align-content: start">
<sc-for list="{{ items }}" as="it" hint-placeholder-count="53">
<button type="button" onClick="{{ it.pick }}" aria-pressed="{{ it.pressed }}" aria-label="{{ it.title }}" style="padding: 0; border: none; background: none; color: #FFFFFF; text-align: left; cursor: pointer; display: flex; flex-direction: column; gap: 5px; font-family: Inter, system-ui, sans-serif">
<img src="{{ it.poster }}" alt="" style="width: 100%; aspect-ratio: 9 / 16; object-fit: cover; display: block; {{ it.ring }}">
<span style="font-family: Silkscreen, monospace; font-size: 10px; color: {{ it.col }}">{{ it.id }} · {{ it.short }}</span>
</button>
</sc-for>
</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1900,"height":1180}}'>
class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const D = ${JSON.stringify(data)};
    const COL = { G: '#FFFFFF', P: '#FFE14D', C: '#FF7AB8', H: '#00FF00' };
    const f = st.f || 'ALL';
    const list = D.filter((x) => f === 'ALL' || x.k === f);
    const cur = D.find((x) => x.id === st.id) || list[0] || D[0];
    const T = [['ALL', 'TOATE ' + D.length], ['G', 'GENERAL'], ['P', 'PRE-CRĂCIUN'], ['C', 'CRĂCIUN'], ['H', 'HAIKU']];
    return {
      cur,
      tabs: T.map(([k, l]) => ({ label: k === 'ALL' ? l : l + ' ' + D.filter((x) => x.k === k).length, pressed: f === k ? 'true' : 'false',
        style: f === k ? 'background: #00FF00; color: #000000;' : 'background: #000000; color: #FFFFFF;', pick: () => this.setState({ f: k }) })),
      items: list.map((x) => ({ id: x.id, title: x.title, poster: x.poster, short: x.when.split(' · ')[0], col: COL[x.k],
        pressed: x.id === cur.id ? 'true' : 'false', ring: x.id === cur.id ? 'outline: 2px solid #00FF00; outline-offset: 2px;' : '',
        pick: () => this.setState({ id: x.id }) }))
    };
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(proj, 'Library.dc.html'), lib);

// ---------- Schedule calendar ----------
const byDate = {};
rows.forEach(r => (byDate[r.date] = byDate[r.date] || []).push(r));
const COL = { G: '#FFFFFF', P: '#FFE14D', C: '#FF7AB8', H: '#00FF00' };
const start = new Date('2026-11-30T12:00:00Z'); // Monday
const cells = [];
for (let i = 0; i < 35; i++) {
  const d = new Date(start.getTime() + i * 86400000); const iso = d.toISOString().slice(0, 10);
  const posts = byDate[iso] || [];
  const inRange = iso >= '2026-12-04' && iso <= '2027-01-01';
  cells.push(`<div style="min-height: 150px; box-sizing: border-box; padding: 10px 12px; border: 1px solid ${inRange ? '#2A2A2A' : '#141414'}; display: flex; flex-direction: column; gap: 8px; background: ${iso === '2026-12-25' ? '#0B1A0B' : '#000000'}">
<span style="font-family: Silkscreen, monospace; font-size: 12px; color: ${inRange ? '#FFFFFF' : '#444444'}">${d.getUTCDate()}${d.getUTCDate() === 1 ? (d.getUTCMonth() === 0 ? ' IAN' : ' DEC') : ''}</span>
${posts.map(p => `<div style="display: flex; flex-direction: column; gap: 2px; border-left: 3px solid ${COL[CATK[p.category]]}; padding-left: 8px"><span style="font-family: Silkscreen, monospace; font-size: 10px; color: #8C8C8C">${p.time} · ${p.format.toUpperCase()} · ${p.id}</span><span style="font-size: 13px; line-height: 1.3; color: #E6E6E6">${esc(p.title)}</span></div>`).join('\n')}
</div>`);
}
const legend = [['G', 'General V1'], ['P', 'Pre-Crăciun'], ['C', 'Crăciun'], ['H', 'Haiku']].map(([k, l]) => `<span style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #BDBDBD"><span style="width: 12px; height: 12px; background: ${COL[k]}"></span>${l} · ${rows.filter(r => CATK[r.category] === k).length}</span>`).join('\n');
const cal = `${head('IMOM December posting calendar')}
<div style="width: 1900px; height: 1180px; box-sizing: border-box; padding: 44px 52px; background: #000000; color: #FFFFFF; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; gap: 22px">
<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px">
<div style="font-family: Silkscreen, monospace; font-size: 12px; letter-spacing: 0.06em; color: #8C8C8C">CALENDAR · 4 DEC 2026 – 1 IAN 2027 · ${rows.length} POSTĂRI</div>
<h1 style="margin: 0; font-size: 38px; font-weight: 600; line-height: 1.05; letter-spacing: -0.01em">Plan de postare, decembrie</h1>
</div>
<div style="display: flex; gap: 22px">${legend}</div>
</div>
<div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px">
${['LUN', 'MAR', 'MIE', 'JOI', 'VIN', 'SÂM', 'DUM'].map(d => `<span style="font-family: Silkscreen, monospace; font-size: 12px; color: #8C8C8C; padding: 0 12px">${d}</span>`).join('\n')}
${cells.join('\n')}
</div>
<p style="margin: 0; font-size: 13px; line-height: 1.5; color: #8C8C8C">Ore propuse: 12:30 și 18:30 (25 dec: story la 9:30). Fișierul CSV cu caption-uri e atașat în chat, gata de importat în tool-ul de scheduling. Audio temporar pe toate; înainte de publicare se pune muzică licențiată.</p>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1900,"height":1180}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(proj, 'Schedule.dc.html'), cal);
console.log('boards written', data.length);
