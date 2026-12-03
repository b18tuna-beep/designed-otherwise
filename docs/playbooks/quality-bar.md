# Quality bar

The floor is P1 as approved at checkpoint 4 (2026-10-28): visual QA 40/40, assembly checks all pass. Each line says whether code enforces it.

## Truth
- Every line traces to a claim with 2 independent sources and an independent fact check; the script uses only `safe_wording`. (manual: research playbook)
- No number that only one source gives.

## Look
- Style bible and tokens only; heat, cold and refrigerant colors never change meaning. (manual; tokens read by code)
- Arrowheads mean heat. Frost is a chalk-white deposit over unchanged geometry.
- Nothing static for more than 8 s; each change lands on its cue word, 0 to 0.3 s early. (manual: QA)
- Blender heroes: view transform Standard. (enforced in the hero scripts)
- 2D scenes are bespoke drawings of the actual mechanism (the rail, the cone, the wheelset, the plan of the track, the gap on its ruler), built up and moved on the cue words. Never a text-on-void card or a template of boxes and labels; the only card is the changelog card. Blank or label-only panels over 1.5 s fail QA. (manual: QA; P6 alpha failed on this 2026-12-03)
- Blender heroes frame the subject at 30 percent of the frame width or more (QA measures it); labels never sit on the subject.

## Sound
- Voice is Kokoro bm_george at 1.0. Never change it without Michael. (narrate.yml default)
- Master -14 LUFS, true peak -1.5 dBTP, music bed ducked under the voice. (enforced: `assemble.py` checks)
- Every script word spoken: faster-whisper word check after each narration. (enforced: narrate.yml warning)

## Packaging
- Title opens a real gap and the video pays it off early; thumbnail max 4 words, never repeats the title. (`style/packaging.md`)

## Never again (from Michael's notes)
- 2026-10-28 P1: descriptive titles rejected ("too descriptive, closes the gap"); the title must be a self-test or a concrete paradox.
