# IMOM December creative batch (53 videos)

Rendered 3 Dec 2026. 53 vertical videos (1080x1920, 24 fps): 17 general V1, 10 pre-Christmas, 13 Christmas/New Year (3 Stories), 13 Christmas haiku.
The full-res MP4s were delivered in the chat session; web copies (540x960) and the player/calendar live in the canvas artifact
https://claude.ai/artifact/YVoZ3ExaM3mWUeD7vBQ7Zj (boards "Library" and "Schedule"). 

**Hard rule: no Van Gogh imagery or projections, anywhere.** The legacy renderer had VG variants; they were removed from this copy.

## Layout
- `engine/gen.html` – frame renderer for the 45 new creatives (V1 grammar: hook, pixel logo build on shot 2, VR/PR1 beat, outro logo + typewriter; haiku layer). `variants.js` holds every edit, hook, caption; `clips.js` frame counts.
- `scripts/rendergen.js` – `node rendergen.js gen.html <outDir> <audio.mp4> G01 G02 ...` (Playwright -> ffmpeg). `genchk.js` samples frames, `schedule.js` builds the CSV, `boards.js` writes the canvas boards.
- `legacy/` – renderers for V1_clean, V1b–V1e (`render3`) and X1–X3 (`xmas`).
- `schedule/IMOM_December_schedule.csv` – date, time, format, on-screen text, caption, file for all 53.
- The 5 IMOM phone clips (tree, market projection, hang, write, wish) and the interior/still assets are not in the repo; ask the team for them. `tree` shows a Grinch at reception after ~1.7 s: only use frames 1-40.

## Rebuilding assets
`engine/assets/<clip>/%04d.jpg` at 720x1280, 24 fps:
- drone clips: branch `imom-media-clips`, `media/imom/clips/*.mp4` -> `ffmpeg -i X.mp4 -vf fps=24,scale=720:1280 -q:v 3 X/%04d.jpg`
- interior + WhatsApp clips: same, from this folder (WhatsApp clips are horizontal/low-res; the renderer crops with object-position).
- Mixkit (free licence, no attribution): ids 12674, 14501, 18111, 19007, 2710, 2720, 3311, 3352, 34379, 35040, 4157, 4158, 44579, 45739, 682, 6925 from `https://assets.mixkit.co/videos/<id>/<id>-720.mp4` (or -1080); crop/offset table is in the k_* names of `variants.js` usage and the session notes.
- stills: `pr1.jpg` -> `pr1.jpg`, etc. into `engine/assets/`.

## Open items
See the handoff message; key ones: licensed music (all renders use temporary audio), PR1 photo attribution (CC BY 4.0, Wikimedia Commons: Paul Downey and Krzysztof Popławski) in captions or replace with own footage, claims to verify, calendar dates that already passed.
