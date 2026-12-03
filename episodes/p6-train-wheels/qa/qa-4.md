# P6 QA 4: overlap re-check (render-2026-12-p6-train-wheels, public c14e017, studio 13e22c4)

Verdict: **PASS**. All seven QA 3 overlaps are cleared; nothing new collides in those scenes.

## Checked on the new video.mp4 (two frames per scene, full-size zoom where needed)
| Scene | Result |
| --- | --- |
| S00e (17.3 to 20.3 s) | "NO SENSOR / NO MOTOR" now clear below the ground line and feet. Clear |
| S00i (32.1 to 36.3 s) | "v1 FIX: LIP" and "v2 BUG: THE FIX" sit right of the drawings with a gap; wheelset clear. Clear |
| S23 (128.3 to 134.8 s) | "R OUTER" / "R INNER" moved to empty frame at lower right; off the wheel. Clear |
| S33 (186 to 191.7 s) | "36,000 LB / PER WHEEL" left of the wheel, fully legible; ring now sits on the patch. Clear |
| S43 (235 to 238.1 s) | "ONE CYCLE" above the bracket, no longer struck through, stack clear. Note (non-blocking): the bracket's right end passes behind the top of the upper wheel by about 10 px; raise the bracket about 20 px at the next touch |
| S48 (258.7 to 262.8 s) | Name, descriptor and 1855 clear of the rail curve (curve moved to lower left). Clear |
| S72 (363.9 to 367.6 s) | WICKENS and descriptor clear of the frame box. Clear |

## checks.json
Unchanged and passing: -14.10 LUFS, -1.66 dBTP, no clipping, sync ok, no narration gap over 2.5 s, no music gaps or loops, 513.8 s, 228 captions (captions.srt byte-identical to QA 3). Earlier-pass results stand (no blank panels, orange only in S14 and the sting, one arrowhead, labels at 80 percent height).

## Status
No open blockers. Remaining human items for Michael: the listen list in qa-2.md and the optional S43 bracket nudge.
