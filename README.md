# Ayon-Ritu — "Against All Odds"

Interactive love-story website (static HTML/CSS/JS, no build step).

- `site/` — the website (this is the folder to publish later)
- `source-photos/` — untouched original photos (01–25; 02 and 04 are smoothed duplicates of 01 and unused)
- `tools/build_images.py` — makes web images in `site/assets/img/` from the originals (blurs background strangers in 08 and 25)
- `site/js/art.js` — all illustrations (alpana, garlands, diya, couple, palki, bird, butterfly) generated as SVG in code
- `tools/shoot.py`, `tools/sheet.py` — dev helpers for screenshots

## Run locally
```
cd site && python3 -m http.server 8765 --bind 0.0.0.0
```
Open http://localhost:8765 (phone on the same Wi-Fi: http://<computer-LAN-IP>:8765).

## Edit
- Text: `site/index.html`. Wedding date/time: `js/main.js` (search `2026-12-13`).
- Music: drop an mp3 you have the rights to at `site/assets/audio/theme.mp3`; without it a soft generated ambience plays.
- Page is `noindex` until you approve publishing.

## Status
Local only. Not deployed.
