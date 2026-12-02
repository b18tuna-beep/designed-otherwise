import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';

export default defineConfig({
  plugins: [motionCanvas({project: ['./src/project.ts', './src/p1/board.ts', './src/p1/episode.ts', './src/p1/overlays.ts', './src/p2/board.ts', './src/p2/episode.ts', './src/p2/overlays.ts', './src/p3/board.ts', './src/p3/episode.ts', './src/p3/overlays.ts', './src/p4/board.ts', './src/p4/episode.ts', './src/p4/overlays.ts', './src/p5/episode.ts', './src/p5/overlays.ts', './src/p6/episode.ts', './src/p6/overlays.ts']}), ffmpeg()],
  server: {fs: {allow: ['../../..']}},
});
