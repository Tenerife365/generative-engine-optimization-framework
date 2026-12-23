// Builds the December posting plan for all creatives. Usage: node schedule.js <variants.js> <outDir>
const fs = require('fs'); const path = require('path');
const [, , vfile, outDir] = process.argv;
global.window = {}; require(path.resolve(vfile));
const V = window.VARIANTS;
const EXTRA = {
  V1_clean: { cat: 'G', title: 'A port day, slowed down', file: 'IMOM_Reel_3dec_V1_clean.mp4', hook: 'YOUR SHIP LEAVES AT 4:30 / WE ARE 10 MINUTES AWAY', caption: 'A port day, slowed down. Rooms of projected and interactive art, and PR1 in VR, a short walk from the cruise terminal.' },
  V1b: { cat: 'G', title: 'Night port', file: 'IMOM_Reel_3dec_V1b_nightport.mp4', hook: 'DOCKED IN FUNCHAL? / WE ARE 10 MINUTES AWAY', caption: 'Docked in Funchal? The island, from the sea to the peaks, is a short walk from the pier.' },
  V1c: { cat: 'G', title: 'Storm day', file: 'IMOM_Reel_3dec_V1c_stormday.mp4', hook: 'RAIN ON THE NORTH COAST? / SPEND THE HOUR INDOORS', caption: 'Rough sea on the north coast? Spend the hour indoors, on top of the island.' },
  V1d: { cat: 'G', title: 'Above the clouds', file: 'IMOM_Reel_3dec_V1d_aboveclouds.mp4', hook: 'PR1 AT SUNRISE / WITHOUT THE 4AM ALARM', caption: 'PR1 at sunrise, minus the 4am alarm.' },
  V1e: { cat: 'G', title: 'The island from above', file: 'IMOM_Reel_3dec_V1e_islandfromabove.mp4', hook: 'THE ISLAND IN ONE HOUR / NO HIKING BOOTS NEEDED', caption: 'The whole island in one hour. Leave the hiking boots at the hotel.' },
  X1: { cat: 'C', title: 'The wish tree', file: 'IMOM_Xmas_X1_wishtree.mp4', hook: 'WHAT WOULD YOU WRITE? / THE WISH TREE IS UP', caption: 'The wish tree is up at IMOM. Write one, hang it, then step into the lights.' },
  X2: { cat: 'C', title: 'Snow, indoors', file: 'IMOM_Xmas_X2_snowindoors.mp4', hook: 'NO SNOW IN MADEIRA? / WE PROJECTED SOME', caption: 'No snow in Madeira? We projected some. The wish tree is up too.' },
  X3: { cat: 'C', title: 'Story · The wish tree is up', file: 'IMOM_Xmas_X3_story.mp4', story: true, hook: 'THE WISH TREE IS UP', caption: 'Story. The wish tree is up.' }
};
const slug = t => t.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
const ALL = {};
for (const [k, x] of Object.entries(V)) ALL[k] = { id: k, cat: x.cat, title: x.title, file: `IMOM_${k}_${slug(x.title)}.mp4`, story: !!x.story,
  hook: x.haiku ? x.haiku.join(' / ') : (x.hook || []).filter(Boolean).join(' / '), caption: x.caption };
for (const [k, x] of Object.entries(EXTRA)) ALL[k] = Object.assign({ id: k, story: false }, x);

// date -> [[time, id], ...]
const PLAN = [
  ['2026-12-04', [['12:30', 'X3'], ['18:30', 'P06']]],
  ['2026-12-05', [['12:30', 'H13'], ['18:30', 'G01']]],
  ['2026-12-06', [['12:30', 'G03'], ['18:30', 'X1']]],
  ['2026-12-07', [['12:30', 'H03'], ['18:30', 'V1_clean']]],
  ['2026-12-08', [['12:30', 'G04'], ['18:30', 'P01']]],
  ['2026-12-09', [['12:30', 'H12'], ['18:30', 'G06']]],
  ['2026-12-10', [['12:30', 'G02'], ['18:30', 'P05']]],
  ['2026-12-11', [['12:30', 'H04'], ['18:30', 'V1b']]],
  ['2026-12-12', [['12:30', 'G08'], ['18:30', 'X2']]],
  ['2026-12-13', [['12:30', 'H05'], ['18:30', 'G07']]],
  ['2026-12-14', [['12:30', 'G11'], ['18:30', 'P02']]],
  ['2026-12-15', [['12:30', 'C08'], ['18:30', 'P04']]],
  ['2026-12-16', [['12:30', 'H06'], ['18:30', 'G09']]],
  ['2026-12-17', [['12:30', 'G10'], ['18:30', 'P03']]],
  ['2026-12-18', [['12:30', 'H08'], ['18:30', 'P07']]],
  ['2026-12-19', [['12:30', 'V1e'], ['18:30', 'P09']]],
  ['2026-12-20', [['12:30', 'V1c'], ['18:30', 'P10']]],
  ['2026-12-21', [['12:30', 'H02'], ['18:30', 'P08']]],
  ['2026-12-22', [['18:30', 'C04']]],
  ['2026-12-23', [['12:30', 'H01'], ['18:30', 'C01']]],
  ['2026-12-24', [['12:30', 'C03'], ['18:30', 'C05']]],
  ['2026-12-25', [['09:30', 'C10'], ['18:30', 'C02']]],
  ['2026-12-26', [['18:30', 'C07']]],
  ['2026-12-27', [['12:30', 'H10'], ['18:30', 'G05']]],
  ['2026-12-28', [['18:30', 'V1d']]],
  ['2026-12-29', [['12:30', 'H09'], ['18:30', 'C06']]],
  ['2026-12-30', [['18:30', 'C09']]],
  ['2026-12-31', [['12:30', 'G12'], ['18:30', 'H07']]],
  ['2027-01-01', [['18:30', 'H11']]]
];
const CATN = { G: 'General (V1)', P: 'Pre-Christmas', C: 'Christmas', H: 'Christmas haiku' };
const rows = []; const used = new Set();
for (const [d, slots] of PLAN) for (const [time, id] of slots) {
  const x = ALL[id]; if (!x) throw new Error('unknown ' + id); if (used.has(id)) throw new Error('dup ' + id); used.add(id);
  const day = new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
  rows.push({ date: d, day, time, id, format: x.story ? 'Story' : 'Reel', category: CATN[x.cat], title: x.title, onscreen: x.hook, caption: x.caption, file: x.file });
}
const missing = Object.keys(ALL).filter(k => !used.has(k));
if (missing.length) throw new Error('unscheduled ' + missing.join(','));
const esc = s => '"' + String(s).replace(/"/g, '""') + '"';
const cols = ['date', 'day', 'time', 'id', 'format', 'category', 'title', 'onscreen', 'caption', 'file'];
fs.writeFileSync(path.join(outDir, 'IMOM_December_schedule.csv'), cols.join(',') + '\n' + rows.map(r => cols.map(c => esc(r[c])).join(',')).join('\n') + '\n');
fs.writeFileSync(path.join(outDir, 'schedule.json'), JSON.stringify(rows, null, 1));
console.log(rows.length, 'posts,', Object.keys(ALL).length, 'creatives');
