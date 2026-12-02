import {makeScene2D} from '@motion-canvas/2d';
import {Node} from '@motion-canvas/2d';
import {play6} from '../motion';
import {ANIM, HEROES} from '../anim';

export default makeScene2D(function* (view) {
  yield* play6(view, 'S87', HEROES.includes('S87') ? () => ({base: <Node />, steps: []}) : ANIM.S87);
});
