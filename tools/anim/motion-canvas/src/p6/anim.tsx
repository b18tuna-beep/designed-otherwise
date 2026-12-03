// P6 scenes: bespoke drawings of the mechanism, built up and moved on the cue words (see kit.tsx). Scenes with no entry fall back to
// the tag stack and their text only; every scene in scenes.json has an entry here except the changelog cards.
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, Big, M, P, arc, Bracket, Strike, clamp, sig, ease, to, cue, dur, meta, buildScene, Tpl, TAGS6, CARDS, NAMES, typed, all, waitFor, TagStack, linear} from './scene';
import type {Built} from './motion';
import {T} from '../lib/clock';
import {Seesaw, Tread, YEARX} from './draw';
import {FrontSet, GRID, IconCone, IconCyl, IconFlange, IconWave, IconBal, IconWorn, K, OneWheel, PANEL, PlanTrack, Ruler, trkAt, trkPt, v, Weave, WSPlan} from './kit';

const nc = (id: string) => (meta(id).cues.length || 1);
const cu = (id: string, i: number) => cue(id, Math.min(i, nc(id) - 1));
const at = (id: string, i: number) => Math.max(0, cu(id, i) - 0.25);
const D = (id: string) => dur(id);
// wait until absolute scene time t (s) given the time already spent
function* until(t: number, now: {t: number}) { if (t > now.t) { yield* waitFor(t - now.t); now.t = t; } }
const tm = () => ({t: 0});

// ------------------------------------------------------------------ changelog cards
const card = (id: string): Built => {
  const m = meta(id);
  const rows: string[] = m.text.map((r: string) => r.replace(' TAPER', ''));
  const ps = rows.slice(1).map(() => sig(0));
  if (id === 'S95') {
    const R6 = [['v0  CYLINDER', 'nothing fixed', 'slips, no steering'], ['v1  FLANGE', 'stays on the rail', 'works by touching'], ['v2  CONE', 'self-centring', 'weaves'],
      ['v3  MATHS', 'weave is a formula', 'speed makes it worse'], ['v4  COMPROMISE', 'a workable middle', 'the tread wears'], ['v5  PROFILE', 'designed to wear in', 'no single worn shape']];
    const rp = R6.map(() => sig(0));
    const base = (
      <Node>
        <Rect width={1640} height={800} y={20} fill={PANEL} stroke={C.chalk} lineWidth={LW.structure} radius={12} />
        <Big text="TRAIN WHEEL, RELEASE NOTES" y={-300} size={64} />
        {R6.map((r, i) => (
          <Node opacity={rp[i]} y={-170 + 92 * i}>
            <Mono text={r[0]} x={-760} size={TY.small_label} offset={[-1, 0]} color={i === 5 ? C.chalk : C.chalk} />
            <Mono text={'FIXED  ' + r[1]} x={-330} size={28} offset={[-1, 0]} color={M} />
            <Mono text={'ISSUE  ' + r[2]} x={200} size={28} offset={[-1, 0]} color={M} />
          </Node>
        ))}
      </Node>
    );
    return {base, steps: [], ambient: function* () { yield* waitFor(0.15); for (const p of rp) { yield* p(1, 0.22, ease); } }, drift: false};
  }
  const title = rows[0];
  const base = (
    <Node>
      <Rect width={1500} height={780} y={20} fill={PANEL} stroke={C.chalk} lineWidth={LW.structure} radius={12} />
      <Big text={title} y={-250} size={title.length > 20 ? 64 : 88} />
      {rows.slice(1).map((r, i) => <Mono text={typed(ps[i], r)} x={-660} y={-110 + 100 * i} size={TY.small_label} offset={[-1, 0]} color={/^KNOWN/.test(r) ? C.chalk : M} />)}
    </Node>
  );
  return {base, steps: ps.map(p => to(p, 1, 0.9)), drift: false};
};

type F = () => Tpl;
const R: Record<string, F> = {};
const TRK = {x: -760, y: 60};

// ================================================================ hook
R.S00a = () => { const d = sig(0), x = sig(0), br = sig(0); return {noText: true, noTags: true, base: <Node y={-70}>
    <OneWheel s={1.35} p={d} lip={LW.emphasis + 2} tan={d} />
    <Node scale={() => 1.35 * (1 + 0.012 * br() * Math.sin(T() * 6))} y={0} opacity={0}><Node /></Node>
    <Node opacity={x} scale={1.35}><Line points={[[-170, -40], [-20, 200]]} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[-170, 200], [-20, -40]]} stroke={C.chalk} lineWidth={LW.structure} /></Node></Node>,
    ambient: function* () { yield* d(1, 1.2, ease); yield* waitFor(Math.max(0, cue('S00a', 2) - 1.2)); yield* x(1, 0.45, ease); } }; };
R.S00b = () => { const u = sig(40), d = sig(0); return {base: <Node><PlanTrack {...TRK} p={d} len={1500} /><Node x={TRK.x} y={TRK.y}><WSPlan u={u} /></Node></Node>,
    ambient: function* () { yield* all(d(1, 0.9, ease), u(1250, dur('S00b'), linear)); } }; };
R.S00d = () => { const sh = sig(0), r = sig(0), b = sig(0); return {base: <Node y={-100}><FrontSet x={80} s={1} shift={sh} radii={r} p={1} />
    <Node opacity={b}><Line points={() => [[80 + 250 - 40, 130 + 0.12 * (80 + sh())], [80 + 250 + 130, 130 + 0.12 * (80 + sh())]]} stroke={C.muted} lineWidth={LW.hairline} /><Line points={() => [[80 + 250 + 110, 130 + 0.12 * (80 - sh())], [80 + 250 + 110, 130 + 0.12 * (80 + sh())]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node></Node>,
    ambient: function* () { yield* r(1, 0.8, ease); yield* sh(46, 1.4, ease); yield* b(1, 0.5); } }; };
R.S00e = () => { const a = sig(0), b = sig(0); return {base: <Node>
    <Node y={150} scale={0.6}><FrontSet x={0} shift={0} /></Node>
    <Node x={-330} y={-190} opacity={() => Math.min(1, a() * 2)}><Circle size={140} stroke={C.chalk} lineWidth={LW.structure} /><Circle size={44} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[-70, 0], [-110, 0]]} stroke={C.chalk} lineWidth={LW.structure} /><Strike w={250} p={() => clamp(a() * 2 - 1)} /></Node>
    <Node x={330} y={-190} opacity={() => Math.min(1, b() * 2)}><Circle size={140} stroke={C.chalk} lineWidth={LW.structure} /><Rect width={80} height={26} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[70, 0], [130, 0]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Strike w={250} p={() => clamp(b() * 2 - 1)} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S00e', 0)); yield* a(1, 1.0); yield* waitFor(0.1); yield* b(1, 1.0); } }; };
R.S00f = () => { const u = sig(0), h = sig(0); return {base: <Node y={-60}><Weave u={u} amp={64} cycles={3} w={1500} />
    <Node opacity={h}><Line points={arc(560, 90, 90, 200, 340)} stroke={C.chalk} lineWidth={LW.emphasis} /></Node></Node>,
    ambient: function* () { yield* waitFor(0.15); yield* u(1, dur('S00f') - 0.4, linear); }}; };
R.S00g = () => { const sw = sig(0), r = sig(0), u = sig(0); return {noText: true, base: <Node>
    <Node y={-170}><Weave u={u} ampSig={() => 24 + 90 * r()} cycles={3} w={1500} /></Node>
    <Node y={190}><Line points={[[-500, 0], [500, 0]]} stroke={GRID} lineWidth={LW.emphasis + 4} /><Line points={() => [[-500, 0], [-500 + 1000 * r(), 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} /><Sm text="SPEED" x={-500} y={-40} offset={[-1, 0]} /></Node>
    <Big text="THE FIX" y={330} size={88} opacity={() => 1 - sw()} /><Big text="THE PROBLEM" y={330} size={88} opacity={() => sw()} /></Node>,
    ambient: function* () { yield* all(u(1, dur('S00g'), linear), (function* () { yield* waitFor(at('S00g', 0)); yield* r(1, 1.4, ease); })()); }, steps: [],
  }; };
R.S00h = () => { const ps = TAGS6.map(() => sig(0)), b = sig(0); const icons = [IconCyl, IconFlange, IconCone, IconWave, IconBal, IconWorn]; return {noTags: true, y0: 420, base: <Node>
    {TAGS6.map((t, i) => { const Ic = icons[i]; return <Node opacity={ps[i]} y={-300 + 78 * i}><Ic x={-420} s={1.3} /><Mono text={t} x={-330} size={TY.small_label} offset={[-1, 0]} /></Node>; })}
    <Line points={[[-500, -335], [-500, 100]]} stroke={C.chalk} lineWidth={LW.structure} end={b} /><Mono text="6" x={-560} y={-120} size={TY.number} opacity={b} /></Node>,
    ambient: function* () { yield* waitFor(0.1); for (const p of ps) { yield* p(1, 0.3); yield* waitFor(0.14); } yield* waitFor(Math.max(0, at('S00h', 2) - 3.0)); yield* b(1, 0.5); } }; };
R.S00i = () => { const d = sig(0), e = sig(0); return {noTags: true, base: <Node>
    <Node y={-180}><OneWheel x={-500} s={0.5} lip={LW.emphasis + 2} /><Mono text="v1  FIX: LIP" x={-300} size={TY.small_label} offset={[-1, 0]} opacity={d} /></Node>
    <Line points={[[-300, -140], [-300, 40]]} stroke={C.chalk} lineWidth={LW.hairline + 1} end={e} />
    <Node y={110} opacity={e}><Weave x={-500} w={300} amp={30} cycles={2} u={1} rails={false} /><Mono text="v2  BUG: THE FIX" x={-300} size={TY.small_label} offset={[-1, 0]} color={M} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S00i', 0)); yield* d(1, 0.5); yield* waitFor(0.3); yield* e(1, 0.8); } }; };

// ================================================================ v0 cylinder
R.S02 = () => { const d = sig(0), h = sig(0); return {base: <Node y={-120}><FrontSet x={80} s={1.3} cyl p={d} /><Node opacity={h}><Line points={[[-120, -140], [-120, 160]]} stroke={M} lineWidth={LW.hairline} lineDash={[8, 8]} /></Node></Node>, ambient: function* () { yield* d(1, 1.2, ease); yield* h(1, 0.4); }}; };
R.S03 = () => { const w = sig(0); const drum = (x: number) => <Node x={x}><Rect width={170} height={320} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
    {Array.from({length: 8}, (_, i) => <Line points={() => { const yy = -150 + ((i * 40 + w() * 40) % 320) ; return [[-85, yy], [85, yy]]; }} stroke={M} lineWidth={LW.structure} />)}</Node>;
  return {base: <Node y={-90}><Line points={[[-300, 0], [300, 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} />{drum(-300)}{drum(300)}</Node>, ambient: function* () { yield* w(40, dur('S03'), linear); }}; };
R.S04 = () => { const d = sig(0), b = sig(0); return {base: <Node><PlanTrack {...TRK} p={d} len={1500} /><Node x={TRK.x} y={TRK.y}>
    <Line points={Array.from({length: 40}, (_, i) => trkPt(520 + i * 23, 100) as P)} stroke={C.chalk} lineWidth={LW.hairline + 1} end={b} /><Line points={Array.from({length: 40}, (_, i) => trkPt(520 + i * 23, -100) as P)} stroke={C.chalk} lineWidth={LW.hairline + 1} end={b} />
    <Mono text="LONG" x={1000} y={-250} size={TY.small_label} opacity={b} /><Mono text="SHORT" x={880} y={-120} size={TY.small_label} opacity={b} color={M} /></Node></Node>,
    ambient: function* () { yield* d(1, 1.0, ease); yield* waitFor(0.4); yield* b(1, 0.9); }}; };
R.S05 = () => { const u = sig(0); const tk = (side: number) => <Node>{Array.from({length: 16}, (_, i) => { const uu = 80 + i * 70; const a = trkPt(uu, side * 46 - side * 8 * 0), b = trkPt(uu, side * 46 + side * 14); return <Line points={[a, b]} stroke={C.chalk} lineWidth={LW.emphasis} opacity={() => (u() > uu ? 1 : 0)} />; })}</Node>;
  return {base: <Node><PlanTrack {...TRK} len={1500} /><Node x={TRK.x} y={TRK.y}>{tk(-1)}{tk(1)}<WSPlan u={u} /></Node></Node>, ambient: function* () { yield* u(1150, dur('S05'), linear); }}; };
R.S06 = () => { const u = sig(300), h = sig(0); return {base: <Node><PlanTrack {...TRK} len={1500} /><Node x={TRK.x} y={TRK.y}>
    {Array.from({length: 9}, (_, i) => <Line points={[trkPt(560 + i * 34, -52), trkPt(582 + i * 34, -38)]} stroke={M} lineWidth={LW.structure} opacity={() => h() * (i < Math.floor(h() * 9) + 1 ? 1 : 0)} />)}
    <WSPlan u={u} /></Node></Node>, ambient: function* () { yield* all(u(900, dur('S06'), linear), (function* () { yield* waitFor(0.5); yield* h(1, 1.6); })()); }}; };
R.S07 = () => { const sh = sig(0); return {base: <Node y={-130}><FrontSet x={100} s={1.3} cyl shift={sh} /><FrontSet x={100} s={1.3} cyl ghost rails={false} axle={0} /><Line points={[[100, -190], [100, 180]]} stroke={M} lineWidth={LW.hairline} lineDash={[12, 10]} /></Node>, ambient: function* () { yield* waitFor(at('S07', 0)); yield* sh(90, 1.2, ease); }}; };
R.S08 = () => { const b = sig(0); return {base: <Node y={-130}><FrontSet x={100} s={1.3} cyl shift={90} /><FrontSet x={100} s={1.3} cyl ghost rails={false} axle={0} /><Node opacity={b}><Bracket x0={100} x1={190} y={-210} h={14} /></Node></Node>, ambient: function* () { yield* b(1, 0.8); }}; };
R.S09 = () => { const a = sig(0), b = sig(0); return {y0: 330, base: <Node y={-80}>
    <Node x={-320} opacity={a}><Rect width={420} height={240} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={[[-120, 50], [-80, 70]]} stroke={M} lineWidth={LW.structure} /><Line points={[[-80, 50], [-40, 70]]} stroke={M} lineWidth={LW.structure} /><Line points={[[-40, 50], [0, 70]]} stroke={M} lineWidth={LW.structure} /><Rect y={-20} width={300} height={36} stroke={C.chalk} lineWidth={LW.structure} /></Node>
    <Node x={320} opacity={b}><Rect width={420} height={240} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={[[-120, 0], [120, 0]]} stroke={M} lineWidth={LW.hairline} lineDash={[10, 8]} /><Rect x={50} width={90} height={80} stroke={C.chalk} lineWidth={LW.structure} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S09', 0)); yield* a(1, 0.5); yield* waitFor(Math.max(0.2, cu('S09', 1) - cu('S09', 0))); yield* b(1, 0.5); }}; };

// ================================================================ v1 flange
R.S11 = () => { const d = sig(0), g = sig(0); return {base: <Node y={-100}><OneWheel x={-60} s={1.4} p={d} lip={LW.emphasis + 2} /><Node opacity={g}><OneWheel x={-400} y={30} s={1.4} ghost rail={false} color={M} /></Node></Node>, ambient: function* () { yield* d(1, 1.0, ease); yield* waitFor(Math.max(0, cue('S11', 0) + 1.8)); yield* g(1, 0.7); }}; };
R.S12 = () => { const d = sig(0), t = sig(0); return {base: <Node y={-130}><FrontSet x={80} s={1.3} p={d} gap={d} /><Node opacity={t}><Rect x={580} y={-230} width={400} height={54} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Mono text="JOB: STOP THE EDGE" x={580} y={-230} size={26} /><Line points={[[380, -215], [300, -170]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /></Node></Node>, y0: 330, ambient: function* () { yield* d(1, 0.9, ease); yield* t(1, 0.6); }}; };
R.S13 = () => { const u = sig(120), c = sig(0); return {base: <Node><PlanTrack {...TRK} R={520} straight={300} len={1100} /><Node x={TRK.x} y={TRK.y}><WSPlan u={u} R={520} straight={300} />
    <Line points={() => { const a = trkPt(v(u) - 34, -46 + 14, 520, 300), b = trkPt(v(u) + 34, -46 + 14, 520, 300); return [a, b]; }} stroke={C.chalk} lineWidth={LW.emphasis + 3} opacity={c} /></Node></Node>, ambient: function* () { yield* all(u(900, dur('S13'), linear), (function* () { yield* waitFor(1.2); yield* c(1, 0.5); })()); }}; };
R.S15 = () => { const b = sig(0); return {base: <Node y={-130}><FrontSet x={80} s={1.3} shift={-60} /><Node opacity={b}><Bracket x0={-40} x1={140} y={-220} h={14} /></Node></Node>, ambient: function* () { yield* waitFor(at('S15', 0)); yield* b(1, 0.8); }}; };

// ================================================================ v2 cone
R.S17 = () => { const d = sig(0), g = sig(0); return {base: <Node y={-120}><OneWheel x={-40} s={1.2} p={d} tan={g} dim={g} />
    <Lab text="WIDER" x={-250} y={150} size={TY.small_label} color={C.chalk} opacity={g} /><Lab text="NARROWER" x={300} y={30} size={TY.small_label} opacity={g} /></Node>, ambient: function* () { yield* d(1, 1.0, ease); yield* waitFor(0.5); yield* g(1, 0.8); }}; };
R.S18 = () => { const g = sig(0), t = sig(0); return {base: <Node y={-100}><OneWheel x={-200} s={1.1} tan={1} dim={1} />
    <Node x={460} y={20} opacity={t}><Line points={[[-250, 0], [250, 0], [250, -25]]} closed stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={Array.from({length: 21}, (_, i) => [-250 + 25 * i, 0] as P)} stroke={C.chalk} lineWidth={LW.hairline} />{Array.from({length: 21}, (_, i) => <Line points={[[-250 + 25 * i, 0], [-250 + 25 * i, 12]]} stroke={C.chalk} lineWidth={LW.hairline + 1} opacity={() => (g() * 21 > i ? 1 : 0)} />)}<Sm text="20 ALONG" y={50} color={C.chalk} /><Sm text="1 UP" x={280} y={-12} offset={[-1, 0]} color={C.chalk} /></Node></Node>, ambient: function* () { yield* t(1, 0.5); yield* g(1, 1.6, linear); }}; };
R.S19 = () => { const d = sig(0); return {base: <Node><Node y={-60}><OneWheel x={-250} s={0.8} /></Node>{TL(d, [1821], -20)}</Node>, ambient: function* () { yield* d(1, 1.2, ease); }}; };
R.S20 = () => { const f = sig(0); return {base: <Node>{TL(1, [1821], -20)}<Line points={[[-760, -60], [-1000, -60]]} stroke={M} lineWidth={LW.hairline} lineDash={[8, 12]} /><Mono text="?" x={-860} y={-110} size={64} color={M} opacity={f} /></Node>, ambient: function* () { yield* waitFor(at('S20', 0)); yield* f(1, 1.0); }}; };
R.S21 = () => { const u = sig(60); return {base: <Node><PlanTrack {...TRK} len={1500} /><Node x={TRK.x} y={TRK.y}><WSPlan u={u} /><WSPlan u={u} ghost opacity={0} /></Node></Node>, ambient: function* () { yield* u(900, dur('S21'), linear); }}; };
R.S24 = () => { const a = sig(0); const CX = -350, CY = 380; const cone = (r: number, w: number) => (th: number) => { const p1 = (rr: number) => [CX + rr * Math.cos(th), CY - rr * Math.sin(th)] as P; return null; };
  return {base: <Node y={-260} x={-60}>
    <Ln pts={arc(CX, CY, 420, -70, 10)} color={M} w={LW.hairline} dash={[12, 10]} /><Ln pts={arc(CX, CY, 260, -70, 10)} color={M} w={LW.hairline} dash={[12, 10]} />
    <Ln pts={arc(CX, CY, 420, 0, 360)} color={GRID} w={LW.hairline} dash={[12, 10]} />
    <Node x={CX} y={CY} rotation={() => -70 + 80 * a()}>
      <Line points={[[260, -10], [420, -22], [420, 22], [260, 10]]} closed stroke={C.chalk} lineWidth={LW.emphasis} fill={PANEL} />
      <Line points={[[0, 0], [260, 0]]} stroke={C.muted} lineWidth={LW.hairline} lineDash={[8, 8]} />
    </Node>
    <Line points={arc(CX, CY, 420, -70, -70 + 80, 40)} stroke={C.chalk} lineWidth={LW.emphasis} end={a} /><Line points={arc(CX, CY, 260, -70, 10, 40)} stroke={C.chalk} lineWidth={LW.emphasis} end={() => a() * 0.62} />
    <Circle x={CX} y={CY} size={16} fill={C.chalk} /></Node>, ambient: function* () { yield* a(1, Math.max(2, dur('S24') - 0.6), ease); }}; };
R.S26 = () => { const d = sig(0), a = sig(0), b = sig(0), c = sig(0); return {base: <Node y={-100}><OneWheel x={-300} s={1.4} p={d} tan={1} />
    {[['SENSOR', a], ['MOTOR', b], ['MOVING PART', c]].map(([t, s]: any, i) => <Node x={330} y={-110 + 90 * i}><Lab text={t} size={TY.small_label} opacity={s} /><Strike w={t.length * 22} p={s} /></Node>)}</Node>,
    ambient: function* () { yield* d(1, 0.8); yield* waitFor(0.5); yield* a(1, 0.5); yield* waitFor(0.4); yield* b(1, 0.5); yield* waitFor(0.4); yield* c(1, 0.5); }}; };
R.S27 = () => { const a = sig(0), b = sig(0), c = sig(0); return {y0: 330, base: <Node y={-50}>
    <Rect width={1500} height={440} stroke={C.chalk} lineWidth={LW.structure} radius={10} />
    <Node x={-420} opacity={a}><FrontSet s={0.45} y={0} rails={false} /></Node>
    <Node x={160} opacity={b}><Line points={[[-300, 80], [300, 80]]} stroke={GRID} lineWidth={LW.emphasis} /><Circle x={0} y={60} size={200} stroke={C.chalk} lineWidth={LW.structure} /><Sm text="3 FT" y={60} color={C.chalk} /></Node>
    <Node x={500} opacity={c}><Line points={arc(0, 250, 250, -150, -30)} stroke={C.chalk} lineWidth={LW.emphasis} /><Sm text="A CURVE" y={-70} /></Node></Node>,
    ambient: function* () { yield* waitFor(0.3); yield* a(1, 0.6); yield* waitFor(1.2); yield* b(1, 0.6); yield* waitFor(1.2); yield* c(1, 0.6); }}; };
R.S28 = () => { const a = sig(0), b = sig(0), c = sig(0); return {y0: 340, base: <Node y={-100}><FrontSet x={80} s={1} />
    <Node opacity={a}><Line points={[[-300, -130], [-300, 130]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Line points={[[-318, -130], [-282, -130]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Line points={[[-318, 130], [-282, 130]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Sm text="3 FT" x={-350} y={0} color={C.chalk} offset={[1, 0]} /></Node>
    <Node opacity={b}><Line points={[[-170, 236], [330, 236]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Line points={[[-170, 220], [-170, 252]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Line points={[[330, 220], [330, 252]]} stroke={C.chalk} lineWidth={LW.hairline + 1} /><Sm text="5 FT" x={80} y={266} color={C.chalk} /></Node>
    <Node opacity={c} x={540} y={-120}><Line points={[[-110, 40], [110, 40], [110, 28]]} closed stroke={C.chalk} lineWidth={LW.structure} /><Mono text="1 IN 20" y={-10} size={TY.small_label} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S28', 0)); yield* a(1, 0.6); yield* waitFor(0.6); yield* b(1, 0.6); yield* waitFor(0.6); yield* c(1, 0.6); }}; };
R.S29 = () => { const a = sig(0), b = sig(0), c = sig(0); return {y0: 330, base: <Node y={-100}>
    <Node x={-420}><Line points={arc(900, 420, 900, 180, 235, 60)} stroke={C.chalk} lineWidth={LW.emphasis} end={a} /><Line points={arc(900, 420, 900, 180, 235, 60)} stroke={GRID} lineWidth={LW.emphasis} y={90} end={a} /><Line points={[[900, 420], [0, 420]]} stroke={M} lineWidth={LW.hairline} lineDash={[10, 10]} opacity={a} /></Node>
    <Node x={540} y={-20} opacity={b}><Rect x={-70} width={90} height={300} stroke={C.chalk} lineWidth={LW.emphasis} fill={PANEL} /><Line points={[[-115, -150], [-70, -210], [-25, -150]]} closed stroke={C.chalk} lineWidth={LW.emphasis} fill={PANEL} /><Rect x={110} width={90} height={300} stroke={C.muted} lineWidth={LW.emphasis} lineDash={[10, 8]} />
    <Line points={[[-115, 190], [155, 190]]} stroke={C.chalk} lineWidth={LW.hairline + 1} opacity={c} /></Node></Node>, ambient: function* () { yield* a(1, 1.4, ease); yield* waitFor(0.5); yield* b(1, 0.7); yield* c(1, 0.6); }}; };
R.S30 = () => { const g = sig(0), a = sig(0); const W = 1100, mm = (x: number) => -W / 2 + W * x; return {y0: 330, base: <Node y={-90}>
    <Ruler x={0} y={150} w={W} n={20} labels={['0', '1 MM']} p={a} />
    <Node x={0} y={-60}><Line points={[[mm(0), -80], [mm(0), 120]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={() => [[mm(0.69 * g()), -80], [mm(0.69 * g()), 120]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={() => [[mm(0), 20], [mm(0.69 * g()), 20]]} stroke={C.chalk} lineWidth={LW.emphasis + 2} />
      <Sm text="R INNER" x={mm(0) - 20} y={-100} offset={[1, 0]} color={M} /><Sm text="R OUTER" x={mm(0.69) + 20} y={-100} offset={[-1, 0]} color={C.chalk} opacity={g} /></Node>
    <Line points={() => [[mm(0.69 * g()), 120], [mm(0.69 * g()), 160]]} stroke={C.chalk} lineWidth={LW.hairline} /><Line points={() => [[mm(0), 150], [mm(0.69 * g()), 150]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} /></Node>,
    ambient: function* () { yield* a(1, 0.5); yield* waitFor(Math.max(0, at('S30', 0) - 0.5)); yield* g(1, 1.6, ease); }}; };
R.S31 = () => { const sh = sig(0); return {y0: 340, base: <Node y={-110}><FrontSet x={-250} s={0.62} shift={sh} radii={1} /><Ruler x={420} y={30} w={560} n={10} labels={['0', '1 MM']} /><Line points={[[420 - 280, -30], [420 - 280 + 386, -30]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} /></Node>, ambient: function* () { yield* sh(46, 1.6, ease); }}; };
R.S34 = () => { const d = sig(0), t = sig(0); return {y0: 330, base: <Node y={-130}><FrontSet x={80} s={1.3} p={d} gap={d} /><Node opacity={t}><Rect x={580} y={-230} width={400} height={54} stroke={M} lineWidth={LW.structure} /><Mono text="JOB: STOP THE EDGE" x={580} y={-230} size={26} color={M} /><Strike x={580} y={-230} w={380} p={t} /></Node></Node>, ambient: function* () { yield* d(1, 0.9, ease); yield* waitFor(Math.max(0, cue('S34', 0) - 0.9)); yield* t(1, 0.7); }}; };
const handover = (id: string, f1: number, f2: number) => (): Tpl => { const f = sig(0); const W = 1300; return {base: <Node y={-40}>
    {[0, 1, 2].map(i => { const R_ = [1200, 700, 380][i]; return <Node x={-440 + i * 440} y={-220}><Line points={arc(0, R_ * 0.35, R_ * 0.35, 235, 305, 30)} stroke={M} lineWidth={LW.structure} /><Line points={arc(0, R_ * 0.35 + 30, R_ * 0.35, 235, 305, 30)} stroke={M} lineWidth={LW.structure} /></Node>; })}
    <Line points={[[-W / 2, 40], [W / 2, 40]]} stroke={GRID} lineWidth={LW.emphasis + 6} /><Line points={() => [[-W / 2, 40], [-W / 2 + W * (f1 + (f2 - f1) * f()), 40]]} stroke={C.chalk} lineWidth={LW.emphasis + 6} />
    <Sm text="GENTLE" x={-W / 2} y={100} offset={[-1, 0]} /><Sm text="TIGHT" x={W / 2} y={100} offset={[1, 0]} />{f2 > 0.9 ? <Node x={W / 2 - 40} y={-30}><Line points={[[0, 0], [0, 60]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node> : null}</Node>,
    ambient: function* () { yield* waitFor(at(id, 0)); yield* f(1, 1.4, ease); }}; };
R.S35 = handover('S35', 0.0, 0.4);
R.S37 = handover('S37', 0.4, 0.8);
R.S38 = handover('S38', 0.8, 1.0);
R.S36 = () => { const d = sig(0); return {base: <Node><Node x={540} y={-60}><FrontSet s={0.62} p={d} cyl /></Node></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; };
R.S39 = () => { const u = sig(0); return {base: <Node y={-70}><Weave u={u} ampSig={() => 70 * Math.exp(-3 * u())} cycles={2.5} w={1500} g={52} /></Node>, ambient: function* () { yield* waitFor(at('S39', 0) - 0.2); yield* u(1, Math.max(2, dur('S39') - 1.2), linear); }}; };

// ================================================================ v3 maths
R.S41 = () => { const f = sig(0); return {base: <Node y={-90}><Line points={[[0, -200], [0, 140]]} stroke={GRID} lineWidth={LW.structure} /><OneWheel x={-480} s={0.75} /><Lab text="=" x={170} size={TY.number} />
    <Node x={400}><Rect width={380} height={200} stroke={C.chalk} lineWidth={LW.structure} /><Line points={Array.from({length: 60}, (_, i) => [-160 + 5.4 * i, 56 * Math.sin(i / 59 * 6.28 * 1.5)] as P)} stroke={C.chalk} lineWidth={LW.emphasis} end={f} /></Node></Node>, ambient: function* () { yield* waitFor(at('S41', 1)); yield* f(1, 1.4, ease); }}; };
const tlIcons = (yrs: number[], y: number) => <Node y={y - 110}>{yrs.map(yr => { const X = YEARX[yr]; return yr === 1821 ? <OneWheel x={X} y={0} s={0.28} /> : yr === 1855 ? <IconCone x={X} s={1.4} /> : yr === 1883 ? <IconWave x={X} s={1.6} /> : yr === 1937 ? <IconWorn x={X} s={1.6} /> : <IconFlange x={X} s={1.4} />; })}</Node>;
const TL = (p: any, yrs: number[], y = -20) => (
  <Node>
    <Line points={[[-760, y], [760, y]]} stroke={GRID} lineWidth={LW.emphasis} end={p} />
    {yrs.map(yr => <Node x={YEARX[yr]} y={y}><Circle size={26} fill={C.chalk} /><Mono text={String(yr)} y={46} size={TY.small_label} /></Node>)}
    {tlIcons(yrs, y)}
  </Node>
);
for (const [id, yrs] of [['S47', [1821, 1855]], ['S52', [1821, 1855, 1883]], ['S84', [1821, 1855, 1883, 1937]], ['S89', [1821, 1855, 1883, 1937, 2020]]] as any) {
  R[id] = () => { const n = sig(0); return {base: <Node>{TL(n, yrs, id === 'S84' || id === 'S89' ? 70 : -20)}</Node>, ambient: function* () { yield* n(1, 0.8, ease); }}; };
}
R.S42 = () => ({});
R.S44 = () => { const d = sig(0); return {base: <Node><OneWheel x={600} y={-100} s={0.8} p={d} />{TL(d, [1821], 190)}</Node>, ambient: function* () { yield* d(1, 0.9, ease); }}; };
R.S45 = () => { const u = sig(0), l = sig(0); return {base: <Node y={-190}><Weave u={u} amp={50} cycles={2.2} w={1400} g={40} />
    <Node y={150}><Line points={[[-700, 0], [-700 + 1400 * clamp(0), 0]]} /><Line points={() => [[-700, -20], [-700 + 1400 * l(), -20]]} stroke={C.chalk} lineWidth={LW.emphasis + 2} /><Line points={() => [[-700, 20], [-700 + 1400 * u(), 20]]} stroke={M} lineWidth={LW.emphasis + 2} /></Node></Node>,
    ambient: function* () { yield* all(u(1, dur('S45') - 0.3, linear), l(1, dur('S45') - 0.3, linear)); }, y0: 330}; };
R.S46 = () => { const u = sig(0); return {base: <Node y={-170}><Weave u={u} amp={50} cycles={2.2} w={1400} g={40} /></Node>, y0: 330, ambient: function* () { yield* u(1, dur('S46') - 0.3, linear); }}; };
R.S48 = () => { const d = sig(0); return {base: <Node><PlanTrack x={-560} y={250} R={700} straight={200} len={900} s={0.9} p={d} /><Node x={760} y={-40} scale={0.6}><Line points={[[-200, 140], [-200, -140]]} stroke={C.chalk} lineWidth={LW.structure} end={d} /><Line points={[[-200, 140], [200, 140]]} stroke={C.chalk} lineWidth={LW.structure} end={d} /><Line points={Array.from({length: 40}, (_, i) => [-200 + 10 * i, 140 - 270 * Math.pow(i / 39, 0.6)] as P)} stroke={C.chalk} lineWidth={LW.emphasis} end={d} /></Node></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; };
R.S49 = () => { const u = sig(60), d = sig(0); return {y0: 340, base: <Node><PlanTrack {...TRK} p={d} len={1500} /><Node x={TRK.x} y={TRK.y}><WSPlan u={u} /><WSPlan u={u} ghost shift={0} opacity={0.5} /></Node></Node>, ambient: function* () { yield* all(d(1, 0.6), u(1000, dur('S49'), linear)); }}; };
R.S50 = () => { const a = sig(0), b = sig(0); return {y0: 340, base: <Node y={-130}>
    <Node x={-420}><PlanTrack R={1500} straight={0} len={800} s={0.65} y={130} x={-250} /><Mono text="SHIFT 3.5 MM at 2 KM" y={-120} size={28} opacity={a} /><Rect x={20} y={20} width={14} height={80} fill={C.chalk} opacity={a} /></Node>
    <Node x={420}><PlanTrack R={700} straight={0} len={800} s={0.65} y={130} x={-250} /><Mono text="SHIFT 7 MM at 1 KM" y={-120} size={28} opacity={b} /><Rect x={20} y={20} width={14} height={160} fill={C.chalk} opacity={b} /></Node></Node>, ambient: function* () { yield* a(1, 0.5); yield* waitFor(Math.max(0, cu('S50', 1) - 0.5)); yield* b(1, 0.5); }}; };
R.S51 = () => { const s = sig(0); return {y0: 340, base: <Node y={-120}><PlanTrack R={700} straight={0} len={800} s={0.8} y={130} x={-320} /><Mono text="7 MM" x={() => 600 - 560 * s()} y={() => -60 + 40 * s()} size={TY.number} /><Rect x={-330} y={20} width={14} height={160} fill={C.chalk} opacity={s} /></Node>, ambient: function* () { yield* s(1, 1.2, ease); }}; };
R.S53 = () => { const u = sig(0); return {base: <Node y={-60}><Weave u={u} amp={56} cycles={3} w={1400} g={44} /></Node>, y0: 140, ambient: function* () { yield* u(1, dur('S53') - 0.2, linear); }}; };
R.S54 = () => { const u = sig(0), b = sig(0); return {y0: 340, base: <Node y={-100}><Weave u={u} amp={64} cycles={1.5} w={1400} /><Node opacity={b}><Bracket x0={-700} x1={0} y={-130} h={14} /><Sm text="ONE WAVELENGTH" x={-350} y={-170} color={C.chalk} /></Node></Node>, ambient: function* () { yield* u(1, 1.8, linear); yield* b(1, 0.6); }}; };
R.S55 = () => { const a = sig(0), b = sig(0); return {y0: 350, base: <Node><Node y={-260}><Weave u={a} amp={46} cycles={4.5} w={1400} g={34} rails={false} /></Node><Node y={-60}><Weave u={b} amp={46} cycles={2.2} w={1400} g={34} rails={false} /></Node></Node>,
    ambient: function* () { yield* all(a(1, 2.4, linear), b(1, 2.4, linear)); }}; };
R.S56 = () => { const u = sig(0), b = sig(0); return {y0: 330, base: <Node y={-120}><Weave u={u} amp={60} cycles={3} w={1400} /><Node opacity={b}><Bracket x0={-700 + 1400 / 3 * 0.0} x1={-700 + 1400 / 3} y={-120} h={16} /><Mono text="16.5 M" x={-700 + 700 / 3} y={-170} size={TY.small_label} /></Node></Node>, ambient: function* () { yield* u(1, 2.4, linear); yield* b(1, 0.6); }}; };
R.S57 = () => { const u = sig(0), c = sig(0); return {y0: 330, base: <Node y={-120}><Weave u={u} amp={60} cycles={3.4} w={1400} /><Node opacity={c}><Bracket x0={-700} x1={-700 + 1400 * (1.7 / 3.4)} y={-130} h={14} /><Mono text="1 S" x={-700 + 350} y={-175} size={TY.small_label} /></Node></Node>, ambient: function* () { yield* all(u(1, 3.4, linear), (function* () { yield* waitFor(0.6); yield* c(1, 0.5); })()); }}; };
R.S58 = () => { const b = sig(0); return {y0: 330, base: <Node>{TL(1, [1821, 1855, 1883], -20)}<Node opacity={b}><Bracket x0={YEARX[1821]} x1={YEARX[1883]} y={-40} h={24} /></Node></Node>, ambient: function* () { yield* waitFor(0.4); yield* b(1, 1.0); }}; };
R.S59 = () => { const r = sig(0), u = sig(0); return {base: <Node y={-100}><Line points={[[-760, 0], [760, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[0, -250], [0, 250]]} stroke={M} lineWidth={LW.structure} lineDash={[14, 12]} />
    <Node x={-380}><Weave w={700} ampSig={() => 56 * (1 - 0.95 * u())} cycles={2.2} u={1} g={30} rails={false} /></Node><Node x={380}><Weave w={700} ampSig={() => 30 + 70 * u()} cycles={2.2} u={1} g={30} rails={false} /></Node></Node>, ambient: function* () { yield* u(1, 3, ease); }}; };
R.S60 = () => ({base: <Node y={-100}><Line points={[[-760, 0], [760, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[0, -250], [0, 250]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={[[-120, -260], [120, -260]]} stroke={C.chalk} lineWidth={LW.emphasis + 2} /><Node x={-380}><Weave w={700} amp={4} cycles={2.2} u={1} g={30} rails={false} /></Node><Node x={380}><Weave w={700} amp={90} cycles={2.2} u={1} g={30} rails={false} /></Node></Node>});
const coach = (j: number) => (): Tpl => { const x = sig(0); return {y0: 340, base: <Node y={-80}>
    <Line points={[[-860, 90], [860, 90]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[-860, -90], [860, -90]]} stroke={GRID} lineWidth={LW.emphasis} />
    <Node x={() => (j ? 14 * Math.sin(T() * 30) : 0)} y={() => (j ? 6 * Math.sin(T() * 41) : 0)}>
      <Rect width={720} height={150} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
      {[-150, 150].map(X => <Node x={X}><Rect y={-92} width={56} height={14} stroke={C.chalk} lineWidth={LW.structure} /><Rect y={92} width={56} height={14} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[0, -92], [0, 92]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node>)}
      <Line points={[[-150, 0], [150, 0]]} stroke={M} lineWidth={LW.hairline} /></Node>
    {j ? [-1, 1].map(sd => <Node x={sd * 440}>{[0, 1, 2].map(i => <Line points={() => Array.from({length: 14}, (_, q) => [(q % 2 ? 9 : -9) * (1 + 0.3 * Math.sin(T() * 40 + i)), -50 + i * 50 + q * 3] as P)} stroke={M} lineWidth={LW.structure} />)}</Node>) : null}</Node>}; };
R.S61 = coach(0); R.S62 = coach(1);
R.S63 = () => { const u = sig(0); return {base: <Node y={-90}><Weave u={u} ampSig={() => 40 + 120 * u()} cycles={5} w={1500} g={60} /></Node>, y0: 330, ambient: function* () { yield* u(1, dur('S63') - 0.2, linear); }}; };
R.S64 = () => { const d = sig(0); return {base: <Node y={-110}><OneWheel x={-420} s={0.9} p={d} tan={1} /><Node x={420}><Weave w={560} amp={46} cycles={2} u={1} g={44} rails={false} /></Node></Node>, y0: 350, ambient: function* () { yield* d(1, 0.8); }}; };

// ================================================================ v4 compromise
const SS = (id: string, a0: number, a1: number, k0: number, k1: number) => (): Tpl => { const t = sig(a0), kk = sig(k0); return {base: <Node y={-190}>
    <Seesaw tilt={() => t()} wpos={() => 300 - 560 * clamp((t() + 7) / 14)} y={-20} /><Node x={-420} y={230}><Line points={[[-120, 0], [120, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={arc(-120, 0, 160, -20, 20, 12).map(p => p) as P[]} stroke={M} lineWidth={LW.structure} /></Node>
    <Node x={420} y={230}><IconWave s={2} c={C.chalk} /></Node>
    <Node y={250}><Line points={[[-130, 0], [130, 0], [130, -30 - 40 * 0]]} closed stroke={C.chalk} lineWidth={LW.structure} /><Circle x={() => -130 + 260 * kk()} y={0} size={26} fill={C.chalk} /><Sm text="TAPER" y={50} /></Node></Node>,
    ambient: function* () { yield* waitFor(at(id, 0)); yield* all(t(a1, 1.6, ease), kk(k1, 1.6, ease)); }}; };
R.S66 = SS('S66', 0, -7, 0.5, 0.9); R.S67 = SS('S67', -7, -7, 0.9, 0.9); R.S68 = SS('S68', -7, 7, 0.9, 0.1);
R.S69 = () => ({base: <Node scale={0.6} y={-250} x={420}><Seesaw tilt={-7} wpos={-250} /></Node>});
R.S70 = () => { const b = sig(0); return {base: <Node y={-80}><Line points={[[-420, 160], [420, 160]]} stroke={GRID} lineWidth={LW.emphasis} /><Rect x={-180} y={() => 160 - 70 - 140 * b()} width={140} height={() => 140 + 280 * b()} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Sm text="FORCES" x={-180} y={210} /><Node x={200}><IconCone s={2} /><Mono text={() => 'TAPER x' + (1 + b()).toFixed(1)} y={100} size={28} /></Node></Node>, ambient: function* () { yield* b(1, 1.4, ease); }}; };
R.S71 = () => { const b = sig(0); return {base: <Node y={-80}><Line points={[[-420, 160], [420, 160]]} stroke={GRID} lineWidth={LW.emphasis} /><Rect x={-180} y={-60} width={140} height={440} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
    <Rect x={180} y={-20} width={140} height={280} stroke={M} lineWidth={LW.structure} lineDash={[12, 10]} /><Rect x={180} y={() => 20 - 160 * (1 - b()) / 2 - 40} width={140} height={() => 280 - 160 * b()} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Sm text="FORCES" x={-180} y={210} /><Sm text="START SPEED" x={180} y={210} /></Node>, ambient: function* () { yield* b(1, 1.4, ease); }}; };
R.S72 = () => { const d = sig(0); return {base: <Node x={470} y={-70}><Rect width={560} height={290} stroke={C.chalk} lineWidth={LW.structure} end={d} />{[-1, 1].map(sx => <Node x={sx * 150}><Rect y={-130} width={50} height={14} stroke={C.chalk} lineWidth={LW.structure} /><Rect y={130} width={50} height={14} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[0, -130], [0, 130]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node>)}</Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; };
R.S73 = () => { const a = sig(0), b = sig(0); return {base: <Node y={-120}><Line points={[[0, -250], [0, 150]]} stroke={C.chalk} lineWidth={LW.structure} />
    <Node x={-420} opacity={a}><Weave w={500} amp={40} cycles={2} u={1} g={30} rails={false} /><Lab text="STABILITY" y={170} size={TY.small_label} /></Node>
    <Node x={420} opacity={b}><PlanTrack R={500} straight={0} len={640} s={0.55} x={-200} y={100} /><Lab text="CURVING" y={170} size={TY.small_label} /></Node></Node>, y0: 330, ambient: function* () { yield* a(1, 0.8); yield* waitFor(0.6); yield* b(1, 0.8); }}; };
const wedge = (taper: number, col: any = C.chalk, dash?: any) => <Line points={[[-300, -110], [300, -110 + taper], [300, 110 - taper], [-300, 110]]} closed stroke={col} lineWidth={LW.emphasis} lineDash={dash} />;
R.S74 = () => { const a = sig(0); return {base: <Node y={-120}><Line points={[[-700, 140], [700, 140]]} stroke={GRID} lineWidth={LW.emphasis} /><Node x={-340}><Node y={-30} scale={0.5}>{wedge(70)}</Node><Mono text="1 IN 20" y={140} size={TY.small_label} /><Circle y={140 + 0} size={0} /></Node><Node x={340} opacity={a}><Node y={-30} scale={0.5}>{wedge(30)}</Node><Mono text="1 IN 40" y={140} size={TY.small_label} /></Node></Node>, ambient: function* () { yield* a(1, 0.7); }}; };
R.S75 = () => { const x = sig(-1100); return {y0: 340, base: <Node y={-40}>
    <Line points={[[-960, 150], [960, 150]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[-960, 184], [960, 184]]} stroke={GRID} lineWidth={LW.emphasis} />
    {Array.from({length: 22}, (_, i) => <Line points={() => { const xx = -1000 + ((i * 100 - T() * 700) % 2200 + 2200) % 2200 - 100; return [[xx, 150], [xx - 20, 184]]; }} stroke={GRID} lineWidth={LW.emphasis} />)}
    <Node x={x} scale={1.6}><Line points={[[-420, 90], [-420, -70], [-130, -95], [210, -55], [330, 90]]} closed stroke={C.chalk} lineWidth={LW.emphasis} fill={PANEL} /><Line points={[[330, 90], [490, 76], [545, 40], [450, 14], [335, 6]]} stroke={C.chalk} lineWidth={LW.structure} />
      {[-300, -90, 120].map(wx => <Rect x={wx} y={-30} width={70} height={36} stroke={M} lineWidth={LW.hairline + 1} />)}{[-330, -60, 210].map(wx => <Rect x={wx} y={118} width={60} height={26} stroke={C.chalk} lineWidth={LW.structure} />)}</Node>
    {[0, 1, 2, 3, 4].map(i => <Line points={() => [[-900 + i * 380 - (T() * 900) % 380, -120 + i * 30], [-700 + i * 380 - (T() * 900) % 380, -120 + i * 30]]} stroke={GRID} lineWidth={LW.structure} />)}</Node>, ambient: function* () { yield* x(-80, dur('S75'), linear); }}; };
R.S76 = () => { const sl = sig(0.14), g = sig(0); return {y0: 340, base: <Node y={-110}><OneWheel x={-120} s={1.4} slope={0.14} ghost rail={false} color={M} /><OneWheel x={-120} s={1.4} slope={() => sl()} tan={g} />
    <Node x={520} y={80} opacity={g}><Line points={[[-200, 0], [200, 0], [200, -10]]} closed stroke={C.chalk} lineWidth={LW.emphasis} /><Mono text="1 IN 40" y={-60} size={TY.small_label} /><Line points={[[-200, 0], [200, 0], [200, -20]]} closed stroke={M} lineWidth={LW.structure} lineDash={[8, 8]} /></Node></Node>,
    ambient: function* () { yield* waitFor(0.3); yield* all(sl(0.07, 1.8, ease), g(1, 1.0)); }}; };
R.S77 = () => { const d = sig(0); return {base: <Node y={-110} x={60}><Rect width={720} height={440} stroke={C.chalk} lineWidth={LW.structure} end={d} />{[-1, 1].map(sy => <Node y={sy * 160}><Rect x={-340} width={60} height={26} stroke={C.chalk} lineWidth={LW.structure} /><Rect x={340} width={60} height={26} stroke={C.chalk} lineWidth={LW.structure} /><Line points={[[-340, 0], [340, 0]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node>)}
    <Line points={[[-200, -160], [-200, 160]]} stroke={M} lineWidth={LW.structure} lineDash={[10, 8]} /><Line points={[[200, -160], [200, 160]]} stroke={M} lineWidth={LW.structure} lineDash={[10, 8]} /></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; };
R.S78 = () => { const b = sig(0); return {base: <Node y={-60}><Line points={[[-420, 160], [420, 160]]} stroke={GRID} lineWidth={LW.emphasis} /><Rect x={-180} y={-60} width={140} height={440} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Rect x={180} y={20} width={140} height={280} stroke={M} lineWidth={LW.structure} lineDash={[12, 10]} /><Rect x={180} y={() => 20 - 120 * b()} width={140} height={() => 280 + 240 * b()} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Sm text="FORCES" x={-180} y={210} /><Sm text="START SPEED" x={180} y={210} /></Node>, ambient: function* () { yield* b(1, 1.4, ease); }}; };
R.S79 = () => { const w = sig(0), k = sig(0.07); return {y0: 340, base: <Node y={-110}><OneWheel x={-420} s={1.0} slope={0.07} ghost rail={false} color={M} /><OneWheel x={100} s={1.4} hollow={w} slope={() => k()} />
    <Line points={[[-250, 80], [-60, 80]]} stroke={C.chalk} lineWidth={LW.hairline + 1} lineDash={[10, 8]} /></Node>, ambient: function* () { yield* waitFor(0.4); yield* all(w(1, dur('S79') - 0.8, ease), k(0.14, dur('S79') - 0.8, ease)); }}; };

// ================================================================ v5 profile
R.S81 = () => { const w = sig(0); return {base: <Node y={-100}><OneWheel x={-100} s={1.5} hollow={w} slope={0.14} /></Node>, ambient: function* () { yield* w(1, dur('S81') - 0.4, ease); }}; };
R.S82 = () => ({base: <Node y={-100}><OneWheel x={-380} s={0.85} /><OneWheel x={260} s={0.85} hollow={1} /></Node>});
R.S83 = () => { const g = sig(0); return {base: <Node y={-100}><OneWheel x={-100} s={1.15} hollow={1} slope={0.14} tan={1} /><Line points={[[-220, 190], [320, 120]]} stroke={M} lineWidth={LW.hairline + 1} lineDash={[10, 8]} opacity={g} /></Node>, ambient: function* () { yield* g(1, 1.0); }}; };
R.S85 = () => { const d = sig(0); return {base: <Node x={600} y={-90}><OneWheel s={0.8} hollow={1} p={d} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; };
R.S86 = () => { const d = sig(0); return {y0: 340, base: <Node y={-110}><OneWheel x={-420} s={0.75} color={M} /><Strike x={-380} y={20} w={300} /><OneWheel x={260} s={0.85} hollow={1} p={d} /></Node>, ambient: function* () { yield* d(1, 1.2); }}; };
R.S87 = () => { const d = sig(0); return {base: <Node y={-100}><OneWheel x={-100} s={1.5} hollow={1} ghost color={M} rail={false} p={d} /><OneWheel x={-100} s={1.5} slope={0.14} p={1} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; };
R.S88 = () => { const d = sig(0); return {base: <Node x={600} y={-90}><OneWheel s={0.8} hollow={0.7} p={d} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; };
R.S90 = () => { const w = sig(0); return {base: <Node y={-100}><OneWheel x={-100} s={1.5} hollow={1} ghost color={M} /><OneWheel x={-100} s={1.5} hollow={0.7} p={w} /></Node>, ambient: function* () { yield* waitFor(at('S90', 0) + 2.5); yield* w(1, 1.0); }}; };
R.S91 = () => { const b = sig(0); return {y0: 330, base: <Node y={-60} x={80}><Rect x={-420} y={-90} width={560} height={90} fill={M} offset={[-1, 0]} /><Rect x={-420} y={70} width={() => 560 * (1 - 0.4 * b())} height={90} fill={C.chalk} offset={[-1, 0]} />
    <Sm text="AAR1B" x={-440} y={-90} offset={[1, 0]} /><Sm text="AAR2A" x={-440} y={70} offset={[1, 0]} /></Node>, ambient: function* () { yield* waitFor(at('S91', 0)); yield* b(1, 1.4, ease); }}; };
R.S92 = () => { const t = sig(0); return {base: <Node y={-100}><OneWheel x={-100} s={1.1} hollow={0.7} /><Node opacity={t}>{Array.from({length: 11}, (_, i) => <Line points={[[-100 - 110 * 1.1 + i * 30, 190 - 18], [-100 - 110 * 1.1 + i * 30, 190 - 40]]} stroke={C.chalk} lineWidth={LW.emphasis} />)}</Node></Node>, ambient: function* () { yield* t(1, 1.4, ease); }}; };
R.S93 = () => { const s = sig(0); return {y0: 340, base: <Node y={-90}>{[0, 1, 2].map(i => <Node x={-420 + 420 * i} y={0}><OneWheel s={0.5} hollow={0.8 + 0.1 * i} slope={0.14 - 0.01 * i} rail={false} x={() => 0} /></Node>)}</Node>, ambient: function* () { yield* s(1, 1); }}; };
R.S94 = () => ({base: <Node y={-110} x={60}><OneWheel s={0.9} hollow={0.7} /><Rect x={420} y={-10} width={90} height={90} stroke={C.chalk} lineWidth={LW.emphasis} lineDash={[14, 10]} /></Node>, y0: 340});

// ================================================================ close
R.S96 = () => { const u = sig(60), d = sig(0); return {y0: 340, base: <Node><PlanTrack {...TRK} p={d} len={1500} /><Node x={TRK.x} y={TRK.y}><WSPlan u={u} shift={14} /><WSPlan u={u} ghost opacity={0.7} /></Node></Node>, ambient: function* () { yield* all(d(1, 0.6), u(1000, dur('S96'), linear)); }}; };
R.S97 = () => { const ps = [sig(0), sig(0), sig(0)]; return {noText: true, base: <Node>{['SENSOR', 'MOTOR', 'COMPUTER'].map((t, i) => <Node y={-170 + 120 * i}><Big text={t} size={TY.title} opacity={() => Math.min(1, ps[i]() * 2)} /><Strike w={t.length * 56} p={() => clamp(ps[i]() * 2 - 1)} /></Node>)}<FrontSet y={340} s={0.4} x={0} /></Node>,
    ambient: function* () { for (let i = 0; i < 3; i++) { yield* waitFor(i === 0 ? at('S97', 0) : Math.max(0.2, cu('S97', i) - cu('S97', i - 1))); yield* ps[i](1, 0.8); } }}; };
R.S98 = () => ({base: <Node y={-110}><IconCone x={-640} y={-0} s={1.6} /><IconWave x={-640} y={110} s={1.6} /><OneWheel x={380} s={0.8} /></Node>, y0: 280});
R.S99 = () => ({base: <Node y={-170}><OneWheel x={-380} s={0.6} slope={0.24} /><OneWheel x={300} s={0.6} slope={0.07} /></Node>, y0: 400});
R.S100 = () => ({noTags: true, base: <Node>{TAGS6.map((t, i) => <Mono text={t} x={-300} y={-300 + 70 * i} size={TY.small_label} offset={[-1, 0]} color={i === 5 ? C.chalk : M} />)}<OneWheel x={420} y={-120} s={0.8} hollow={0.7} /></Node>});
R.S102 = () => { const d = sig(0); return {noTags: true, y0: 150, base: <Node y={-220}><OneWheel s={0.6} p={d} x={0} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; };
R.S103 = () => ({noTags: true, y0: -330, base: <Node><Rect x={-500} y={120} width={560} height={315} stroke={C.chalk} lineWidth={LW.structure} /><Rect x={500} y={120} width={560} height={315} stroke={C.chalk} lineWidth={LW.structure} /></Node>});

// scenes drawn in the overlays project over a Blender hero (episode project shows a blank slate there)
export const HEROES = ['S00c', 'S14', 'S22', 'S23', 'S25', 'S32', 'S33', 'S42', 'S43', 'S101'];

export const ANIM: Record<string, () => Built> = new Proxy({} as Record<string, () => Built>, {
  get: (_t, id: string) => () => {
    if (CARDS.has(id)) return card(id);
    return buildScene(id, (R[id] ?? (() => ({})))());
  },
});
