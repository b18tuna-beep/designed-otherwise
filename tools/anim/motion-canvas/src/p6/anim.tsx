// P6 scene registry: one template per scene id (diagram + timing); scenes with no entry get the tag stack and their text.
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, Big, M, P, arc, Bracket, Strike, clamp, sig, ease, to, cue, dur, meta, buildScene, Tpl, TAGS6, CARDS, NAMES, typed, all, waitFor, TagStack, linear} from './scene';
import type {Built} from './motion';
import {T} from '../lib/clock';
import {CurvePlan, Cone, Dots, Drums, Glyph, GRID, PANEL, Seesaw, Timeline, Trace, Tread, WheelOnRail, YEARX} from './draw';

const at = (id: string, i: number) => Math.max(0, cue(id, Math.min(i, (meta(id).cues.length || 1) - 1)) - 0.3);
const I = (...a: any[]) => a.filter(Boolean);

// ---- version changelog card (full screen), rows type on at the cues
const card = (id: string): Built => {
  const m = meta(id);
  const rows: string[] = m.text;
  const title = rows[0];
  const ps = rows.slice(1).map(() => sig(0));
  const strike = id === 'S95' ? null : null;
  const base = (
    <Node>
      <Rect width={1500} height={780} y={20} fill={PANEL} stroke={C.chalk} lineWidth={LW.structure} radius={12} />
      <Big text={title} y={-250} size={title.length > 20 ? 64 : 88} />
      {rows.slice(1).map((r, i) => <Mono text={typed(ps[i], r)} x={-660} y={-110 + 100 * i} size={TY.small_label} offset={[-1, 0]} color={/^KNOWN/.test(r) ? C.chalk : M} />)}
      {id === 'S95' ? <Node y={-100}><TagStack tags={[...TAGS6].reverse()} /></Node> : null}
    </Node>
  );
  return {base, steps: ps.map(p => to(p, 1, 0.9)), drift: false};
};

type F = () => Tpl;
const R: Record<string, F> = {
  S00a: () => { const d = sig(0), x = sig(0); return {noText: true, noTags: true, base: <Node y={-40}><WheelOnRail s={1.5} p={d} lipW={LW.emphasis} cut={x} /></Node>,
    ambient: function* () { yield* d(1, 1.0, ease); yield* waitFor(Math.max(0, cue('S00a', 2) - 1.0)); yield* x(1, 0.5, ease); } }; },
  S00b: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} /><Glyph x={420} y={-40} rot={-40} s={1.6} /></Node>, ambient: function* () { yield* d(1, 1.2, ease); }}; },
  S00d: () => { const d = sig(0), b = sig(0); return {base: <Node y={-60}><Circle size={420} stroke={C.chalk} lineWidth={LW.structure} end={d} /><Circle size={436} stroke={C.chalk} lineWidth={LW.structure} end={d} />
    <Node opacity={b}><Bracket x0={-6} x1={6} y={-226} h={26} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S00d', 0)); yield* d(1, 1.2, ease); yield* waitFor(0.1); yield* b(1, 0.5); } }; },
  S00e: () => { const a = sig(0), b = sig(0); return {base: <Node y={-80}>
    <Node x={-260} opacity={() => Math.min(1, a() * 2)}><Circle size={150} stroke={C.chalk} lineWidth={LW.structure} /><Circle size={50} stroke={C.chalk} lineWidth={LW.structure} /><Strike w={260} p={() => clamp(a() * 2 - 1)} /></Node>
    <Node x={260} opacity={() => Math.min(1, b() * 2)}><Circle size={150} stroke={C.chalk} lineWidth={LW.structure} /><Rect width={70} height={24} y={0} stroke={C.chalk} lineWidth={LW.structure} /><Strike w={260} p={() => clamp(b() * 2 - 1)} /></Node></Node>,
    ambient: function* () { yield* waitFor(at('S00e', 0)); yield* a(1, 1.0); yield* waitFor(0.1); yield* b(1, 1.0); } }; },
  S00f: () => { const d = sig(0); return {base: <Node y={-90}><Line points={[[-600, 0], [600, 0]]} stroke={M} lineWidth={LW.hairline} lineDash={[14, 12]} /><Glyph x={-420} y={0} s={1.4} />
    <Line points={arc(150, 90, 100, 180, 360).concat([[250, 90]])} stroke={C.chalk} lineWidth={LW.emphasis} end={d} /></Node>, ambient: function* () { yield* waitFor(at('S00f', 1)); yield* d(1, 0.8); } }; },
  S00g: () => { const sw = sig(0), r = sig(0); const m = meta('S00g'); return {noText: true, base: <Node>
    <Node y={-170}><Line points={[[-500, 0], [500, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={() => [[-500, 0], [-500 + 1000 * r(), 0]]} stroke={C.chalk} lineWidth={LW.emphasis} /></Node>
    <Big text="THE FIX" y={40} size={88} opacity={() => 1 - sw()} /><Big text="THE PROBLEM" y={40} size={88} opacity={() => sw()} /></Node>,
    ambient: function* () { yield* waitFor(at('S00g', 0)); yield* r(1, 1.4); yield* waitFor(Math.max(0, cue('S00g', 1) - at('S00g', 0) - 1.4)); yield* sw(1, 0.1); } }; },
  S00h: () => { const ps = TAGS6.map(() => sig(0)), b = sig(0); return {noTags: true, y0: 420, base: <Node>
    {TAGS6.map((t, i) => <Mono text={t} x={-300} y={-300 + 70 * i} size={TY.small_label} offset={[-1, 0]} opacity={ps[i]} />)}
    <Line points={[[-340, -330], [-340, 80]]} stroke={C.chalk} lineWidth={LW.structure} end={b} /><Mono text="6" x={-400} y={-120} size={TY.number} opacity={b} /></Node>,
    ambient: function* () { yield* waitFor(at('S00h', 1)); for (const p of ps) { yield* p(1, 0.35); } yield* b(1, 0.5); } }; },
  S00i: () => { const d = sig(0); return {noTags: true, base: <Node><Line points={[[-300, -150], [-300, 20]]} stroke={C.chalk} lineWidth={LW.hairline + 1} end={d} />
    <Mono text="v1  FIX: LIP" x={-260} y={-190} size={TY.small_label} offset={[-1, 0]} opacity={d} /><Mono text="v2  BUG: THE FIX" x={-260} y={50} size={TY.small_label} offset={[-1, 0]} color={M} opacity={d} /></Node>,
    ambient: function* () { yield* waitFor(at('S00i', 0)); yield* d(1, 0.9); } }; },

  S02: () => { const d = sig(0); return {base: <Node y={-90}><Drums p={d} s={0.8} notch={() => 0} /></Node>, ambient: function* () { yield* d(1, 1.2, ease); }}; },
  S03: () => { const d = sig(0); return {base: <Node y={-100}><Drums p={d} s={0.8} notch={() => T() * 0.8} /></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; },
  S04: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} r={800} cx={-200} cy={820} /><Glyph x={-190} y={-40} rot={4} s={1.3} /></Node>, ambient: function* () { yield* d(1, 1.2, ease); }}; },
  S05: () => { const d = sig(0), tk = sig(0); return {base: <Node y={-90}><Drums p={d} s={0.8} notch={() => T() * 1.2} /></Node>, ambient: function* () { yield* d(1, 0.6, ease); }}; },
  S06: () => { const d = sig(0), h = sig(0); return {base: <Node y={-100}><Drums p={d} s={0.8} hatch={h} notch={() => T()} /></Node>, ambient: function* () { yield* d(1, 0.5); yield* waitFor(0.4); yield* h(1, 0.6); }}; },
  S07: () => { const sh = sig(0), d = sig(1); return {base: <Node y={-100}><Drums p={d} s={0.8} shift={() => sh() * 140} /></Node>, ambient: function* () { yield* waitFor(at('S07', 0)); yield* sh(1, 1.2, ease); }}; },
  S08: () => { const d = sig(1); return {base: <Node y={-100}><Drums p={d} s={0.8} shift={120} /></Node>}; },
  S11: () => { const d = sig(0), g = sig(0); return {base: <Node y={-110}><Node opacity={() => g() * 0.9}><WheelOnRail s={1.1} x={-150} rail={false} color={M} p={1} /></Node><WheelOnRail s={1.1} p={d} lipW={LW.emphasis + 2} /></Node>,
    ambient: function* () { yield* d(1, 1.0, ease); yield* waitFor(Math.max(0, cue('S11', 0) + 1.5)); yield* g(1, 0.7); }}; },
  S12: () => { const d = sig(1); return {base: <Node y={-60}><WheelOnRail s={0.9} p={d} lipW={LW.emphasis + 2} /></Node>, y0: 120}; },
  S13: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} r={500} cx={-100} cy={620} a0={-95} a1={-20} /><Glyph x={-100 + 500 * Math.cos(-60 * Math.PI / 180)} y={620 + 500 * Math.sin(-60 * Math.PI / 180)} rot={30} s={1.5} /></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; },
  S15: () => { const d = sig(1); return {base: <Node y={-110}><WheelOnRail s={1.1} p={d} lipW={LW.emphasis + 2} /></Node>}; },
  S17: () => { const d = sig(0); return {base: <Node y={-100}><Cone p={d} s={1.1} /><Lab text="WIDER" x={-420} y={-220} size={TY.small_label} /><Lab text="NARROWER" x={420} y={-170} size={TY.small_label} /></Node>, ambient: function* () { yield* d(1, 1.0, ease); }}; },
  S18: () => { const d = sig(1); return {base: <Node y={-100}><Cone p={d} s={1.1} bracket /></Node>}; },
  S19: () => { const d = sig(0); return {base: <Timeline years={[1821]} p={d} />, ambient: function* () { yield* d(1, 1.2, ease); }}; },
  S20: () => ({base: <Timeline years={[1821]} />}),
  S21: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} r={800} cx={-200} cy={820} /><Glyph x={-200 + 800 * Math.cos(-78 * Math.PI / 180)} y={820 + 800 * Math.sin(-78 * Math.PI / 180)} rot={12} s={1.3} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; },
  S24: () => { const d = sig(0); return {base: <Node y={-80}>
    <Ln pts={arc(-300, 300, 420, -60, 20)} p={d} /><Ln pts={arc(-300, 300, 260, -60, 20)} p={d} />
    <Ln pts={arc(-300, 300, 420, 0, 360)} color={M} w={LW.hairline} dash={[14, 12]} p={d} /><Ln pts={arc(-300, 300, 260, 0, 360)} color={M} w={LW.hairline} dash={[14, 12]} p={d} />
    <Ln pts={[[-300, 300], [-300 + 420 * Math.cos(-0.5), 300 + 420 * Math.sin(-0.5)]]} p={d} color={M} w={LW.hairline} /></Node>, ambient: function* () { yield* d(1, 1.6, ease); }}; },
  S26: () => { const d = sig(0), a = sig(0), b = sig(0), c = sig(0); return {base: <Node y={-120}><Cone x={-300} s={0.7} p={d} />
    {[['SENSOR', a], ['MOTOR', b], ['MOVING PART', c]].map(([t, s]: any, i) => <Node x={260} y={-100 + 90 * i}><Lab text={t} size={TY.small_label} opacity={s} /><Strike w={t.length * 22} p={s} /></Node>)}</Node>,
    ambient: function* () { yield* d(1, 0.8); yield* waitFor(0.6); yield* a(1, 0.5); yield* waitFor(0.4); yield* b(1, 0.5); yield* waitFor(0.4); yield* c(1, 0.5); }}; },
  S27: () => ({base: <Rect width={1000} height={360} y={330} stroke={C.chalk} lineWidth={LW.structure} radius={10} />, y0: 260}),
  S28: () => { const d = sig(0); return {base: <Node y={-100}><Ln pts={[[-420, -60], [420, -60]]} p={d} w={LW.emphasis} /><Rect x={-420} width={90} height={260} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Rect x={420} width={90} height={260} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
    <Ln pts={[[-420, 170], [420, 170]]} color={M} w={LW.hairline} p={d} /><Sm text="about 5 FT APART" y={205} /></Node>, ambient: function* () { yield* d(1, 1.0); }, y0: 330}; },
  S29: () => { const d = sig(0); return {base: <Node><Ln pts={arc(-1100, 600, 1000, -28, 0)} p={d} w={LW.emphasis} /><Rect x={420} y={-40} width={26} height={220} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /></Node>, ambient: function* () { yield* d(1, 1.2); }}; },
  S30: () => { const d = sig(0); return {base: <Node y={-90}><Rect x={0} width={700} height={50} stroke={C.chalk} lineWidth={LW.structure} /><Rect x={-350 + 241} y={0} width={4} height={80} fill={C.chalk} /><Sm text="1 MM RULER" y={-60} /></Node>}; },
  S34: () => { const d = sig(0); return {base: <Node y={-110}><WheelOnRail s={1.1} p={d} /><Bracket x0={-62} x1={-10} y={230} h={14} /></Node>, ambient: function* () { yield* d(1, 0.9); }}; },
  S35: () => { const f = sig(0); return {base: <Node y={-80}><Line points={[[-700, 0], [700, 0]]} stroke={GRID} lineWidth={LW.emphasis + 4} /><Line points={() => [[-700, 0], [-700 + 560 * f(), 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} />
    <Sm text="GENTLE" x={-700} y={50} offset={[-1, 0]} /><Sm text="TIGHT" x={700} y={50} offset={[1, 0]} /></Node>, ambient: function* () { yield* waitFor(at('S35', 0)); yield* f(1, 1.4, ease); }}; },
  S37: () => { const f = sig(0); return {base: <Node y={-80}><Line points={[[-700, 0], [700, 0]]} stroke={GRID} lineWidth={LW.emphasis + 4} /><Line points={[[-700, 0], [-140, 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} /><Line points={() => [[-140, 0], [-140 + 700 * f(), 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} lineDash={[26, 10]} />
    <Sm text="GENTLE" x={-700} y={50} offset={[-1, 0]} /><Sm text="TIGHT" x={700} y={50} offset={[1, 0]} /></Node>, ambient: function* () { yield* waitFor(at('S37', 0)); yield* f(1, 1.4, ease); }}; },
  S38: () => ({base: <Node y={-80}><Line points={[[-700, 0], [700, 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 4} /><Line points={[[560, 0], [700, 0]]} stroke={C.chalk} lineWidth={LW.emphasis + 10} /><Sm text="GENTLE" x={-700} y={50} offset={[-1, 0]} /><Sm text="TIGHT" x={700} y={50} offset={[1, 0]} /></Node>}),
  S39: () => { const x = sig(0); return {base: <Node y={-90}><Line points={[[-760, 0], [760, 0]]} stroke={M} lineWidth={LW.hairline} lineDash={[14, 12]} /><Line points={[[-760, -40], [760, -40]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[-760, 40], [760, 40]]} stroke={GRID} lineWidth={LW.emphasis} />
    <Node x={0} y={() => 18 * (1 - x())}><Glyph rot={90} s={1.3} /></Node></Node>, ambient: function* () { yield* waitFor(at('S39', 0)); yield* x(1, 1.6, ease); }}; },
  S41: () => ({base: <Node y={-100}><Line points={[[0, -200], [0, 120]]} stroke={GRID} lineWidth={LW.structure} /><Cone x={-420} s={0.5} /><Lab text="=" x={420} size={TY.number} /><Rect x={500} width={120} height={100} stroke={C.chalk} lineWidth={LW.structure} /></Node>}),
  S47: () => ({base: <Timeline years={[1821, 1855]} />}), S52: () => ({base: <Timeline years={[1821, 1855, 1883]} />}), S84: () => ({base: <Timeline years={[1821, 1855, 1883, 1937]} />}),
  S89: () => ({base: <Timeline years={[1821, 1855, 1883, 1937, 2020]} />}),
  S44: () => ({base: <Timeline y={-250} years={[1821]} />}),
  S49: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} r={800} cx={-200} cy={820} /><Glyph x={-200 + 800 * Math.cos(-70 * Math.PI / 180)} y={820 + 800 * Math.sin(-70 * Math.PI / 180)} rot={20} s={1.2} /></Node>, ambient: function* () { yield* d(1, 1.0); }, y0: 330}; },
  S50: () => ({base: <Node y={-90}><CurvePlan cx={-700} cy={900} r={1000} a0={-70} a1={-45} /><CurvePlan cx={200} cy={600} r={500} a0={-120} a1={-60} /></Node>}),
  S54: () => { const d = sig(0); return {base: <Trace y={-90} p={d} cycles={1.5} />, ambient: function* () { yield* d(1, 1.8, ease); }, y0: 330}; },
  S55: () => { const d = sig(0); return {base: <Node><Trace y={-250} p={d} cycles={4.5} amp={50} /><Trace y={-50} p={d} cycles={2.2} amp={50} /></Node>, ambient: function* () { yield* d(1, 2.0, ease); }}; },
  S56: () => { const d = sig(0); return {base: <Node><Trace y={-130} p={d} cycles={3} /><Bracket x0={-650} x1={-210} y={-20} h={14} /></Node>, ambient: function* () { yield* d(1, 2.0, ease); }}; },
  S57: () => { const d = sig(0); return {base: <Trace y={-120} p={d} cycles={3.4} />, ambient: function* () { yield* d(1, 3.0, linear); }}; },
  S58: () => ({base: <Node><Timeline years={[1821, 1855, 1883]} /><Bracket x0={YEARX[1821]} x1={YEARX[1883]} y={80} h={20} /></Node>}),
  S59: () => { const d = sig(0); return {base: <Node y={-100}><Line points={[[-760, 0], [760, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[0, -250], [0, 250]]} stroke={M} lineWidth={LW.structure} lineDash={[14, 12]} />
    <Trace x={-380} y={0} w={700} amp={2} p={d} cycles={2} /><Trace x={380} y={0} w={700} amp={90} p={d} cycles={2} /></Node>, ambient: function* () { yield* d(1, 1.6, ease); }}; },
  S60: () => ({base: <Node y={-100}><Line points={[[-760, 0], [760, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[0, -250], [0, 250]]} stroke={C.chalk} lineWidth={LW.emphasis} /><Line points={[[-80, -270], [80, -270]]} stroke={C.chalk} lineWidth={LW.emphasis + 2} /></Node>}),
  S61: () => ({base: <Node y={-100}><Rect width={700} height={160} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Glyph x={-150} y={0} rot={90} /><Glyph x={150} y={0} rot={90} /><Bracket x0={-150} x1={150} y={130} h={14} /></Node>, y0: 330}),
  S62: () => ({base: <Node y={-100}><Rect width={700} height={160} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Glyph x={-150} y={0} rot={90} /><Glyph x={150} y={0} rot={90} />
    {[-150, 150].map(x => <Node x={x}><Line points={[[-60, -90], [-40, -110], [-20, -90]]} stroke={M} lineWidth={LW.structure} /><Line points={[[20, -90], [40, -110], [60, -90]]} stroke={M} lineWidth={LW.structure} /></Node>)}</Node>, y0: 330}),
  S64: () => ({base: <Node y={-100}><WheelOnRail s={1.0} /></Node>}),
  S66: () => { const d = sig(0), t = sig(0); return {base: <Seesaw p={d} tilt={() => -7 * t()} wpos={-300} y={-150} />, ambient: function* () { yield* d(1, 0.7); yield* waitFor(1.0); yield* t(1, 1.6, ease); }}; },
  S67: () => ({base: <Seesaw tilt={-7} wpos={-300} y={-150} />}),
  S68: () => { const t = sig(-7); return {base: <Seesaw tilt={() => t()} wpos={() => t() * 40 + 0} y={-150} />, ambient: function* () { yield* waitFor(at('S68', 0)); yield* t(7, 1.6, ease); }}; },
  S69: () => ({base: <Node scale={0.5} y={-300} x={500}><Seesaw tilt={-7} wpos={-300} /></Node>}),
  S70: () => { const b = sig(0); return {base: <Node y={-60}><Line points={[[-300, 160], [300, 160]]} stroke={GRID} lineWidth={LW.emphasis} /><Rect x={0} y={() => 160 - 70 - 140 * b()} width={140} height={() => 140 + 280 * b()} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Sm text="FORCES" y={210} /></Node>, ambient: function* () { yield* b(1, 1.4, ease); }}; },
  S71: () => { const b = sig(0); return {base: <Node y={-60}><Line points={[[-420, 160], [420, 160]]} stroke={GRID} lineWidth={LW.emphasis} /><Rect x={-180} y={-60} width={140} height={440} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
    <Rect x={180} y={() => 20 - 160 * (1 - b()) / 2 - 40} width={140} height={() => 280 - 160 * b()} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} /><Rect x={180} y={-20} width={140} height={280} stroke={M} lineWidth={LW.structure} lineDash={[12, 10]} /><Sm text="FORCES" x={-180} y={210} /><Sm text="START SPEED" x={180} y={210} /></Node>, ambient: function* () { yield* b(1, 1.4, ease); }}; },
  S74: () => ({base: <Node y={-80}><Line points={[[-700, 0], [700, 0]]} stroke={GRID} lineWidth={LW.emphasis} /><Circle x={-260} size={28} fill={C.chalk} /><Mono text="1 IN 20" x={-260} y={-60} size={TY.small_label} /><Circle x={260} size={28} fill={C.chalk} /><Mono text="1 IN 40" x={260} y={-60} size={TY.small_label} /></Node>}),
  S76: () => { const d = sig(0); return {base: <Node y={-100}><Cone s={1.1} ghost p={1} taper={60} color={M} /><Cone s={1.1} p={d} taper={90} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; },
  S77: () => { const d = sig(0); return {base: <Node y={-110}><Rect width={700} height={420} stroke={C.chalk} lineWidth={LW.structure} end={d} /><Glyph x={-190} y={-110} /><Glyph x={190} y={-110} /><Glyph x={-190} y={110} /><Glyph x={190} y={110} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; },
  S81: () => { const w = sig(0); return {base: <Tread y={-130} wear={() => w()} />, ambient: function* () { yield* w(1, Math.max(2, dur('S81') - 1.2), ease); }}; },
  S82: () => ({base: <Node y={-120}><Tread x={-380} s={0.5} wear={() => 0} /><Tread x={380} s={0.5} wear={() => 1} /></Node>}),
  S83: () => ({base: <Node y={-130}><Tread wear={() => 1} /></Node>}),
  S86: () => ({base: <Node y={-100}><Cone x={-400} s={0.5} color={M} /><Tread x={380} s={0.5} wear={() => 1} /></Node>, y0: 330}),
  S87: () => { const d = sig(0); return {base: <Tread y={-130} wear={() => 1} p={d} />, ambient: function* () { yield* d(1, 1.0); }}; },
  S90: () => { const w = sig(0); return {base: <Node y={-130}><Tread wear={() => 1} /><Tread wear={() => 0.85} p={w} /></Node>, ambient: function* () { yield* waitFor(at('S90', 0) + 2.5); yield* w(1, 1.0); }}; },
  S91: () => { const d = sig(0); return {base: <Node y={-100}><Rect x={-200} y={-90} width={560} height={90} fill={M} /><Rect x={-200 - 112} y={70} width={336} height={90} fill={C.chalk} /><Sm text="AAR1B" x={-540} y={-90} offset={[1, 0]} /><Sm text="AAR2A" x={-540} y={70} offset={[1, 0]} /></Node>}; },
  S92: () => ({base: <Node y={-130}><Tread wear={() => 0.6} /></Node>}),
  S93: () => ({base: <Node y={-130}><Tread wear={() => 0.8} s={0.9} /><Tread wear={() => 0.9} s={0.9} y={20} /><Tread wear={() => 1} s={0.9} y={-20} /></Node>}),
  S96: () => { const d = sig(0); return {base: <Node><CurvePlan p={d} r={800} cx={-200} cy={820} /><Glyph x={-200 + 800 * Math.cos(-60 * Math.PI / 180)} y={820 + 800 * Math.sin(-60 * Math.PI / 180)} rot={30} s={1.4} /><Glyph x={-200 + 800 * Math.cos(-60 * Math.PI / 180) - 10} y={820 + 800 * Math.sin(-60 * Math.PI / 180) - 6} rot={30} s={1.4} color={M} dash={[10, 8]} /></Node>, ambient: function* () { yield* d(1, 1.0); }}; },
  S97: () => { const ps = [sig(0), sig(0), sig(0)]; return {noText: true, base: <Node>{['SENSOR', 'MOTOR', 'COMPUTER'].map((t, i) => <Node y={-120 + 120 * i}><Big text={t} size={TY.title} opacity={() => Math.min(1, ps[i]() * 2)} /><Strike w={t.length * 56} p={() => clamp(ps[i]() * 2 - 1)} /></Node>)}</Node>,
    ambient: function* () { for (let i = 0; i < 3; i++) { yield* waitFor(i === 0 ? at('S97', 0) : Math.max(0.2, cue('S97', Math.min(i, meta('S97').cues.length - 1)) - cue('S97', i - 1))); yield* ps[i](1, 0.8); } }}; },
  S99: () => ({base: <Node y={-180}><Cone x={0} y={-30} s={0.5} taper={20} /><Cone x={0} y={190} s={0.5} taper={100} /></Node>, y0: 400}),
  S100: () => ({noTags: true, base: <Node>{[...TAGS6].map((t, i) => <Mono text={t} x={-300} y={-300 + 70 * i} size={TY.small_label} offset={[-1, 0]} color={i === 5 ? C.chalk : M} />)}</Node>}),
  S102: () => { const d = sig(0); return {base: <Node y={-190}><WheelOnRail s={0.5} p={d} /></Node>, ambient: function* () { yield* d(1, 1.0); }, noTags: true, y0: 150}; },
  S103: () => ({noTags: true, y0: 120, base: <Node><Rect x={-420} y={230} width={440} height={240} stroke={C.chalk} lineWidth={LW.structure} /><Rect x={420} y={230} width={440} height={240} stroke={C.chalk} lineWidth={LW.structure} /></Node>}),
};

// scenes drawn in the overlays project over a Blender hero (episode project shows a blank slate there)
export const HEROES = ['S00c', 'S14', 'S22', 'S23', 'S25', 'S32', 'S33', 'S42', 'S43', 'S101'];

export const ANIM: Record<string, () => Built> = new Proxy({} as Record<string, () => Built>, {
  get: (_t, id: string) => () => {
    if (CARDS.has(id)) return card(id);
    return buildScene(id, (R[id] ?? (() => ({})))());
  },
});
