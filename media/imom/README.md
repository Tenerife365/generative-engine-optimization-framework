# IMOM reel clips

34 clips (3–4 s, H.264 CRF 20, no audio, original orientation) cut from the 92 source videos in `D:/IMOM/Social Media` (drone footage, batches 01–04, Nov 2026).

- `clips/` – exported clips; `sheets/` – one contact sheet per clip (1 frame every 0.5 s)
- `clips.json` – one entry per clip (source, in-point, theme, orientation, etc.)
- `source_inventory.json` – all 92 scanned source files with duration, resolution and fps

## Coverage gaps
The source footage contains **no** interior/interactive-room, VR headset, building entrance/exterior, Christmas or people shots, so those themes have no clips and `has_people_from_behind` is false everywhere.
Themes present: `funchal_port_cruise` (16), `storm_coast` (7), `coast_waterfalls` (4), `hall_film_landscape` (7).

No Van Gogh imagery appears in any source file. No clip contains baked-in text or logos.
Files in `_withdrawn_seam/` folders were scanned but not used.
