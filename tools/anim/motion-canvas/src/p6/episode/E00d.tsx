import {makeScene2D} from '@motion-canvas/2d';
import {Node} from '@motion-canvas/2d';
import {play6} from '../motion';
import {ANIM, HEROES} from '../anim';

export default makeScene2D(function* (view) {
  yield* play6(view, 'S00d', HEROES.includes('S00d') ? () => ({base: <Node />, steps: []}) : ANIM.S00d);
});
