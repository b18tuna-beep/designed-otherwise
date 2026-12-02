# P6 look: patch notes for a wheel

Binding on the storyboard director. Base rules: `style/style-bible.md`, values from `style/tokens.json`, never hard-coded. Script: `episodes/p6-train-wheels/script/script.md` (v3, 8:29). Format reference: `episodes/p5-engine/board/look.md`.

## 1. Visual thesis
A dark whiteboard, one steel wheelset, and a changelog that keeps getting longer. Mood: dry, precise, a little amused: an engineer reading release notes aloud. The wheelset is drawn in chalk and the episode is almost colourless on purpose: emphasis comes from line weight, isolation and a `muted` ghost of where the wheelset "should" be, so the one orange beat (friction) is felt. The subject is small (under a millimetre, a coin-sized patch), so the look is about making tiny things legible: every tiny shift is shown exaggerated and tagged as exaggerated. Texture: chalk linework, flat fills, a faint `grid` rail-and-sleeper ruling. Pacing: calm and level inside a version, a hard changelog card at each version boundary, so the viewer always knows which release they are in.

## 2. Colour meanings (episode; all tokens already exist, tokens.json untouched)
| Meaning | Token | Rule |
| --- | --- | --- |
| Steel: wheel, axle, rail, flange | `chalk` | outlines `structure` 4 px; the subject of the beat goes `emphasis` 6 px; interior `panel` |
| Reference and ghosts: track centreline, "ideal" rolling line, previous version, dimmed parts | `muted` | dashes or hairline, never arrowheads |
| Rail ruling, sleepers, inactive parts | `grid` | |
| Friction, squeal, heat from the flange rubbing (v1 only, plus the one "backup" return) | `heat` | the only use of orange. Heat arrows are the only arrowheads in the video, and appear only at the flange rub |
| Cold, refrigerant, `electric` | unused | no violet, no lime, no blue |
Motion, position and steering are never coloured. The wheelset's lateral shift, the steering path, the weave trace and the contact points are chalk (emphasis weight) against `muted` references. Do not use `refrigerant` (the README proposal of violet for "the working part" is withdrawn on the showrunner's instruction).

## 3. Persistent device: the changelog card (2D, Motion Canvas `overlays`)
- Full-screen card at every version boundary (v0 to v5) and the close, 2.5 to 3 s, `panel` on `bg`, chalk. Rows, Plex Mono 34 px: `v2  CONE`, `YEAR  by 1821`, `FIXED  self-centring, steering`, `KNOWN ISSUES  weaves`. Title row Archivo SemiCondensed 88 px. Each row types on at the word it is read. At most 7 words per row visible at once; the card builds row by row, so the text never exceeds the limit at one moment.
- After the card, it shrinks to a corner tag (top left inside the 96 px margin): `v2  CONE` in Plex Mono 34 px, chalk, with the previous tags stacked beneath it in `muted`. The stack is the progress bar: by v5 the viewer sees six versions.
- Cold open has no card (hook first, on the viewer). The version stack starts at v0.
- Known-issues row of each card is the same row that becomes the next card's "fixed" context: the next card's open shows the previous known issue struck through with a chalk hairline (no colour change).

## 4. Shot vocabulary
1. **Curve plan hero (3D, fixed high camera).** The wheelset rolling along a gently curved track seen from above and slightly behind, shift exaggerated and tagged `SHIFT SHOWN 50x`. Camera push max 8 percent. One continuous roll.
2. **Cone cross-section (2D).** A single wheel profile on a rail: a wedge with the 1 in 20 slope drawn with a hairline run/rise bracket. Used for "wider next to the flange, narrower outside".
3. **Two radii (2D over the 3D still).** Front-on of the wheelset, contact points as chalk dots with rings, two radius lines from the axle centre to each contact in `emphasis` weight, labels `R OUTER` / `R INNER` outside the shape. The difference is a bracket, not an arrow.
4. **Tiny-number card (2D).** Plex Mono 52 px figure with a physical comparison: `0.69 mm` beside a drawn coin-width bar to scale, `7 mm` beside a drawn pencil-width bar. Qualifier `IN OUR EXAMPLE` always beside the number.
5. **Rolling-circle diagram (2D).** Plan view of two cones tip-to-tip as two arcs of different radius (outer long arc, inner short arc) in chalk; `muted` dashed full circles show the centres. This is the cone-turns-in-a-circle idea, kept 2D. Used when the script says "outer wheel covers more ground per turn".
6. **Weave trace (2D, optionally the 3D plan hero).** Plan view of the wheelset on straight track, a chalk trace line being drawn behind it as a sine wave on a `muted` centreline, wavelength bracket `16.5 m` (no arrowheads). Slider-free: taper change is shown by two stacked traces (1 in 20 above, 1 in 40 below, the second longer).
7. **Critical speed ladder (2D).** Vertical `grid` ruler of speeds; below the line the trace shrinks to the centreline, above it grows. Chalk trace, `muted` centreline. Number `100 km/h` and `1.7 PER SECOND` only from the script's worked figures.
8. **Bargain seesaw (2D).** Two chalk bars on a fulcrum labelled `CURVES` and `SPEED`; a taper slider moves a chalk weight and the beam tilts. No arrows, no colour. Reused in v4 and the close.
9. **Wear morph (2D).** A new tread profile in `muted` with the worn profile drawn over it in chalk, morphing across four stages; the hollow stays chalk, never orange. Heumann: the "designed-to-look-worn" outline drawn first in `muted`, then the AAR2A shape snapped over it.
10. **Locator inset.** 240 px wheelset thumbnail, chalk, with the active part (flange, tread, contact) in `emphasis`; shown whenever a 2D aside takes the screen.

## 5. Hero moments
**H1. The wheelset rolls into the curve and shifts (v2, also the cold open pay-off).** High camera, chalk wheelset on a `grid` rail. A `muted` dashed ghost sits on the track centreline. As the curve begins the real wheelset drifts outward from the ghost (50x, tagged), the two contact dots slide to different rings, the outer longer radius line draws, the inner shorter. The flange on the outer wheel visibly clears the rail with a thin gap. Lands on "A car needs a differential gear to do that. A train gets it from a shape." because nothing in the frame moves except the wheelset itself.
**H2. The weave (v3).** Plan view, wheelset travelling a straight track while a chalk line is written behind it, a snaking sine trace against the `muted` centreline. Camera locked then slowly pulling back (max 8 percent) so the pattern grows. Lands on "Same cone. The shape that steers the train is the shape that makes it weave." The trace is the screenshot: a perfectly straight track and a drunk line.
**H3. The coin-sized patch (cold-open/v2).** Low close camera on one wheel resting on a rail, the cone profile just readable, a coin-width ellipse of contact lit in chalk emphasis on the tread, everything else `grid`. Lands on "All of that rides on a patch the size of a coin." (the figure `36,000 lb` appears as a 52 px number beside it).
Supporting 2D moments: the changelog stack at v5, and the worn profile snapping onto the `muted` ghost at the end of v5.

## 6. Blender budget (about 12 s per frame at 960x540, 12 samples; view transform Standard)
| Hero | Length | Frames @30 | Scenes it feeds |
| --- | --- | --- | --- |
| H1 curve plan | 9 s | 270 | cold open, v2 (cone in curve), close (reuse trimmed) |
| H2 weave plan | 7 s | 210 | v3 weave, v4 bargain, reuse trimmed in close |
| H3 contact patch close-up | 5 s | 150 | v2 coin patch, v1 flange (reuse with heat overlay) |
Total 21 s, 630 frames, about 2.1 runner hours; split across a matrix of about 21 runners (3 to 4 min each), each hero independent. About 3 heroes feed about 6 scenes. Geometry kept simple: wheelset (two cones plus axle), two rails, flat track plane; no wagon, no sleeper detail beyond flat strips. Emission only for the contact ellipse (chalk, not orange). Every hero has a 2D fallback (shot 5 plan view for H1, shot 6 for H2, shot 2 for H3). If Actions are down, local bpy at 50 percent.

## 7. Specific looks
- **Wheelset geometry:** two truncated cones, wide end next to the flange (inside, toward the centre of the axle), narrow toward the outside, matching the script ("wider next to the flange"). Flange a small chalk lip on the inside edge. Solid axle a chalk bar. Cone slope drawn exaggerated in 2D diagrams only, with the true `1 IN 20` tag; in the 3D heroes it is drawn at the true slope (barely visible) and the diagrams carry the explanation.
- **Exaggeration honesty:** any exaggerated shift, taper or wavelength carries a visible `SHOWN 50x` or `NOT TO SCALE` tag at 34 px, or the scene is not allowed to use the real number beside it.
- **v1 flange rub:** the only orange. Small `heat` glow and a short `heat` arrow at the contact between flange and rail; the arrow is the only arrowhead in the video. Squeal shown by 3 chalk dashes radiating (no arrowheads) beside it. Exits when v2 starts.
- **v0 cylinder slip:** the two wheels drawn as plain drums rolling on two rails of different length; the inner wheel's tread gets short `muted` hatch marks to show slipping against the rail. No colour.
- **Backup return (close):** the flange gap on the H1 still goes `heat`-free; the rail contact is a thin chalk line. Only the words "backup" are emphasised by weight.
- **Timeline** (1821, 1855, 1883, 1937, 2020): chalk line, dots with 34 px mono years, names beside. Name cards only, no portraits (licences unverifiable). Stephenson, Redtenbacher, Klingel, Heumann, Wickens: text card `NAME`, `role`, `year`.
- **AAR2A and worn profile:** drawn from the figures in the research, not traced from any copyrighted drawing. Patents (US 4,230,043 and 4,294,482 drawings) only if licence lines in `research/assets.md` are confirmed.
- **Paper cups:** not in the script. Do not add. Rolling-circle diagram (shot 5) is the 2D analogue if the storyboard needs one.

## 8. No-go
- Violet, lime, blue, or any new hue; orange for anything but flange friction, squeal or heat.
- Arrowheads other than the `heat` arrow in the v1 rub. No arrows for motion, steering, force, shift or radius: use dashes, brackets, ghosts and labels.
- A diagram that shows the real 1 in 20 slope or the real 7 mm shift unscaled and calls it a wheel "you can see"; or an exaggerated one with no tag.
- Hovering or repeated slow zooms; spinning cameras; exploded views; train-in-landscape stock footage; photo opening (Michael's standing note).
- Flat diagram as the thumbnail base; thumbnail uses the H1 wheelset ghost-shift on `bg`, four words max (packaging agent).
- A frame static longer than 8 s; a 3D hero held longer than its listed length.
- More than 7 words of on-screen text at once (card rows build one at a time).
- Portraits of named engineers.

## 9. Conflicts and rulings for the showrunner
1. Bible section 8 says one or two 3D shots; this brief asks for three, short, each with a 2D fallback. P4 and P5 precedent suggests approval.
2. Orange is used only for the v1 flange rub, and its arrowhead is the video's single arrowhead; confirm that is within "heat arrows only" (it is heat) and that a pure-chalk version of v1 is not preferred.
3. No colour for steering means the episode is almost monochrome. If the showrunner wants a second accent, the only unreserved candidate is `electric` lime, which the bible restricts to electricity; I recommend against it.
4. README proposal used violet; withdrawn. Needs a README correction by the showrunner if the README is meant to stay accurate.
