import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = 'dist/pages';
mkdirSync(output, { recursive: true });
cpSync('dist/client', output, { recursive: true });
const source = readFileSync('src/routes/index.tsx', 'utf8');
const folders = { experienceMedia: 'experiencia', accommodationMedia: 'acomodacoes', mealsMedia: 'alimentacao', boatsMedia: 'embarcacoes', heroMedia: 'hero' };
const assets = new Set(['favicon.png', 'robots.txt', 'padrao-peixes-licenca.png']);
const shareImage = source.match(/const shareImage = `\$\{shareUrl\}([^`?]+)`/);
if (!shareImage) throw new Error('Missing share image configuration');
assets.add(shareImage[1]);
for (const [variable, folder] of Object.entries(folders)) {
  const pattern = new RegExp('\\$\\{' + variable + '\\}([^`]+)', 'g');
  for (const match of source.matchAll(pattern)) assets.add(`galerias/${folder}/${match[1]}`);
}
for (const fish of ['azul', 'pitanga', 'aruana', 'cachara', 'pirarucu', 'cachorra', 'pirarara', 'piau', 'matrinxa', 'pacu']) assets.add(`especies/ilustracoes/${fish}.png`);
for (const asset of assets) {
  const input = join('public', asset);
  if (!existsSync(input)) throw new Error(`Missing site asset: ${input}`);
  const destination = join(output, asset);
  mkdirSync(join(destination, '..'), { recursive: true });
  cpSync(input, destination);
}
writeFileSync(join(output, '.nojekyll'), '');
console.log(`Prepared GitHub Pages with ${assets.size} public assets.`);
