// P6 diagram parts (2D, chalk linework). All positions are px at 1080p, y down. Shapes are exaggerated; the scene text carries the tag.
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, M, P, arc, Bracket, Strike, clamp, sig, ease, linear} from './scene';
import {T} from '../lib/clock';

export const PANEL = C.panel;
export const GRID = C.grid;

// wheel cross-section on a rail (flange lip on the left, the inner edge)
const PROF: P[] = [[-100, -220], [-100, 140], [-62, 140], [-58, 108], [170, 98], [170, -220]];
const LIP: P[] = [[-100, -40], [-100, 140], [-62, 140], [-58, 108]];
const RAIL: P[] = [[-10, 102], [140, 102], [118, 172], [12, 172]];
export const WheelOnRail = ({x = 0, y = 0, s = 1, p = 1, lipW = LW.structure, color = C.chalk, rail = true, cut = 0}: any) => (
  <Node x={x} y={y} scale={s}>
    {rail ? <Ln closed pts={RAIL} p={p} color={color} fill={PANEL} /> : null}
    <Ln closed pts={PROF} p={p} color={color} fill={PANEL} />
    <Ln pts={LIP} p={p} w={lipW} color={color} />
    <Line points={[[-40, -150], [150, -150]]} stroke={GRID} lineWidth={LW.hairline} opacity={() => 0.8 * clamp(typeof p === 'function' ? p() : p)} />
    {cut ? <Node opacity={cut}><Ln pts={[[-140, 200], [-20, -60]]} color={C.chalk} w={LW.structure} /><Ln pts={[[-140, -60], [-20, 200]]} color={C.chalk} w={LW.structure} /></Node> : null}
  </Node>
);

// plan view of a curved rail pair (centre of curvature at (cx, cy)); a = angle range deg
export const CurvePlan = ({cx = -300, cy = 760, r = 760, a0 = -78, a1 = -26, gauge = 44, p = 1, rails = GRID, tighten = 0}: any) => (
  <Node>
    <Ln pts={arc(cx, cy, r - gauge, a0, a1)} color={rails} w={LW.emphasis} p={p} />
    <Ln pts={arc(cx, cy, r + gauge, a0, a1)} color={rails} w={LW.emphasis} p={p} />
    <Ln pts={arc(cx, cy, r, a0, a1)} color={M} w={LW.hairline} dash={[14, 12]} p={p} />
  </Node>
);
// small wheelset glyph (two wheels and an axle seen from above) at (x, y) turned by deg
export const Glyph = ({x = 0, y = 0, rot = 0, s = 1, color = C.chalk, w = LW.structure, shift = 0, opacity = 1, dash}: any) => (
  <Node x={x} y={y} rotation={rot} scale={s} opacity={opacity}>
    <Node x={shift}>
      <Rect x={-44} width={20} height={64} stroke={color} lineWidth={w} lineDash={dash} fill={PANEL} />
      <Rect x={44} width={20} height={64} stroke={color} lineWidth={w} lineDash={dash} fill={PANEL} />
      <Line points={[[-34, 0], [34, 0]]} stroke={color} lineWidth={w} lineDash={dash} />
    </Node>
  </Node>
);

// cone wedge side view, wide end left (flange side)
export const Cone = ({x = 0, y = 0, s = 1, run = 1, p = 1, color = C.chalk, taper = 60, ghost = false, bracket = false}: any) => (
  <Node x={x} y={y} scale={s}>
    <Ln closed pts={[[-300, -130], [300, -130 + (130 - taper)], [300, 130 - (130 - taper)], [-300, 130]]} p={p} color={color} fill={ghost ? undefined : PANEL} dash={ghost ? [14, 12] : undefined} />
    {bracket ? (
      <Node opacity={() => clamp(typeof p === 'function' ? p() : p)}>
        <Ln pts={[[-300, 160], [300, 160]]} color={M} w={LW.hairline} />
        <Ln pts={[[300, 160], [300, 130 - (130 - taper) * 0 - 12]]} color={M} w={LW.hairline} />
      </Node>
    ) : null}
  </Node>
);

// sine trace on a muted centreline
export const Trace = ({x = 0, y = 0, w = 1300, amp = 70, cycles = 3.2, p = 1, phase = 0.6, color = C.chalk, lw = LW.emphasis, dash}: any) => {
  const pts: P[] = Array.from({length: 240}, (_, i) => {
    const u = i / 239;
    return [-w / 2 + w * u, amp * Math.sin(phase + u * cycles * Math.PI * 2)] as P;
  });
  return (
    <Node x={x} y={y}>
      <Line points={[[-w / 2, 0], [w / 2, 0]]} stroke={M} lineWidth={LW.hairline} lineDash={[14, 12]} />
      <Line points={pts} stroke={color} lineWidth={lw} lineDash={dash} end={p} lineJoin="round" />
    </Node>
  );
};

// drums: front-on wheelset of two plain cylinders on an axle
export const Drums = ({x = 0, y = 0, s = 1, shift = 0, p = 1, notch = 0, hatch = 0}: any) => (
  <Node x={x} y={y} scale={s}>
    <Node x={shift}>
      {[-1, 1].map(k => (
        <Node x={k * 300}>
          <Rect width={150} height={300} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
          <Line points={[[-75, () => -120 + 240 * (((notch() * 0.5) % 1))], [75, () => -120 + 240 * (((notch() * 0.5) % 1))]]} stroke={M} lineWidth={LW.structure} />
        </Node>
      ))}
      <Line points={[[-225, 0], [225, 0]]} stroke={C.chalk} lineWidth={LW.emphasis} end={p} />
      {[-1, 1].map(k => <Line points={[[k * 300 - 92, 190], [k * 300 + 92, 190]]} stroke={GRID} lineWidth={LW.emphasis + 2} />)}
    </Node>
    <Line points={[[0, -230], [0, 220]]} stroke={M} lineWidth={LW.hairline} lineDash={[14, 12]} opacity={p} />
    {hatch ? <Node opacity={hatch}>{[0, 1, 2, 3, 4].map(i => <Line points={[[-340 + i * 30, 150], [-324 + i * 30, 180]]} stroke={M} lineWidth={LW.structure} />)}</Node> : null}
  </Node>
);

export const Dots = ({pts, size = 22, color = C.chalk, p = 1}: any) => (
  <Node opacity={p}>{pts.map(([a, b]: P) => <Circle x={a} y={b} size={size} fill={color} />)}</Node>
);

// timeline along y with year dots
export const YEARX: Record<number, number> = {1821: -620, 1855: -300, 1883: 20, 1937: 360, 2020: 680};
export const Timeline = ({y = -60, years = [1821], p = 1, extra = null}: any) => (
  <Node y={y}>
    <Ln pts={[[-760, 0], [760, 0]]} color={GRID} w={LW.emphasis} p={p} />
    {years.map((yr: number) => (
      <Node x={YEARX[yr]}>
        <Circle size={26} fill={C.chalk} />
        <Mono text={String(yr)} y={-48} size={TY.small_label} />
      </Node>
    ))}
    {extra}
  </Node>
);

// seesaw: tilt in degrees (positive lowers the left end), weight x offset
export const Seesaw = ({x = 0, y = 0, tilt = 0, p = 1, wpos = 0}: any) => (
  <Node x={x} y={y} opacity={p}>
    <Line points={[[-60, 160], [0, 90], [60, 160]]} stroke={C.chalk} lineWidth={LW.structure} closed fill={PANEL} />
    <Node y={90} rotation={tilt}>
      <Rect x={0} y={-12} width={900} height={24} stroke={C.chalk} lineWidth={LW.structure} fill={PANEL} />
      <Rect x={wpos} y={-48} width={60} height={48} stroke={C.chalk} lineWidth={LW.emphasis} fill={PANEL} />
      <Lab text="CURVES" x={-340} y={-90} size={TY.small_label} />
      <Lab text="SPEED" x={340} y={-90} size={TY.small_label} />
    </Node>
  </Node>
);

// worn tread profile morph: s 0 (new) .. 1 (hollow). New in muted, worn in chalk.
export const Tread = ({x = 0, y = 0, s = 1, wear = 0, p = 1}: any) => {
  const newP: P[] = [[-360, 0], [-300, -40], [-300, 70], [-250, 70], [-250, 0], [360, 40]];
  const prof = (t: number): P[] => Array.from({length: 40}, (_, i) => {
    const u = i / 39, X = -300 + 640 * u;
    return [X, 30 + 0.12 * (X + 300) - t * 70 * Math.exp(-((X + 20) ** 2) / 45000)] as P;
  });
  return (
    <Node x={x} y={y} scale={s}>
      <Line points={prof(0)} stroke={M} lineWidth={LW.structure} end={p} />
      <Line points={() => prof(wear())} stroke={C.chalk} lineWidth={LW.emphasis} end={p} />
      <Line points={[[-340, 150], [380, 150]]} stroke={GRID} lineWidth={LW.emphasis} />
    </Node>
  );
};
