import {makeScene2D} from '@motion-canvas/2d';
import {Node} from '@motion-canvas/2d';
import {play6} from '../motion';
import {ANIM, HEROES} from '../anim';

export default makeScene2D(function* (view) {
  yield* play6(view, 'S66', HEROES.includes('S66') ? () => ({base: <Node />, steps: []}) : ANIM.S66);
});
