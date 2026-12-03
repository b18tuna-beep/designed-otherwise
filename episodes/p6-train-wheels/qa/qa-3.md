# P6 QA 3: spot check (render-2026-12-p6-train-wheels, public 40eb849, studio ea02115)

Verdict: **FAIL (narrow)**. Six overlap defects, five of them introduced by the 1.3 to 1.5x drawing scale-up; all are coordinate nudges, no rebuild. Times are video times. Method: all 112 scene frames, 2 fps scan, full-size zooms on every suspect, envelope analysis of Take It Apart.

## Automated
checks.json unchanged and passing: -14.10 LUFS, -1.66 dBTP, no clipping, sync ok, no narration gap over 2.5 s, no music gaps or loops, 228 captions (captions.srt byte-identical to QA 2). Blank or label-only panels 1.5 s or more: none. Longest unchanged stretch 2 s. Orange only in S14 and the sting; no blue outside the sting; one arrowhead (S14).

## QA 2 items
| # | Item | Result |
| --- | --- | --- |
| 1 | S43 bracket | Drawn now ("ONE CYCLE" bracket from about 235 s). New defect: bracket line runs through its own label, and clips the stack (fix 4) |
| 2 | Labels off the subject | S14 and S101 fixed. S23 "R OUTER" still sits on the outer wheel flange (fix 3) |
| 3 | S32/S33 patch | Patch tamed and wheel uncropped. New defect: in S33 the "36,000 LB" figure is overlapped by the patch and the ring sits off the patch (fix 2) |
| 4 | S84/S89 timeline vs stack | Fixed |
| 5 | S00c blur | Improved (wheelset reads, still tight) |
| 6 | S85/S88 name cards, S75/S76/S79 | Fixed: icon moved right, S79 now shows a ghost 1 in 40 cone, S76 shows 1 in 40 gauge, S75 fills the frame |
| 7 | Caption zone | Fixed in 2D and heroes: bottom labels now at about 80 percent height, clear of the caption zone (bottom ~12 percent). Two-line labels (S41, S68, S100) also clear |

## Scaled drawings (clipping and collisions)
No drawing is clipped by the frame (S75 train enters from the left by design). Collisions from the scale-up, all in the "text over drawing" class:
- S00e (17.3 to 20.3 s): "NO SENSOR / NO MOTOR" sits on the wheelset's ground line and feet.
- S00i (32.1 to 36.3 s): "v2 BUG: THE FIX" runs into the weave wheelset.
- S48 (258.7 to 262.8 s): the rail curve crosses the descriptor "engineering professor, Karlsruhe" and "1855".
- S72 (363.9 to 367.6 s): "WICKENS" touches the frame box; the descriptor runs into it.

## Fixes (small, no rebuild)
1. S00e: raise the label above the ground line or move the wheelset up about 120 px.
2. S33 (186 to 191.7 s): move "36,000 LB / PER WHEEL" clear of the patch (left of the wheel or above the rail) and put the ring on the patch.
3. S23 (128.3 to 134.8 s): move "R OUTER" off the wheel to empty rail space, with a hairline leader.
4. S43 (235 to 238.1 s): offset "ONE CYCLE" above the bracket; keep the bracket clear of the stack.
5. S00i, S48, S72: nudge text or drawing about 80 to 120 px apart (see list above).
Re-render only these scenes (S00e, S00i, S23, S33, S43, S48, S72); the rest are proven by this pass.

## Take It Apart as one 197 s bed (93.89 to 290.85 s)
Not a loop: it plays the song once, 197 s of a 215 s track, and checks.json reports no loops. Envelope analysis: level steady (std 1.4 dB, -20 to -13 dBFS), timbre very homogeneous (mean 4 s similarity 0.91, 22 near-identical pairs spread across the track), so it is one even texture rather than a song with sections. Under ducked narration that is low risk and nobody will hear a join. It may feel monotone over 3 min 17 s for a listener who notices the bed. Acceptable, not a blocker; if Michael flags it, switch bed at the v3 card (217 s).

## Small drawings: S09, S20, S41, S73, S102
Acceptable, not blockers. Each is a real drawing of the idea (slip hatching, "?" before 1821, wheel = weave equation, stability trade-off, close icon plus wordmark), short, and carries a cue-timed change. They are the thinnest scenes, not template cards.

## Visual read
Bespoke-2D rule met; the video reads as designed, not PowerPoint, though still P4 rather than P5 in richness. Only the overlaps above stand between this and a clean cut.
