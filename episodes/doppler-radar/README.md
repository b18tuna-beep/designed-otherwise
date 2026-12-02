# Candidate: Doppler radar (working title "How Radar Sees Wind It Can't Detect")

Candidate only: no episode number, lineup is Michael's call. Research: `research/dossier.md`, `research/claims.json` (40 entries: 28 supported, 7 partial, 5 single-source; not yet fact-checked), `research/assets.md`, `research/decisions.md`. Run-time target 8 to 10 minutes.

## Angle
The weather radar does not see wind. It sees rain, snow, insects, birds and debris that the wind carries, and it measures only the part of their motion toward or away from the dish. It does not even measure the Doppler frequency: the shift is about 0.00001 percent of the signal, so it compares the phase of pulse after pulse. Everything forecasters "see" in wind and tornadoes is inferred from that. The twist is supported with one nuance: air itself can scatter weakly (refractivity gradients), so the line is "mostly what the air carries".

## Strongest angles
1. **Phase, not frequency (beat 3).** Frequency shift about 10^-5 percent of the carrier; the WSR-88D measures how the phase shifts from pulse to pulse (pulse pair). Clean visual: two pulses, a wave sliding by a fraction of a wavelength.
2. **Half-blind by design (beat 2 and 4).** Crosswind reads zero; a flow circling the radar would read zero everywhere; a tornado is a green and red pair side by side. Union City 1973: rotation found aloft, and only months later in the data.
3. **Radar finds a tornado by its rubble (beat 5).** Dual-pol correlation coefficient plunges where lofted debris sits under the rotation. Pair with the overshoot (beat 6): the beam climbs as the Earth curves away, so far storms are seen from above and the debris signature fades with range.

## Draft beats (research decides final wording)
1. Cold open (about 1:00): the radar image everyone knows; "the radar is not looking at wind." What it actually receives (1.1 to 1.4).
2. Toward or away (about 1:45): radial velocity, crosswind reads zero, circling flow centred on the radar (2.1 to 2.4).
3. The phase trick (about 2:15): pulses, 1.57 microsecond / 1,300 per second (single source), frequency shift too small, phase shift per pulse (3.1 to 3.4). Doppler's line, one sentence. Doppler dilemma as a short coda (3.5).
4. The couplet (about 1:45): green next to red, mesocyclone, Union City (4.1 to 4.6). Brown and Burgess one line each.
5. The debris ball (about 1:30): dual-pol, CC, rubble as a radar target (5.1 to 5.8).
6. The curve of the Earth (about 1:15): beam height, overshoot, distance fades the signature (6.1 to 6.4, 5.8). Close: "Designed otherwise."

## Weak spots
- Source independence: heavy NOAA reliance; COMET counts once. Needs textbook or journal second sources for 3.2, 3.5, 4.5, 6.5.
- Beam-height numbers conflict across sources: script can only say "more than a kilometre" at 120 km.
- Named people: only Doppler, Brown and Burgess are sourced; Lemon and Ryzhkov are not.
- Visuals: NOAA imagery needs per-item licence check (assets.md); our own diagrams carry the explanation.

## Production read
Mostly 2D (Motion Canvas): pulse train and phase rotation, radial component vectors, couplet from two vectors, CC histogram, beam over curved Earth. One Blender hero optional: beam climbing over a curved Earth. NOAA radar scope images for proof shots only.
