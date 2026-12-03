# P6 QA 2: re-assembled alpha (render-2026-12-p6-train-wheels, public f91a25c + bc03bf6, studio ffd702b)

Verdict: **PASS with required fixes** (7 small fixes below; none needs a rebuild; spot-check in QA 3, no full pass). Times are video times (sting 36.3 to 39.5 s; scene timeline plus 3.2 s after 36.3 s). Method as QA 1: all 112 scene frames, 2 fps scan of the whole video (colour, blank panels, static runs), hook frame-by-frame, hero close-ups, spectrum and envelope analysis of the music against the studio library. I cannot listen; sound findings are measurements.

## Automated
checks.json: -14.10 LUFS, -1.66 dBTP, no clipping, sync ok, no narration gap over 2.5 s, no music gaps or loops, 513.8 s, 228 captions. All pass. Blank or label-only panels of 1.5 s or more: none (QA 1 found six). Longest unchanged stretch 2 s. Orange only in S14 (89 to 92 s) and the sting; no violet, no blue outside the sting. Arrowheads: the S14 heat arrow only.

## QA 1 items re-checked
| # | Item | Result |
| --- | --- | --- |
| 1 | Bespoke 2D | Fixed in most scenes (see judgement below) |
| 2 | Hook blank 27.5 to 29 s, floating wheelset | Fixed. Six version tags with icons build from 27 s; wheelset sits on a drawn rail at 4.7 s |
| 3 | H3 hub artefact | Fixed (hub cap). New problem: S32/S33 contact patch is a blown-out white blob, the cone and tread are not readable (see fix 3) |
| 4 | S14 heat glow and arrow | Mostly fixed: glow now sits at the flange/rail contact with a soft bloom, one arrow, squeal dashes beside the rub. The "HEAT" label and the arrow tip sit on the wheel face (fix 2) |
| 5 | Wheelset small, H1/H2 | Fixed (wheelset well over 30 percent of the frame in S22, S25, S42, S43). R OUTER label now sits on the wheel (fix 2) |
| 6 | S95 card | Fixed. Card is clear of the stack, six rows build (2 rows at 470.5 s, all six by 472.5 s) |
| 7 | S103 wordmark | Fixed, wordmark above the two end-screen boxes |
| 8 | Blank panels | Fixed (none) |
| 9 | S62 chevrons | Fixed, jiggle lines |
| 10 | S44/S91 stack collisions | S44 and S91 fixed. Same collision still in S84 and S89 (fix 4) |
| 11 | Music | See music section |
| 12 | Captions vs bottom labels | Still open, needs a decision (fix 7) |

## Visual judgement against the new bespoke-2D rule
Substantially passes. The 2D scenes are now drawings of the mechanism: rail plan with sleepers and a real curve (S04 to S06, S13, S21, S48 to S51, S96), wheel profile on the rail with a 1 in 20 run/rise gauge (S17, S18), tread with the contact dot (all cone scenes), 1 mm ruler with the radius gap (S30, S31), weave traces with the wheelset riding the line (S46, S53 to S57, S59, S60), seesaw with taper gauge (S66 to S69), wear morph with the hollow tread and steeper-cone dashes (S81 to S87, S92), release-notes table (S95), and the hook (S00a to S00i) now tells the story in pictures. It no longer reads as PowerPoint.
It is not P5 level. Still weak, honestly: many scenes are one small drawing floating in a large dark frame, and several rely on a bottom caption to carry the meaning. Scenes that fall short of "built up and moved on the cue words": S76 and S79 (the same static cone, two scenes, 5 to 6 s each), S75 (cropped Shinkansen silhouette at the top, two thirds of the frame empty), S09, S20, S41, S73 (small diagrams with a caption), S36, S44, S48, S53, S72, S85, S88 (name card = bold name, tiny icon, no mechanism; acceptable by the brief's "name cards only" but the plainest scenes left), S102 (icon plus wordmark).

## Hook
First line 0 to 3.46 s over a drawn tread with the lip struck through at about 3.3 s. 1.04 s beat (captions 3.71 to 4.50). "Not on most bends" lands over a wheelset on a rail with the curve ahead. Cold open pays off in pictures (weave trace and SPEED bar at 24 to 27 s, tags at 29 to 32 s). Sting at 36.3 s, "Version zero" at 39.66 s. One weak spot: the H1 shot at 8.7 to 11.8 s (S00c) is a very tight, soft, motion-blurred crop of the wheelset; it reads as a smear. Pull back slightly or sharpen (fix 5).

## Music swaps
- Long Exposure as hook bed: **it does not play twice.** Public audio/music.json now has Long Exposure at 0 only; the v3 history bed is Take It Apart running 93.89 to 290.85 s (197 s of a 215 s track, no loop). Envelope correlation against the final mix agrees: 230 to 280 s matches Take It Apart (+0.16) and not Long Exposure (-0.11); 5 to 30 s matches Long Exposure (+0.39) and not Dreamscape (+0.04). Caution: Take It Apart now carries 3 minutes 17 s as one bed (v2 and v3), so watch for fatigue; consider a switch at the v3 card (217 s) to a track not used elsewhere. The studio job file jobs/2026-12-p6-train-wheels/music.json is stale (still lists Dreamscape, Long Exposure at 217.6, The Click): update it so the record matches the render.
- Hook bed is now dark and warm (above 2 kHz about -38 dB relative, few tonal peaks): fixes my QA 1 worry about Dreamscape's bell tones.
- Kitchen Table Hymn replacing The Click: measures fine (about -33 dB above 2 kHz, sustained tone near 1.6 kHz, no harsh top end). It was P5's bed at 365 to 445 s, so a viewer who watched P5 will hear the same piece at the v5 chapter. Not a defect inside this video; if the lineup wants distinct beds per episode, use Loose Thread or The Penny Drops (unused in P5 and P6).
- Wrong Turn 294 to 337 s unchanged and measured dark and fine; one human listen still advised.

## Required fixes
1. **S43 (about 235 to 238 s):** the wavelength bracket over one cycle is still not drawn on the frozen H2 shot (cue at 1.47 s into the scene, 233.3 + 3.2 s). Draw it on the cue, chalk, no arrowheads, label the cycle.
2. **Labels on the subject (quality bar):** S14 "HEAT" and arrow tip sit on the wheel face (about 87 to 92 s); S23 "R OUTER" sits on the outer wheel (about 128 to 131 s). Move to empty rail or sleeper space with a hairline leader. S101 (500 to 505 s): the version stack overlaps the hero; move the stack off the picture or fade it.
3. **S32/S33 contact patch (about 182 to 191 s):** blown-out white blob with no readable ellipse or tread. Lower the emission so the patch reads as a coin-sized ellipse on the tread, with the cone edge visible. The wheel is also cropped at the top of the frame in S14, S32, S33; pull back about 10 percent.
4. **S84 (about 419 s) and S89 (about 438 s):** the first timeline icon overlaps the "v0 CYLINDER" stack row. Shift the timeline down about 60 px or start it right of the stack.
5. **S00c (8.7 to 11.8 s):** soft, blurred, over-cropped H1 clip. Reframe or sharpen so the two wheels and rails read at hook speed.
6. **S85 and S88 name cards (about 419 to 431 s and 441 to 447 s):** the descriptor line ends exactly at the wheel icon's ground line (S85 "German engineering professor", S88 "main freight wheel, North America"). Not overlapping but touching; move the icon about 60 px right or the text left. Also thin scenes S76/S79 and S75 (above): give one of the two cone scenes a change (for example the 1 in 40 cone drawn over it) and fill S75's frame.
7. **Captions vs bottom labels:** captions are SRT only, bottom labels sit near y 990 px of 1080 (about 92 percent), in YouTube's caption zone. With captions on they will overlap in about 60 scenes. Decision for the showrunner: raise bottom labels to about 80 percent height, or accept and rely on captions being optional. Recommend raising; it is a one-constant change in the label component if the labels share one.

## Listen list for Michael
0 to 10 s (new hook bed), 294 s and 337 s (cue changes), 398 to 410 s (Kitchen Table Hymn, P5 repeat), 39.66 s ("Version zero"), 436 s ("A A R two A"), 275 s ("Klingel"), 202 s ("Brunel").

## Next
Apply fixes 1 to 6 (7 on decision), re-render only the affected scenes, QA 3 spot check at 96x54 greyscale against this cut to prove untouched scenes unchanged.
