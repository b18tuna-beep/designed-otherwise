// P6 overlays: transparent 2D layers composited over the Blender heroes (and over frozen hero frames for S23, S33, S43, S101).
// Positions are 1080p px read from the hero stills (episodes/p6-train-wheels/scenes/heroes.json lists which clip and window each scene uses).
import {Circle, Line, Node, Rect} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, M, arc, Bracket, clamp, sig, ease, buildScene, Tpl, waitFor, cue, dur, meta} from './scene';
import type {Built} from './motion';
import {HeroPos} from './heropos';

const at = (id: string, i: number) => Math.max(0, cue(id, Math.min(i, (meta(id).cues.length || 1) - 1)) - 0.3);

const ov: Record<string, () => Tpl> = {
  // S14: the only orange and the only arrowhead in the video
  S14: () => { const g = sig(0), sq = sig(0); const P = HeroPos.H3contact; return {noText: true, base: <Node>
    {[[300, 0.10], [220, 0.16], [150, 0.26], [90, 0.4]].map(([sz, a]) => <Circle x={P[0]} y={P[1]} size={() => (sz as number) * (0.6 + 0.4 * g())} fill={C.heat} opacity={() => (a as number) * g()} />)}
    <Circle x={P[0]} y={P[1]} size={() => 46 * g()} fill={C.heat_peak} opacity={() => 0.95 * g()} />
    <Line points={[[P[0] + 20, P[1] + 30], [P[0] + 170, P[1] + 150]]} stroke={C.heat} lineWidth={LW.emphasis} endArrow arrowSize={22} lineCap="round" end={g} />
    <Lab text="HEAT" x={P[0] + 250} y={P[1] + 185} size={TY.small_label} color={C.chalk} opacity={g} />
    <Node opacity={sq}>{[-1, 0, 1].map(k => <Line points={[[P[0] + 150, P[1] - 60 + k * 36], [P[0] + 230, P[1] - 80 + k * 56]]} stroke={C.chalk} lineWidth={LW.structure} lineCap="round" />)}</Node></Node>,
    ambient: function* () { yield* waitFor(cue('S14', 0)); yield* g(1, 0.8, ease); yield* waitFor(Math.max(0, cue('S14', 1) - cue('S14', 0) - 0.8)); yield* sq(1, 0.4); yield* waitFor(Math.max(0, dur('S14') - cue('S14', 1) - 1.6)); yield* all2(g, 0); }}; },
  S23: () => { const d = sig(0); const [a, b] = HeroPos.H1wheels; return {tx: 560, base: <Node>
    <Ln pts={[a, b]} p={d} w={LW.emphasis} />
    <Circle x={a[0]} y={a[1]} size={70} stroke={C.chalk} lineWidth={LW.emphasis} end={d} /><Circle x={b[0]} y={b[1]} size={110} stroke={C.chalk} lineWidth={LW.emphasis} end={d} /></Node>, ambient: function* () { yield* waitFor(at('S23', 0)); yield* d(1, 1.0, ease); }}; },
  S33: () => { const p = sig(0); const P = HeroPos.H3patch; return {tx: -560, base: <Circle x={P[0]} y={P[1]} size={() => 120 + 30 * Math.sin(p() * Math.PI)} stroke={C.chalk} lineWidth={LW.emphasis} />, ambient: function* () { yield* waitFor(at('S33', 0)); yield* p(1, 0.8, ease); }}; },
  S43: () => { const b = sig(0); return {base: <Node opacity={b}><Line points={[[-400, -320], [-400, -305], [700, -305], [700, -320]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Lab text="ONE CYCLE" x={150} y={-365} size={TY.small_label} /></Node>, ambient: function* () { yield* waitFor(at('S43', 0)); yield* b(1, 0.6, ease); }}; },
  S101: () => ({noTags: true, base: <Node />}),
};
function* all2(s: any, v: number) { yield* s(v, 0.8, ease); }

export const OVERLAY: Record<string, () => Built> = new Proxy({} as Record<string, () => Built>, {
  get: (_t, id: string) => () => buildScene(id, (ov[id] ?? (() => ({})))()),
});
