import {makeScene2D} from '@motion-canvas/2d';
import {Node} from '@motion-canvas/2d';
import {play6} from '../motion';
import {ANIM, HEROES} from '../anim';

export default makeScene2D(function* (view) {
  yield* play6(view, 'S00e', HEROES.includes('S00e') ? () => ({base: <Node />, steps: []}) : ANIM.S00e);
});
