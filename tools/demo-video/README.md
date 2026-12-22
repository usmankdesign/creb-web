# Demo videos

The platform videos (/see-a-demo/library) and the tour's "Watch video" mode are recorded from the live interactive tour on staging, so they always match it.

1. `python3 rec.py web mobile` records every tour step (web 1920x1080 at 2x, mobile 1080x1920) into `rec/`.
2. `python3 cards.py cards` renders the logo intro and the title cards from the site's own design system (stripes hero, `t-eyebrow`, `t-display`, `t-lead`).
3. `python3 compose.py onboarding_web invest_web withdraw_web onboarding_mobile invest_mobile withdraw_mobile full_web` builds each video: logo intro, title card with the intro voice-over, then each step with its voice clip from `assets/demo/tour/voice/`, crossfaded. Writes `out/meta.json` (durations, chapter starts).
4. `python3 thumbs.py` writes the library thumbnails (web screen card + phone mockup on stone, dark overlay, play button; no titles, lengths or pills). Tour posters are the title cards (`cards/<part>_<view>.png` saved as JPEG).
5. Upload to Wistia (folder "CREB See a Demo"), put the IDs in `src/config.js`, copy `meta.json` into `tour.json` videoMeta and the library chapters.
