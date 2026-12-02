// P6 overlays: transparent 2D layers composited over the Blender heroes (and over frozen hero frames for S23, S33, S43, S101).
// Positions are 1080p px read from the hero stills (episodes/p6-train-wheels/scenes/heroes.json lists which clip and window each scene uses).
import {Circle, Line, Node, Rect} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, M, arc, Bracket, clamp, sig, ease, buildScene, Tpl, waitFor, cue, dur, meta} from './scene';
import type {Built} from './motion';
import {HeroPos} from './heropos';

const at = (id: string, i: number) => Math.max(0, cue(id, Math.min(i, (meta(id).cues.length || 1) - 1)) - 0.3);

const ov: Record<string, () => Tpl> = {
  // S14: the only orange and the only arrowhead in the video
  S14: () => { const g = sig(0), sq = sig(0); const P = HeroPos.H3contact; return {base: <Node>
    <Circle x={P[0]} y={P[1]} size={() => 70 + 110 * g()} fill={C.heat_soft} opacity={() => 0.85 * g()} />
    <Circle x={P[0]} y={P[1]} size={() => 34 + 40 * g()} fill={C.heat} opacity={() => 0.9 * g()} />
    <Line points={[[P[0] - 190, P[1] + 140], [P[0] - 40, P[1] + 30]]} stroke={C.heat} lineWidth={LW.emphasis} endArrow arrowSize={22} lineCap="round" end={g} />
    <Node opacity={sq}>{[-1, 0, 1].map(k => <Line points={[[P[0] + 150, P[1] - 120 + k * 56], [P[0] + 230, P[1] - 150 + k * 80]]} stroke={C.chalk} lineWidth={LW.structure} lineCap="round" />)}</Node></Node>,
    ambient: function* () { yield* waitFor(cue('S14', 0)); yield* g(1, 0.8, ease); yield* waitFor(Math.max(0, cue('S14', 1) - cue('S14', 0) - 0.8)); yield* sq(1, 0.4); yield* waitFor(Math.max(0, dur('S14') - cue('S14', 1) - 1.5)); yield* all2(g, 0); }}; },
  S23: () => { const d = sig(0); const [a, b] = HeroPos.H1wheels; return {base: <Node>
    <Ln pts={[a, b]} p={d} w={LW.emphasis} />
    <Circle x={a[0]} y={a[1]} size={44} stroke={C.chalk} lineWidth={LW.emphasis} end={d} /><Circle x={b[0]} y={b[1]} size={70} stroke={C.chalk} lineWidth={LW.emphasis} end={d} />
    <Lab text="R INNER" x={a[0] - 120} y={a[1]} size={TY.small_label} offset={[1, 0]} /><Lab text="R OUTER" x={b[0] + 120} y={b[1]} size={TY.small_label} offset={[-1, 0]} /></Node>, ambient: function* () { yield* waitFor(at('S23', 0)); yield* d(1, 1.0, ease); }}; },
  S33: () => { const p = sig(0); const P = HeroPos.H3contact; return {base: <Circle x={P[0]} y={P[1]} size={() => 120 + 30 * Math.sin(p() * Math.PI)} stroke={C.chalk} lineWidth={LW.emphasis} />, ambient: function* () { yield* waitFor(at('S33', 0)); yield* p(1, 0.8, ease); }}; },
  S101: () => ({base: <Node />}),
};
function* all2(s: any, v: number) { yield* s(v, 0.8, ease); }

export const OVERLAY: Record<string, () => Built> = new Proxy({} as Record<string, () => Built>, {
  get: (_t, id: string) => () => buildScene(id, (ov[id] ?? (() => ({})))()),
});
