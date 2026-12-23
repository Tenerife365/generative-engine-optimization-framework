const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [, , htmlPath, outDir, audioSrc, ...want] = process.argv;
const FPS = 24;

let TITLES={};const slug=v=>TITLES[v].replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');
async function run(page, v) {
  const dur = await page.evaluate(v => window.durations[v], v);
  const frames = Math.round(dur / 1000 * FPS), sec = dur / 1000;
  const outFile = path.join(outDir, `IMOM_${v}_${slug(v)}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', audioSrc,
    '-map', '0:v', '-map', '1:a', '-af', `afade=t=out:st=${(sec - 1.5).toFixed(2)}:d=1.5`, '-t', sec.toFixed(3),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const stage = await page.$('#stage');
  for (let i = 0; i < frames; i++) {
    await page.evaluate(([v, t]) => window.renderAt(v, t), [v, i * 1000 / FPS]);
    const buf = await stage.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
  console.log(v, frames, outFile);
}
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  await page.goto('file://' + path.resolve(htmlPath));
  await page.evaluate(() => document.fonts.ready);
  TITLES = await page.evaluate(() => Object.fromEntries(Object.entries(window.VARIANTS).map(([k, x]) => [k, x.title])));
  for (const v of want) await run(page, v);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
