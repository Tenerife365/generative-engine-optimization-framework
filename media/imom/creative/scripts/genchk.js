const { chromium } = require('playwright'); const path = require('path');
const [, , html, out, ...only] = process.argv;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 0.5 });
  await p.goto('file://' + path.resolve(html)); await p.evaluate(() => document.fonts.ready);
  let vs = await p.evaluate(() => window.variants);
  if (only.length) vs = vs.filter(v => only.includes(v));
  for (const v of vs) {
    const tl = await p.evaluate(v => window.durations[v], v);
    const ts = [1000, 4300, 7000, tl - 7100 + 1500, tl - 1500];
    for (let i = 0; i < ts.length; i++) { await p.evaluate(([v, t]) => window.renderAt(v, t), [v, ts[i]]); await (await p.$('#stage')).screenshot({ path: `${out}/${v}_${i}.png` }); }
    process.stdout.write(v + ':' + tl + ' ');
  }
  await b.close();
})();
