import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  const cubeText = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(cubeText);
  if (!cube) continue;

  const first = solve(cube, { maxLength: 22, first: true });
  let best = first.moves ?? [];

  const deep = solve(cube, { maxLength: best.length - 1, nodes: 40000000 });
  if (deep.moves) {
    best = deep.moves;
  }

  if (best.length >= 21) {
    const extra = solve(cube, { maxLength: best.length - 1, nodes: 40000000 });
    if (extra.moves) {
      best = extra.moves;
    }
  }

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
