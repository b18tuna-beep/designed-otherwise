// P6 scene runner: the shared play() bound to episodes/p6-train-wheels/scenes/scenes.json.
import {Node, View2D} from '@motion-canvas/2d';
import {ThreadGenerator} from '@motion-canvas/core';
import RAW from '../../../../../episodes/p6-train-wheels/scenes/scenes.json';
import {Built, play, PlayOpts, sceneMeta} from '../lib/motion';

const FPS = 30;
const rhe = (x: number) => {
  const f = Math.floor(x);
  return Math.abs(x - f - 0.5) < 1e-6 ? (f % 2 === 0 ? f : f + 1) : Math.round(x);
};
export const SCENES = {...RAW, scenes: (RAW as any).scenes.map((s: any) => ({...s, start: rhe(s.start * FPS) / FPS, end: rhe(s.end * FPS) / FPS}))};
export const meta = (id: string) => sceneMeta(id, SCENES);
export const cue = (id: string, i: number) => meta(id).cues[i] as number;
export const dur = (id: string) => meta(id).end - meta(id).start;

export function* play6(view: View2D, id: string, build: () => Built, opts: PlayOpts = {}): ThreadGenerator {
  yield* play(view, id, build, {...opts, scenes: SCENES, keep: true});
}
export type {Built};
export {Node};
