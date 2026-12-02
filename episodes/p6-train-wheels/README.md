# P6: Cone-shaped train wheels (working title "Train Wheels Are Cones, and the Cone Is Also the Problem")

Picked by Michael 2026-11-30 14:50 ET (over the shipping container and GPS clocks). Target: Saturday Dec 12, 9 AM ET. Research: `research/dossier.md` and `research/claims.json` (29 claims, not yet fact-checked).

## Angle
Everyone explains the first half: a cone lets the outer wheel roll on a bigger radius, so no differential. We tell the whole story: **the cone is a steering controller with no sensor, motor or computer, and its flaw is built into the same shape.** The thing that centres the wheelset also makes it weave (hunting), more taper means tighter curves but a lower top speed, and a brand-new pure cone is not even the best wheel: railways now design profiles to look like worn ones. The flange is the backup, not the guide. The design bargain is the thesis: one number (the taper, about 1 in 20) is a compromise between curving and stability, and the whole 200-year story is people finding out what that number costs.

## The competition
- **Richard Feynman, BBC Fun to Imagine (1983):** the classic short clip; cone, inner and outer wheel on a curve. Mention only, no quotes (copyright, no transcript source).
- **Tadashi Tokieda on Numberphile** (paper cups taped rim to rim; Gizmodo 2017, Kottke 2021): the demonstration of self-centring and the curve.
- **Practical Engineering, "Why are rails shaped like that?" (2023):** cone steering, flanges, hunting (a short passage), rail shape and wear.
- **Lesics (2022):** diagrams of self-centring and differential action; no hunting, Klingel or wear.
- **Gap we fill:** all four stop at "cones steer". None covers the 1821 to 1883 gap between seeing the weave and being able to calculate it, the stability-versus-curving bargain with numbers, why worn wheels are not a failure, or the millimetre scale (a 1 km curve is steered by under 1 mm of radius difference). We do not repeat the cups or the differential-gears comparison as the main act.

## Format: patch notes (new; P1 paradox, P2 detective, P3 engineering challenge, P4 heist, P5 one cycle in slow motion)
The wheel is treated as a piece of software with a release history. Each chapter is a version, shown as a changelog card (version, year, "fixed", "known issues"), and each fix is the next version's bug:
- **v0 Cylinder:** flat tread, no flange. Fixed: none. Known issues: no steering, drifts off the rail.
- **v1 Flange:** a lip stops derailments. Known issues: it works only by touching: wear, squeal, heat, energy lost (Moody; PE).
- **v2 Cone (by 1821, inventor unknown):** the wheelset centres and steers itself. Known issues: it weaves (Stephenson 1821, kinematic oscillation).
- **v3 Maths (Redtenbacher 1855, Klingel 1883):** the weave becomes a formula, so a tuning knob (the taper) is understood. Known issues: speed makes it worse (hunting, critical speed).
- **v4 Compromise taper (1 in 20; 1/40 on the Shinkansen):** the bargain. Known issues: wear hollows the tread.
- **v5 Profile (Heumann 1937 idea to AAR-2A 2020):** design the wheel to look like a worn one. Known issues: "does not converge on a single shape"; the bargain is never closed.
This differs from P5 (a stopwatch on one cycle), P4 (a heist) and P2 (detective), and fits the history the brief asks for. Alternative if Michael prefers: **"ride-along"**, one wheelset followed down a 2 km line (straight, gentle curve, tight curve, switch), each stretch a different regime. Less history, easier visuals.

## Beats (draft; the research decides the final wording and numbers)
1. **Cold open, on the viewer** (about 0:45). A train wheel is not a cylinder: it is a cone, rising a tiny amount toward the flange. Hold the shot on the 1 in 20 slope. Hook: "The wheel steers the train, and the flange is only the backup." Dime-sized contact patch (1.3). Changelog card appears: "Train wheel, version history."
2. **v0 and v1: Cylinder, then flange** (about 1:30). Why a flat wheel on rigid axle slips in curves (2.1), the flange as a lip (1.2), what the flange costs: heat, noise, squeal (2.5).
3. **v2: The cone** (about 2:15). Two wheels, one axle, same turns (2.1). The curve: drift outward, bigger radius outside (2.2). The numbers: shift y = r l / (R alpha), about 7 mm on a 1 km curve, under 1 mm of radius difference (2.3). The flange stays out of it until the curve is tight (2.4). Not a differential, not a motor, just a shape. First sighting: Stephenson 1821 (3.2, 6.1; nobody knows who first coned a wheel).
4. **v3: The bug in the cone, hunting** (about 2:00). Overshoot: the weave on straight track (3.1). Klingel's formula and what the taper does to it (3.3). Speeds: early short coaches "hunt violently at any speed", critical speed, derailment risk (3.4). The 62-year gap: seen 1821, maths 1883 (6.2).
5. **v4: The bargain** (about 1:30). More taper: tighter curves, less stable. Less taper: stable, flange sooner (4.1, 3.5). 1 in 20 as the compromise, 1/40 for Japan's 240 km/h trains (4.2, 4.3). Trucks and suspension help (4.4).
6. **v5: The worn wheel is better than the new one** (about 1:30). Tread hollows (5.1); Heumann 1937; AAR-2A built around worn shapes (5.2, 5.3). Not one worn shape (5.5).
7. **Close** (about 0:30). A shape that steers a 100-tonne train through a bend with no sensor, and an engineer's bargain that can never be closed. Optional: Feynman clip as "the famous short version", the 1978 patent that suggests omitting the flange (7.1). "Designed otherwise."

Beat lengths total about 9 to 10 minutes. 5 Shorts candidates: the dime-sized patch; 7 mm on a 1 km curve; the weave; worn is better than new; the Klingel gap.

## Production read
- **3D (Blender, hero shots):** (a) a wheelset on a curve seen from above, exaggerated lateral shift, cone treads with the contact radius lines; (b) a wheel cutaway along the tread showing the 1 in 20 slope; (c) the weave on straight track in plan view with a trace; (d) tread profile wear from new to hollow (morph). Keep to 3 hero shots; each rendered short at 960x540 split across a matrix.
- **2D (Motion Canvas):** changelog cards (persistent chapter device), the radius-versus-lateral-position plot, the formula y = r l / (R alpha) built term by term, the Klingel weave (sine trace, wavelength labelled, speed slider), the bargain dial (taper vs curving vs stability, no arrowheads), timeline 1821, 1855, 1883, 1937, 2020, worn-profile overlay curves, units cards (7 mm, under 1 mm).
- **Public domain / own:** US 4,230,043 and 4,294,482 drawings (expired US patents); archive.org public domain railroad films F1 and F2 for atmosphere (to be screened for wheel/curve shots); everything else our own drawing. No stock footage: Feynman, Numberphile and Practical Engineering are copyrighted and only mentioned. Licence lines for each item in `research/assets.md`; every asset logged in the studio `jobs/2026-12-p6-train-wheels/credits.json`.
- **Colour meanings for this episode (settled in `board/look.md`, showrunner rulings 2026-12-02; heat/cold/refrigerant meanings unchanged):** chalk = steel structure and the working part (wheel, rail, axle, wheelset position, steering path, contact points and radii, read by weight, size and labels); muted = reference and ghosts (centreline, ideal rolling, previous versions); grid = rail ruling and inactive parts; orange = friction and heat only, used once, for the v1 flange rub, with the video's single arrowhead; violet, lime and blue unused. The earlier proposal of violet for the working part is withdrawn.
- **Packaging idea (for the packaging agent):** the changelog card as thumbnail motif; title test: "Train Wheels Are Cones. That's Also the Problem."

## Decisions for Michael
1. Format: patch notes (proposed) or ride-along.
2. Title family: "The wheel steers, the flange is the backup" (twist) vs "the cone is also the problem" (bargain).
3. Whether to mention the Feynman clip at all (voice-over mention only; we cannot show it).
