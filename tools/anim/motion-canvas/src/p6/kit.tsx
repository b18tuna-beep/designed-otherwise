// P6 mechanism kit: the actual objects, drawn in chalk. Front view (wheelset along the track), side view (one wheel on a rail),
// plan view (track with sleepers, wheelset moving on it), rulers and traces. All px at 1080p, y down.
// Cone slope is exaggerated here (K px per px) and every scene that uses it carries a NOT TO SCALE or SHOWN Nx tag.
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {C, LW, TY, Ln, Lab, Sm, Mono, M, P, arc, clamp} from './scene';
import {T} from '../lib/clock';

export const PANEL = C.panel;
export const GRID = C.grid;
export const v = (a: any): number => (typeof a === 'function' ? a() : a);
export const K = 0.12; // exaggerated cone slope, radius change per px across the tread

// ------------------------------------------------------------------ front view: wheelset on two rails
// shift: px the wheelset has moved right of the rails' centre. Contact radii follow the cone: the right wheel rides closer to its flange.
export const FrontSet = ({x = 0, y = 0, s = 1, shift = 0, gx = 250, R = 130, cyl = false, ghost = false, color = C.chalk, radii = 0, p = 1, dots = 1,
  axle = 1, gap = 0, opacity = 1, rails = true}: any) => {
  const k = cyl ? 0 : K;
  const rL = () => R + k * (80 - v(shift)); // contact radius of the left wheel
  const rR = () => R + k * (80 + v(shift));
  const wheel = (side: number) => () => {
    const sh = v(shift);
    const xo = side * (gx + 80) + sh; // outer edge
    const xi = side * (gx - 60) + sh; // inner end of the tread
    const r0 = R, r1 = R + k * 140;
    const fl = 36, fw = 34;
    const xf = xi - side * fw;
    return [[xo, -r0], [xi, -r1], [xi, -r1 - fl], [xf, -r1 - fl], [xf, r1 + fl], [xi, r1 + fl], [xi, r1], [xo, r0]] as P[];
  };
  const wheelCyl = (side: number) => () => {
    const sh = v(shift);
    return [[side * (gx + 80) + sh, -R], [side * (gx - 60) + sh, -R], [side * (gx - 60) + sh, R], [side * (gx + 80) + sh, R]] as P[];
  };
  const pts = (side: number) => (cyl ? wheelCyl(side) : wheel(side));
  const railTop = (side: number) => () => R + (side < 0 ? rL() - R : rR() - R);
  const dash = ghost ? [12, 10] : undefined;
  return (
    <Node x={x} y={y} scale={s} opacity={opacity}>
      {rails ? [-1, 1].map(side => (
        <Node>
          <Rect x={side * gx} y={() => railTop(side)() + 18} width={72} height={36} fill={PANEL} stroke={GRID === color ? C.chalk : C.chalk} lineWidth={LW.structure} />
          <Rect x={side * gx} y={() => (railTop(side)() + 36 + 150) / 2 + 18} width={26} height={() => 150 - railTop(side)() + 18} fill={PANEL} stroke={C.chalk} lineWidth={LW.structure} />
          <Line points={[[side * gx - 60, 168], [side * gx + 60, 168]]} stroke={C.chalk} lineWidth={LW.structure} />
        </Node>
      )) : null}
      {rails ? <Line points={[[-gx - 330, 176], [gx + 330, 176]]} stroke={GRID} lineWidth={LW.emphasis} /> : null}
      {[-1, 1].map(side => <Line points={pts(side)} closed stroke={color} lineWidth={LW.structure} fill={ghost ? undefined : PANEL} lineDash={dash} end={p} lineJoin="round" />)}
      {axle ? <Line points={() => [[-gx + 34 + v(shift), 0], [gx - 34 + v(shift), 0]]} stroke={color} lineWidth={LW.emphasis} lineDash={dash} end={p} /> : null}
      {dots && !ghost ? (
        <Node opacity={() => clamp(v(p) * 2 - 1)}>
          <Circle x={-gx} y={() => rL()} size={16} fill={C.chalk} /><Circle x={gx} y={() => rR()} size={16} fill={C.chalk} />
        </Node>
      ) : null}
      {radii ? (
        <Node opacity={radii}>
          <Line points={() => [[-gx, 0], [-gx, rL()]]} stroke={C.chalk} lineWidth={LW.emphasis} />
          <Line points={() => [[gx, 0], [gx, rR()]]} stroke={C.chalk} lineWidth={LW.emphasis} />
          <Circle x={-gx} y={() => rL()} size={34} stroke={C.chalk} lineWidth={LW.structure} /><Circle x={gx} y={() => rR()} size={46} stroke={C.chalk} lineWidth={LW.structure} />
        </Node>
      ) : null}
      {gap ? (
        <Node opacity={gap}>
          {[-1, 1].map(side => <Line points={() => [[side * (gx - 60 - 34) + v(shift) * 1 + (side > 0 ? 0 : 0), -R - 30], [side * (gx - 36), -R - 30]]} stroke={C.chalk} lineWidth={LW.hairline + 1} />)}
        </Node>
      ) : null}
    </Node>
  );
};

// ------------------------------------------------------------------ side view: one wheel (the cut through the tread) on a rail
// profile in local px: flange on the left (inner edge), tread cone sloping, rail head underneath
export const OneWheel = ({x = 0, y = 0, s = 1, p = 1, lip = LW.structure, slope = 0.14, color = C.chalk, rail = true, shiftX = 0, ghost = false, tan = 0, hollow = 0, dim = 0}: any) => {
  const prof = (): P[] => {
    const h = hollow ? v(hollow) : 0;
    const slope_ = v(slope);
    const base: P[] = [[-110, -200], [-110, 150], [-70, 150], [-66, 112]];
    const n = 14;
    for (let i = 0; i <= n; i++) {
      const u = i / n, X = -66 + 240 * u;
      base.push([X, 112 - slope_ * 240 * u + h * 38 * Math.exp(-((u - 0.45) ** 2) / 0.05)]);
    }
    base.push([174, -200]);
    return base;
  };
  const lipPts: P[] = [[-110, -30], [-110, 150], [-70, 150], [-66, 112]];
  return (
    <Node x={x} y={y} scale={s}>
      {rail ? <Line points={[[-10, 124], [150, 124], [128, 190], [10, 190]]} closed stroke={color} lineWidth={LW.structure} fill={PANEL} end={p} /> : null}
      <Line points={[[-260, 190], [320, 190]]} stroke={GRID} lineWidth={LW.emphasis} opacity={p} />
      <Line points={prof} closed stroke={color} lineWidth={LW.structure} fill={ghost ? undefined : PANEL} lineDash={ghost ? [12, 10] : undefined} end={p} lineJoin="round" />
      <Line points={lipPts} stroke={color} lineWidth={lip} end={p} />
      <Circle x={60} y={() => 112 - v(slope) * 126 - 2} size={16} fill={C.chalk} opacity={() => clamp(v(p) * 2 - 1)} />
      {tan ? <Line points={[[-66, 112], [174, 112 - slope * 240 * 1.0]]} stroke={C.muted} lineWidth={LW.hairline + 1} lineDash={[10, 8]} opacity={tan} /> : null}
      {dim ? (
        <Node opacity={dim}>
          <Line points={[[-70, 112], [-70, 190]]} stroke={C.muted} lineWidth={LW.hairline} />
          <Line points={[[174, 112 - slope * 240], [174, 190]]} stroke={C.muted} lineWidth={LW.hairline} />
        </Node>
      ) : null}
    </Node>
  );
};

// ------------------------------------------------------------------ plan view track (straight lead-in, then a curve to the left)
export const trkAt = (u: number, R = 900, straight = 520): {x: number; y: number; th: number} => {
  if (u <= straight) return {x: u, y: 0, th: 0};
  const a = (u - straight) / R;
  return {x: straight + R * Math.sin(a), y: -R * (1 - Math.cos(a)), th: -a};
};
// offset path point at arc length u, lateral offset d (positive to the right of travel)
export const trkPt = (u: number, d = 0, R = 900, straight = 520): P => {
  const t = trkAt(u, R, straight);
  return [t.x - Math.sin(t.th) * d, t.y + Math.cos(t.th) * d];
};
export const PlanTrack = ({x = 0, y = 0, R = 900, straight = 520, len = 1500, g = 46, p = 1, curve = true, sleepEvery = 52, col = GRID, rot = 0, s = 1}: any) => {
  const Rr = curve ? R : 1e9;
  const pts = (d: number): P[] => Array.from({length: Math.ceil(len / 20) + 1}, (_, i) => trkPt(Math.min(i * 20, len), d, Rr, straight));
  const sl: any[] = [];
  for (let u = 20; u < len; u += sleepEvery) {
    const a = trkPt(u, -g - 26, Rr, straight), b = trkPt(u, g + 26, Rr, straight);
    sl.push(<Line points={[a, b]} stroke={GRID} lineWidth={LW.emphasis} opacity={() => clamp(v(p) * 1.6 - u / len)} />);
  }
  return (
    <Node x={x} y={y} rotation={rot} scale={s}>
      {sl}
      <Line points={pts(-g)} stroke={C.chalk} lineWidth={LW.structure} end={p} />
      <Line points={pts(g)} stroke={C.chalk} lineWidth={LW.structure} end={p} />
      <Line points={pts(0)} stroke={M} lineWidth={LW.hairline} lineDash={[12, 10]} end={p} />
    </Node>
  );
};
// wheelset seen from above at arc length u on the track; shift = lateral px (positive right of travel)
export const WSPlan = ({u, R = 900, straight = 520, g = 46, curve = true, shift = 0, ghost = false, s = 1, color = C.chalk, flange = true, opacity = 1}: any) => {
  const Rr = curve ? R : 1e9;
  const at = () => trkAt(v(u), Rr, straight);
  const dash = ghost ? [8, 7] : undefined;
  return (
    <Node x={() => at().x - Math.sin(at().th) * v(shift)} y={() => at().y + Math.cos(at().th) * v(shift)} rotation={() => (at().th * 180) / Math.PI} scale={s} opacity={opacity}>
      {[-1, 1].map(side => (
        <Node>
          <Rect x={0} y={side * g} width={74} height={20} fill={ghost ? undefined : PANEL} stroke={color} lineWidth={LW.structure} lineDash={dash} radius={3} />
          {flange ? <Line points={[[-36, side * (g - 14)], [36, side * (g - 14)]]} stroke={color} lineWidth={LW.emphasis} lineDash={dash} /> : null}
        </Node>
      ))}
      <Line points={[[0, -g + 10], [0, g - 10]]} stroke={color} lineWidth={LW.emphasis} lineDash={dash} />
    </Node>
  );
};

// ------------------------------------------------------------------ rulers, traces
export const Ruler = ({x = 0, y = 0, w = 900, n = 10, labels = ['0', '1 MM'], color = C.chalk, p = 1, h = 22}: any) => (
  <Node x={x} y={y} opacity={p}>
    <Line points={[[-w / 2, 0], [w / 2, 0]]} stroke={color} lineWidth={LW.structure} />
    {Array.from({length: n + 1}, (_, i) => <Line points={[[-w / 2 + (w * i) / n, 0], [-w / 2 + (w * i) / n, i % 5 === 0 ? h * 1.6 : h]]} stroke={color} lineWidth={LW.structure} />)}
    <Mono text={labels[0]} x={-w / 2} y={h * 1.6 + 30} size={TY.small_label} color={M} />
    <Mono text={labels[1]} x={w / 2} y={h * 1.6 + 30} size={TY.small_label} color={M} />
  </Node>
);
// weave trace behind a moving wheelset (plan view). progress sig u in 0..1; amp px; cycles over width w
export const Weave = ({x = 0, y = 0, w = 1300, amp = 70, cycles = 3.2, u = 1, g = 46, show = 1, rails = true, ampSig}: any) => {
  const a = () => (ampSig ? ampSig() : amp);
  const yAt = (t: number) => a() * Math.sin(t * cycles * Math.PI * 2 + 0.7);
  const pts = (): P[] => {
    const n = 220, e = clamp(v(u));
    return Array.from({length: n + 1}, (_, i) => {
      const t = (i / n) * e;
      return [-w / 2 + w * t, yAt(t)] as P;
    });
  };
  const hx = () => -w / 2 + w * clamp(v(u));
  const th = () => Math.atan2(a() * cycles * Math.PI * 2 * Math.cos(clamp(v(u)) * cycles * Math.PI * 2 + 0.7) / w, 1);
  return (
    <Node x={x} y={y} opacity={show}>
      {rails ? <Node><Line points={[[-w / 2 - 40, -g - a() - 30 + 0], [w / 2 + 40, -g - a() - 30]]} stroke={GRID} lineWidth={LW.emphasis} /><Line points={[[-w / 2 - 40, g + a() + 30], [w / 2 + 40, g + a() + 30]]} stroke={GRID} lineWidth={LW.emphasis} /></Node> : null}
      <Line points={[[-w / 2, 0], [w / 2, 0]]} stroke={M} lineWidth={LW.hairline} lineDash={[14, 12]} />
      <Line points={pts} stroke={C.chalk} lineWidth={LW.emphasis} lineJoin="round" lineCap="round" />
      <Node x={hx} y={() => yAt(clamp(v(u)))} rotation={() => (th() * 180) / Math.PI}>
        {[-1, 1].map(side => <Rect y={side * 38} width={56} height={16} fill={PANEL} stroke={C.chalk} lineWidth={LW.structure} radius={3} />)}
        <Line points={[[0, -30], [0, 30]]} stroke={C.chalk} lineWidth={LW.emphasis} />
      </Node>
    </Node>
  );
};
// small icons used by tags and timelines (24..80 px)
export const IconCyl = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Rect width={60} height={36} stroke={c} lineWidth={LW.structure} /></Node>;
export const IconFlange = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Line points={[[-30, -20], [-30, 20], [-14, 20], [-14, 8], [30, 8], [30, -20]]} closed stroke={c} lineWidth={LW.structure} /></Node>;
export const IconCone = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Line points={[[-30, -22], [30, -10], [30, 10], [-30, 22]]} closed stroke={c} lineWidth={LW.structure} /></Node>;
export const IconWave = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Line points={Array.from({length: 40}, (_, i) => [-30 + 1.5 * i, 16 * Math.sin(i / 39 * 6.28 * 1.5)] as P)} stroke={c} lineWidth={LW.structure} /></Node>;
export const IconBal = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Line points={[[-30, -8], [30, 8]]} stroke={c} lineWidth={LW.structure} /><Line points={[[-8, 24], [0, 4], [8, 24]]} stroke={c} lineWidth={LW.structure} /></Node>;
export const IconWorn = ({x = 0, y = 0, s = 1, c = C.chalk}: any) => <Node x={x} y={y} scale={s}><Line points={Array.from({length: 30}, (_, i) => [-30 + 2 * i, 10 - 12 * Math.exp(-((i - 15) ** 2) / 40) + (i - 15) * 0.3] as P)} stroke={c} lineWidth={LW.structure} /></Node>;
