// P6 generic scene builder: every scene in scenes.json gets its version-tag stack, a diagram from the template table
// (anim.tsx) and its on-screen text, revealed one item per cue word. Colours: chalk steel, muted ghosts, grid rails;
// orange only in S14 (flange rub, overlays project). No violet, lime or blue.
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {all, createSignal, easeInOutCubic, linear, waitFor} from '@motion-canvas/core';
import {C, LW, T as TY} from '../lib/parts';
import {clamp, rgba} from '../lib/lock';
import type {Built} from './motion';
import {cue, dur, meta} from './motion';

export {all, createSignal, easeInOutCubic, linear, waitFor, C, LW, TY, clamp, rgba, cue, dur, meta};
export type P = [number, number];
export const sig = createSignal;
export const ease = easeInOutCubic;
export const M = C.muted;
export const TAGS6 = ['v0  CYLINDER', 'v1  FLANGE', 'v2  CONE', 'v3  MATHS', 'v4  COMPROMISE', 'v5  PROFILE'];
export const CARDS = new Set(['S01', 'S10', 'S16', 'S40', 'S65', 'S80', 'S95']);
export const NAMES = new Set(['S36', 'S44', 'S48', 'S53', 'S72', 'S85', 'S88']);

export const Lab = ({text, x = 0, y = 0, color = C.chalk, size = TY.label, ...r}: any) => (
  <Txt text={text} x={x} y={y} fontFamily="Archivo" fontWeight={600} fontSize={size} letterSpacing={2} fill={color} {...r} />
);
export const Sm = ({text, x = 0, y = 0, color = M, size = TY.small_label, ...r}: any) => (
  <Txt text={text} x={x} y={y} fontFamily="Archivo" fontWeight={500} fontSize={size} fill={color} {...r} />
);
export const Mono = ({text, x = 0, y = 0, color = C.chalk, size = TY.number, ...r}: any) => (
  <Txt text={text} x={x} y={y} fontFamily="IBM Plex Mono" fontWeight={500} fontSize={size} fill={color} {...r} />
);
export const Big = ({text, x = 0, y = 0, color = C.chalk, size = TY.title, ...r}: any) => (
  <Txt text={text} x={x} y={y} fontFamily="Archivo" fontWeight={600} fontSize={size} letterSpacing={2} fill={color} {...r} />
);
export const Ln = ({pts, color = C.chalk, w = LW.structure, dash, p = 1, closed, fill, ...r}: any) => (
  <Line points={pts} stroke={color} lineWidth={w} lineDash={dash} end={p} closed={closed} fill={fill} lineJoin="round" lineCap="round" {...r} />
);
// chalk strike through a label
export const Strike = ({x = 0, y = 0, w = 300, p = 1}: any) => <Line points={[[x - w / 2, y], [x + w / 2, y]]} stroke={C.chalk} lineWidth={LW.structure} end={p} />;
export const Bracket = ({x0, x1, y, h = 16, color = C.chalk, p = 1}: any) => (
  <Line points={[[x0, y - h], [x0, y], [x1, y], [x1, y + -h]]} stroke={color} lineWidth={LW.structure} end={p} />
);
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 48): P[] =>
  Array.from({length: n + 1}, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as P;
  });
export const to = (s: any, v: number, d = 0.8) => function* () { yield* s(v, d, ease); };
export const typed = (p: any, full: string) => () => full.slice(0, Math.round(clamp(p()) * full.length));

const QUAL = /^(IN OUR|NOT TO SCALE|SHIFT SHOWN|ASSUMED|NOT ANY|IN SERVICE|TESTED|REPUTED|IN THIS|PER WHEEL|LOADED|SIDEWAYS|PATCH NOTES|6 VERSIONS|RADIUS DIFF|WHEN IT BEGAN|STANDARD SINCE|ran |English|engineer|German|main freight|engineering)/i;
const NUM = /^(\d|UNDER 1|v\d)|( MM| KM| LB|KM\/H|%|PER SECOND|YEARS)/;

// version tag stack (top left): newest in chalk, older versions muted beneath
export const TagStack = ({tags}: {tags: string[]}) => (
  <Node>
    {tags.map((t, i) => <Mono text={t.replace(/ TAPER/, '')} x={-864} y={-452 + 42 * i} size={TY.small_label} color={i === 0 ? C.chalk : M} offset={[-1, 0]} />)}
  </Node>
);

// text line styles
const style = (t: string, id: string, i: number, y: number) => {
  if (NAMES.has(id)) return i === 0 ? <Big text={t} y={-40} /> : <Mono text={t} y={60 + 56 * (i - 1)} size={TY.small_label} color={M} />;
  if (QUAL.test(t)) return <Sm text={t} y={y} />;
  if (NUM.test(t)) return <Mono text={t} y={y} />;
  return <Lab text={t} y={y} />;
};

export interface Tpl {base?: any; ambient?: () => any; keep?: boolean; y0?: number; hide?: boolean; steps?: any[]; noText?: boolean; noTags?: boolean; tx?: number}

// build one scene: template drawing (optional) + tag stack + text items revealed at the cues
export const buildScene = (id: string, tpl: Tpl = {}): Built => {
  const m = meta(id);
  const texts: string[] = m.text ?? [];
  const nCue = Math.max(1, (m.cues ?? []).length);
  const groups: any[][] = Array.from({length: nCue}, () => []);
  const lines = texts.length;
  const y0 = NAMES.has(id) ? 0 : Math.min(tpl.y0 ?? 324, 324 - 64 * Math.max(0, lines - 1));
  texts.forEach((t, i) => groups[Math.min(i, nCue - 1)].push(style(t, id, i, y0 + 64 * i)));
  const tags: string[] = m.tags ?? [];
  const base = (
    <Node>
      {tpl.base}
      {!CARDS.has(id) && !tpl.noTags && tags.length ? <TagStack tags={tags} /> : null}
    </Node>
  );
  const steps = tpl.steps ?? (tpl.noText ? [] : groups.map(g => <Node x={tpl.tx ?? 0}>{g}</Node>));
  return {base, steps, ambient: tpl.ambient, drift: tpl.keep === false ? false : undefined};
};
