# P6 QA 1: alpha cut (render-2026-12-p6-train-wheels)

Verdict: **FAIL** (visuals; sound and checks pass). Reviewed by a fresh QA pass that did not build the render. Times are video times (final cut, sting included: 36.3 to 39.5 s; scene timeline plus 3.2 s after 36.3 s). Method: 112 scene frames, 2 fps scan of the whole video (colour, motion, blank-panel detection), caption parse, spectrum analysis of the 8 music tracks from the studio library, loudness read-out. I cannot listen; sound findings are measurements, not ear checks.

## Passes
- checks.json: -14.18 LUFS, -1.87 dBTP, no clipping, sync ok, no narration gap over 2.5 s, music gaps none, 513.8 s.
- Hook: first line ends 3.46 s, next line starts 4.5 s (1.04 s beat, captions 3.71 to 4.50). Last cold-open word 34.96 s, sting 36.3 s, "Version zero" 39.66 s. Correct hand-off.
- Captions: 228, all one line, none over 42 chars, no overlaps, only gap is the sting (35.2 to 39.66).
- Spellings AAR2A, Klingel, Brunel, Redtenbacher, Stephenson, Wickens, Heumann correct in captions and on-screen text (S36, S44, S48, S53, S72, S85, S88, S91).
- Nothing static over 8 s (longest unchanged stretch 2 s in the scan). No orange/lime outside S14 (89 to 92 s) and the brand sting; no violet, no blue. Only arrowhead in S14 (but see 9).
- Music cue moves are fine: weave cue 290.85 s (294.05 s in video) is the S57 start and the v4 cue 334.31 s (337.51 s) is the S65 start; level steps are clean, narration rides over both. Wrong Turn is dark, not harsh: energy above 2 kHz about -38 dB relative to total, above 4 kHz about -54 dB, no sustained lead above 1.3 kHz. Under the Hood similar.

## Visual verdict against the bar
Does not meet it. 106 of 112 scenes are Motion Canvas templates: a card, one or two outlines, a small centred label, long dark stretches. It reads as fancy PowerPoint, not as P5-style bespoke art. The three 3D heroes are the only scenes with depth, and they are the weakest framed. Michael's rejection reason applies. Scenes that fall short, worst first:
- Pure label-on-void slides: S09, S20, S27, S31, S34, S39, S41, S45, S46, S51, S53, S55, S63, S73, S75, S78, S79, S88, S94 (a card, an outline, a one-line caption; most of them nothing moving for 3 to 7 s).
- Number/diagram scenes with no mechanism on screen: S28 to S31 (3 FT / 5 FT / 1 KM / 7 MM / 0.69 MM are a rectangle, a ruler and a lone arc; the radius gap is never visualised), S60, S61, S74 to S76 (1 in 20 / 1 in 40 / Shinkansen are two dots on a line and a trapezoid).
- Timeline scenes S44, S47, S52, S58, S84, S89: dots on a line; the name cards (S36, S44, S48, S53, S72, S85) are plain bold text with nothing about the person or the idea.
- Hook S00a, S00b, S00d to S00h: first line is a box with a notch and an X (0 to 3.5 s), then a floating wheelset not on a rail (4.5 to 8 s). The strongest 35 seconds of the video is the plainest.

## Fixes (numbered, worst first)
1. **Visual quality, whole 2D set (about 80 scenes).** Rebuild to the P5 standard: bespoke drawn art per beat, not label templates. Priority order: hook S00a to S00i (0 to 36 s), worked example S27 to S31 (about 161 to 176 s, show the two radii and the 0.69 mm gap as a drawing to scale), weave maths S54 to S59 (about 283 to 307 s), v4 bargain S66 to S79 (337 to 395 s), v5 wear S81 to S93. Michael sees this at checkpoint 4 and will reject it as is.
2. **Hook blank at 27.5 to 29.0 s and S00h (27.3 to 32.1 s).** "So today, the wheel's patch notes. Six versions." plays over an empty screen until the words land; put the six tags on the first word. Also at 4.5 to 8 s the wheelset is not on or near its rail arc (S00b); put it on the rails.
3. **H3 hub artefact, S14 (88.6 to 92.5 s), S32 to S33 (about 182 to 191 s).** Black pinched star at the hub centre where the spokes meet; fill the hub, add an axle cap. The wheel is flat blue-grey, no chalk edge; the cone and the coin patch are not readable. The contact ellipse in S32/S33 is a tiny ring at the lower-left rim, not on the tread under the wheel.
4. **S14 heat glow and arrow.** The orange disc sits on the rail in front of the wheel, not at the flange/rail contact (inner flange is hidden). The arrow starts off the glow and points at it from empty space (89.2 s). Tie the glow to the contact point, make the glow lamp-soft rather than a flat disc, and drop the "HEAT" and "HEAT NOISE" stacked labels to one. The three squeal dashes sit on the wheel face; move them beside the rub.
5. **Wheelset small in frame, H1 and H2.** Wheelset about 7 to 12 percent of frame width (S22, S23, S25 at 138 to 150 s; S42 at 227 to 235 s). Push in so the wheelset is at least a quarter of the width; R OUTER (S22/S23, right side) overlaps the rail and wheel and the same words repeat in the bottom caption (S23). There is no visible 50x shift against the ghost.
6. **S95 card layout (470.5 to 472.9 s).** The tag stack overlaps the card's top-left corner and its top row is cut off; the card shows only the title, no rows (the six tags and the notes never build in its 2.4 s). The stack must collapse into the card, or sit clear of it. Stack label also reads "v4 COMPROMISE TAPER" but earlier tags read "v4 COMPROMISE"; one name only.
7. **S103 end card (about 510 to 513.8 s).** The "Designed Otherwise" wordmark collides with the top edges of the two end-screen boxes. Move the wordmark above the boxes and align the boxes to YouTube end-screen element positions.
8. **Blank or text-only panels at or over 1.5 s** (quality bar): S45 about 248 to 250.5 s (2.5 s blank, then text), S74 about 377 to 379 s (2 s), S30 178.5 s, S53 275 s (KLINGEL card empty until the name), S78 394 s. Add something on the first words.
9. **S62 (about 319 to 325 s): chevrons above the coach read as arrowheads.** Brief says no arrows; use short zig-zag jiggle lines. This breaks "single arrowhead".
10. **S44 (about 257 s): the timeline "1821" label collides with the version stack ("v0 CYLINDER"); same crowding in S91 where the AAR1B bar sits under the stack.** Keep content outside the top-left 96 px margin plus stack height.
11. **Music (needs a human ear, I measured only).** Dreamscape, the hook bed (0 to 36 s) is the brightest track: energy above 2 kHz about -12 dB, sustained tonal peaks near 2.3 to 3.7 kHz (a bell, chime or glass pad). Listen at 0 to 10 s and 25 to 35 s for a high-pitched or glassy tone. The Click (v5, 398 to 470 s) is also bright, about -18 dB above 2 kHz. Wrong Turn (294 to 337 s) measures fine, no harsh top end or high lead; still listen once.
12. Captions are SRT only; bottom labels sit at the same height as YouTube's caption area. Confirm in the player at 8:00 and 10:00 that captions do not cover labels.

## Listen list for Michael
0 to 10 s and 25 to 35 s (hook bed), 294 s and 337 s (cue changes), 398 to 410 s (The Click), 39.66 s ("Version zero"), 436 s ("A A R two A"), 275 s ("Klingel"), 202 s ("Brunel").

## Re-check after fixes
Re-render, compare against this cut frame by frame at 96x54 greyscale, rescan blank panels and colour, rewrite as qa-2.md.
