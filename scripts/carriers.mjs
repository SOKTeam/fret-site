// Reads the carriers of Fret from Fret itself and writes src/data/carriers.json, the list the
// menu, the footer, the home page and the Carriers page count from.
//
//   node scripts/carriers.mjs --fret ~/Documents/dev/fret
//
// It starts the built Fret (bin/fret, make build in its repository) for a moment, on :8091,
// without a password and with its data in a temporary folder, reads GET /api/v1/carriers
// (the same list as the Carriers screen of the app), then stops it. Run it at each version
// of Fret: the site is built on Vercel, where Fret cannot run.

import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const i = process.argv.indexOf('--fret');
if (i < 0) {
  console.error('Usage: node scripts/carriers.mjs --fret <Fret repository>');
  process.exit(1);
}
const FRET = resolve(process.argv[i + 1].replace(/^~/, process.env.HOME), 'bin/fret');
if (!existsSync(FRET)) {
  console.error(`${FRET} not found: run make build in the Fret repository`);
  process.exit(1);
}
const OUT = resolve(import.meta.dirname, '../src/data/carriers.json');
const APP = 'http://127.0.0.1:8091';
const temp = mkdtempSync(join(tmpdir(), 'fret-carriers-'));
const fret = spawn(FRET, ['serve', '-auth', 'none', '-addr', '127.0.0.1:8091', '-collect-addr', 'off', '-data-dir', join(temp, 'data'), '-download-dir', join(temp, 'downloads'), '-log-level', 'error'], { stdio: 'inherit' });

async function stop() {
  if (fret.exitCode === null) await new Promise((r) => (fret.once('exit', r), fret.kill('SIGTERM')));
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}

try {
  let data;
  for (let t = 0; t < 60 && !data; t++) {
    data = await fetch(`${APP}/api/v1/carriers`).then((r) => (r.ok ? r.json() : null), () => null);
    if (!data) await new Promise((r) => setTimeout(r, 250));
  }
  if (!data) throw new Error('Fret did not answer');
  // Only what the site shows: no accounts, no counts of the moment.
  const out = {
    forwarders: data.debrids.map((d) => ({ id: d.name, name: d.title, credentials: d.credentials })),
    hosters: data.hosters.map((h) => ({
      id: h.name,
      name: h.title,
      domains: h.domains ?? [],
      freeSlots: h.freeSlots ?? 0,
      credentials: h.credentials,
      folders: Boolean(h.folders),
    })),
  };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`Written ${OUT}: ${out.forwarders.length} forwarders, ${out.hosters.length} hosters.`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  await stop();
}
