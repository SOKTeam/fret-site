// Renders the share image of the site, public/og-image.png (1200 x 630), from
// scripts/og/og-image.html: node scripts/og-image.mjs [--chrome <path>]
// Taken in 2x with headless Chrome, then brought back to 1200 x 630 (sips, macOS).

import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const i = process.argv.indexOf('--chrome');
const CHROME = i > 0 ? process.argv[i + 1] : '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const page = resolve(import.meta.dirname, 'og/og-image.html');
const out = resolve(import.meta.dirname, '../public/og-image.png');
const big = out.replace(/\.png$/, '.2x.png');

execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--allow-file-access-from-files', // the fonts are local files
  '--window-size=1200,630',
  '--force-device-scale-factor=2',
  '--virtual-time-budget=3000',
  `--screenshot=${big}`,
  pathToFileURL(page).href,
], { stdio: 'ignore' });
execFileSync('sips', ['--resampleWidth', '1200', big, '--out', out], { stdio: 'ignore' });
rmSync(big);
console.log(`Written ${out}`);
