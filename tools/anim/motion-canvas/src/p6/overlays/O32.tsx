import {makeScene2D} from '@motion-canvas/2d';
import {play6} from '../motion';
import {OVERLAY} from '../overlay';

// Transparent 2D layer over the Blender hero (or frozen hero frame) in S32.
export default makeScene2D(function* (view) {
  yield* play6(view, 'S32', OVERLAY.S32, {transparent: true});
});
