import { readFileSync, writeFileSync } from 'node:fs';

const file = 'assets/contribution-snake-purple.svg';
let svg = readFileSync(file, 'utf8');
const viewBox = svg.match(/viewBox="(-?\d+) (-?\d+) (\d+) (\d+)"/);
if (!viewBox || !svg.includes('@keyframes')) {
  throw new Error('Expected an animated contribution SVG');
}

const activeDays = [...svg.matchAll(/class="c c\d+"/g)].length;
const [, x, originalY, width] = viewBox.map(Number);
const y = activeDays === 1 ? -12 : originalY;
const height = 124 - y;

svg = svg
  .replace(/<rect(?=[^>]*class="u u\d+")[^>]*\/>/g, '')
  .replace(/([\d.,%]+,100%\{fill:)var\(--ce\)/g, '$1var(--c2)')
  .replace(/(<svg\b[^>]*?)viewBox="[^"]+"([^>]*?)height="\d+"([^>]*>)/,
    (_, start, beforeHeight, end) =>
      `${start}viewBox="${x} ${y} ${width} ${height}"${beforeHeight}height="${height}"${end}` +
      `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="10" fill="#08070B"/>`);

if (activeDays === 1) {
  // Keep the rest of the snake's loop on the board for a single active day.
  svg = svg.replace(
    /transform:translate\((-?\d+)px,-16px\)/g,
    'transform:translate($1px,16px)',
  );
}

writeFileSync(file, svg);
