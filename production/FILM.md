# Film calibration (light film)

349 desktop frames (12 fps, 1920w) · 175 mobile frames (every 2nd, 960w). Beats joined with 0.4 s crossfades. No colour grade.

| Beat | Starts | Ends | Source |
|---|---|---|---|
| 1 Drop | 0.000 | 0.158 | Kling 2.6 Pro clip |
| 2 Tools | 0.158 | 0.317 | still + push-in (no credits left) |
| 3 Silk | 0.317 | 0.475 | still + slow pan |
| 4 Cut | 0.475 | 0.634 | still + push-in |
| 5 Chair | 0.634 | 0.792 | still + pull-back |
| 6 Reveal | 0.792 | 1.000 | beat-5 still push-in + brighten, dissolve to reveal still |

Beats 2–6 are camera moves on the approved stills because ElevenLabs credits ran out. Each one can be swapped for a real Kling clip:
put the new 5 s clip in production/clips-light/, re-run the master command and `python production/build_frames.py`, then update the counts in js/film.js.
Dark film backups: production/clips/, production/frames-dark/ (use GRADE=1 when rebuilding the dark version).
