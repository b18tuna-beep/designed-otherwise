import {makeProject} from '@motion-canvas/core';
import '../fonts.css';
import O00c from './overlays/O00c?scene';
import O14 from './overlays/O14?scene';
import O22 from './overlays/O22?scene';
import O23 from './overlays/O23?scene';
import O25 from './overlays/O25?scene';
import O32 from './overlays/O32?scene';
import O33 from './overlays/O33?scene';
import O42 from './overlays/O42?scene';
import O43 from './overlays/O43?scene';
import O101 from './overlays/O101?scene';

await Promise.all(['600 44px Archivo', '600 88px Archivo', '500 30px Archivo', '500 30px "IBM Plex Mono"'].map(f => document.fonts.load(f)));

export default makeProject({
  name: 'p6-overlays',
  scenes: [O00c, O14, O22, O23, O25, O32, O33, O42, O43, O101],
});
