// Takes the screenshots of the app shown on the Features page, in every language
// of the site, dark and light: public/shots/<lang>/{new-shipment,parcel,warehouse}-{dark,light}.png.
//
//   node scripts/app-shots.mjs --fret ~/Documents/dev/fret [--langs fr,de] [--chrome <path>]
//
// It needs a built Fret (make build in the Fret repository: bin/fret) and Google Chrome.
// It sets up a demo scene, then removes everything it created:
//  - a file server on :8099 that sends zeros on demand (nothing is stored on its side);
//  - Fret on :8090, without a password, with its data and downloads in a temporary folder;
//  - a headless Chrome on :9334, driven over the DevTools protocol, the language and the
//    theme of the app set in localStorage (fret.lang, fret.theme).
// Fret really writes what it downloads: the scene writes about 3 GB in the temporary folder,
// deleted at the end. The script stops if the disk has less than 8 GB free.

import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, statfsSync, existsSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((out, a, i, all) => (a.startsWith('--') ? [...out, [a.slice(2), all[i + 1]]] : out), []),
);
if (!args.fret) {
  console.error('Usage: node scripts/app-shots.mjs --fret <Fret repository> [--langs fr,de] [--chrome <path>]');
  process.exit(1);
}
const FRET = resolve(args.fret.replace(/^~/, process.env.HOME), 'bin/fret');
const CHROME = args.chrome || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const LANGS = (args.langs || 'en,fr,de,es,it,pl,pt,ru').split(',');
const OUT = resolve(import.meta.dirname, '../public/shots');
const FILES = 'http://files.localhost:8099';
const APP = 'http://127.0.0.1:8090';
const MB = 1e6;
const GB = 1e9;

// The data of the scene that a person would type, in each language.
const DATA = {
  en: { talks: 'Conference talks', album: 'Live album', isos: 'Linux images', note: 'see you tomorrow' },
  fr: { talks: 'Conférences', album: 'Album live', isos: 'Images Linux', note: 'à demain' },
  de: { talks: 'Konferenzvorträge', album: 'Live-Album', isos: 'Linux-Images', note: 'bis morgen' },
  es: { talks: 'Charlas de la conferencia', album: 'Álbum en directo', isos: 'Imágenes de Linux', note: 'hasta mañana' },
  it: { talks: 'Talk della conferenza', album: 'Album dal vivo', isos: 'Immagini Linux', note: 'a domani' },
  pl: { talks: 'Wystąpienia z konferencji', album: 'Album koncertowy', isos: 'Obrazy Linuksa', note: 'do jutra' },
  pt: { talks: 'Palestras da conferência', album: 'Álbum ao vivo', isos: 'Imagens Linux', note: 'até amanhã' },
  ru: { talks: 'Доклады конференции', album: 'Концертный альбом', isos: 'Образы Linux', note: 'до завтра' },
};

// The files of the file server and their sizes. missing-file.zip is not there on purpose.
const SIZES = {
  'keynote-talk-01.mp4': 41.9 * MB,
  'panel-storage-02.mp4': 38.4 * MB,
  'lightning-talks-03.mp4': 29.6 * MB,
  'closing-talk-04.mp4': 28.1 * MB,
  'live-01-opening.flac': 9.8 * MB,
  'live-02-harbour.flac': 10.4 * MB,
  'live-03-night-shift.flac': 8.9 * MB,
  'live-04-encore.flac': 8.6 * MB,
  'ubuntu-26.04-desktop-amd64.iso': 3.6 * GB,
  'debian-13.2.0-amd64-DVD-1.iso': 3.9 * GB,
  'archlinux-2026.11.01-x86_64.iso': 1.2 * GB,
  'linuxmint-23-cinnamon-64bit.iso': 2.9 * GB,
  'opensuse-tumbleweed-dvd-x86_64.iso': 4.4 * GB,
  'fedora-workstation-43.iso': 1.3 * GB,
};
const SHIPMENTS = [
  { key: 'talks', dir: 'video/2026', files: ['keynote-talk-01.mp4', 'panel-storage-02.mp4', 'lightning-talks-03.mp4', 'closing-talk-04.mp4'] },
  { key: 'album', dir: 'audio', files: ['live-01-opening.flac', 'live-02-harbour.flac', 'live-03-night-shift.flac', 'live-04-encore.flac'] },
];
const ISOS = ['ubuntu-26.04-desktop-amd64.iso', 'debian-13.2.0-amd64-DVD-1.iso', 'archlinux-2026.11.01-x86_64.iso', 'linuxmint-23-cinnamon-64bit.iso', 'opensuse-tumbleweed-dvd-x86_64.iso'];
const PASTED = (note) => [`${FILES}/fedora-workstation-43.iso`, `${FILES}/keynote-talk-01.mp4`, `${FILES}/missing-file.zip`, note].join('\n');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const children = [];
const temp = mkdtempSync(join(tmpdir(), 'fret-shots-'));
let files;

// Stops Fret and Chrome, waits until they have exited (Fret may still be writing), then
// deletes the temporary folder and its downloads.
let cleaning;
let guard;
function cleanup() {
  return (cleaning ??= stopAll());
}
async function stopAll() {
  clearInterval(guard);
  await Promise.all(
    children.map((c) => (c.exitCode !== null ? null : new Promise((r) => (c.once('exit', r), c.kill('SIGTERM'))))),
  );
  files?.closeAllConnections();
  files?.close();
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
process.on('SIGINT', () => cleanup().then(() => process.exit(130)));

function checkDisk() {
  const s = statfsSync(temp);
  const free = s.bavail * s.bsize;
  if (free < 8 * GB) throw new Error(`only ${(free / GB).toFixed(1)} GB free on the disk, stopping`);
}

// A file server that sends zeros, with HEAD and Range (for segmented downloads).
function serveFiles() {
  const zeros = Buffer.alloc(1 << 16);
  const server = createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url, FILES).pathname.slice(1));
    const size = SIZES[name];
    if (!size) return res.writeHead(404).end();
    const total = Math.round(size);
    let start = 0;
    let end = total - 1;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range) {
      start = range[1] ? Number(range[1]) : total - Number(range[2]);
      end = range[1] && range[2] ? Math.min(Number(range[2]), total - 1) : total - 1;
    }
    const headers = { 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes', 'Content-Type': 'application/octet-stream' };
    if (range) headers['Content-Range'] = `bytes ${start}-${end}/${total}`;
    res.writeHead(range ? 206 : 200, headers);
    if (req.method === 'HEAD') return res.end();
    let left = end - start + 1;
    const pump = () => {
      while (left > 0) {
        const chunk = left >= zeros.length ? zeros : zeros.subarray(0, left);
        left -= chunk.length;
        if (!res.write(chunk)) return res.once('drain', pump);
      }
      res.end();
    };
    res.on('close', () => (left = 0));
    pump();
  });
  return new Promise((r) => server.listen(8099, '127.0.0.1', () => r(server)));
}

async function api(method, path, body) {
  const res = await fetch(`${APP}/api/v1${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

async function waitFor(what, test, timeout = 300_000) {
  const until = Date.now() + timeout;
  while (Date.now() < until) {
    if (await test()) return;
    checkDisk();
    await sleep(500);
  }
  throw new Error(`timed out waiting for ${what}`);
}

// A minimal DevTools client for one tab.
async function openTab() {
  const target = await (await fetch('http://127.0.0.1:9334/json/new?about:blank', { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let id = 0;
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  };
  await new Promise((r) => (ws.onopen = r));
  const send = (method, params = {}) =>
    new Promise((r, j) => {
      const i = ++id;
      pending.set(i, (m) => (m.error ? j(new Error(`${method}: ${m.error.message}`)) : r(m.result)));
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  const close = async () => {
    ws.close();
    await fetch(`http://127.0.0.1:9334/json/close/${target.id}`);
  };
  return { send, evaluate, close };
}

// Each screen is taken in a new tab, closed afterwards: closing it ends the live event stream
// of the page (Chrome keeps at most 6 connections per server, open streams make pages wait).
async function shoot(lang, theme, path, out, prepare) {
  const tab = await openTab();
  await tab.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
  // The language and the theme are set before the scripts of the app run.
  await tab.send('Page.addScriptToEvaluateOnNewDocument', {
    source: `if (location.origin === ${JSON.stringify(APP)}) { localStorage.setItem('fret.lang', ${JSON.stringify(lang)}); localStorage.setItem('fret.theme', ${JSON.stringify(theme)}); }`,
  });
  await tab.send('Page.navigate', { url: APP + path });
  await sleep(1800);
  if (prepare) await prepare(tab);
  const { data } = await tab.send('Page.captureScreenshot', { format: 'png' });
  await tab.close();
  const file = join(OUT, lang, `${out}-${theme}.png`);
  const big = file.replace(/\.png$/, '.2x.png');
  writeFileSync(big, Buffer.from(data, 'base64'));
  // Taken in 2x for sharp text, then brought back to 1440 x 900 (sips, macOS).
  execFileSync('sips', ['--resampleWidth', '1440', big, '--out', file], { stdio: 'ignore' });
  rmSync(big);
  console.log(`  ${lang}/${out}-${theme}.png`);
}

async function main() {
  if (!existsSync(FRET)) throw new Error(`${FRET} not found: run make build in the Fret repository`);
  checkDisk();
  // The disk is watched all along, not only between two steps.
  guard = setInterval(() => {
    try {
      checkDisk();
    } catch (e) {
      clearInterval(guard);
      cleanup().then(() => (console.error(e.message), process.exit(1)));
    }
  }, 2000);
  guard.unref();
  files = await serveFiles();

  // Fret, in English on the server side, with its own data.
  const fret = spawn(FRET, ['serve', '-auth', 'none', '-addr', '127.0.0.1:8090', '-collect-addr', 'off', '-data-dir', join(temp, 'data'), '-download-dir', join(temp, 'downloads'), '-log-level', 'warn'], { stdio: 'inherit' });
  children.push(fret);
  await waitFor('Fret', () => fetch(`${APP}/api/v1/health`).then((r) => r.ok, () => false), 20_000);

  // Two shipments delivered then stored, at full speed.
  console.log('Setting up the scene…');
  await api('PUT', '/settings/queue', { open: true, slots: 4, speedLimit: 0, segments: 4, storeAfter: 24 });
  const stored = {};
  for (const s of SHIPMENTS) {
    const p = await api('POST', '/packages', { name: DATA.en[s.key], dir: s.dir, links: s.files.map((f) => `${FILES}/${f}`) });
    stored[s.key] = p.id;
  }
  await waitFor('the deliveries', async () => {
    const q = await api('GET', '/queue');
    const ids = Object.values(stored);
    return q.packages.filter((p) => ids.includes(p.id)).every((p) => p.files.every((f) => f.status === 'finished'));
  });
  for (const id of Object.values(stored)) await api('POST', `/packages/${id}/store`);

  // The Linux images in transit: fast until the first one has a bit more than a tenth, then
  // the gauge of the scene, 12 MB/s over 3 doors.
  await api('PUT', '/settings/queue', { slots: 3, speedLimit: 0 });
  const isos = await api('POST', '/packages', { name: DATA.en.isos, dir: 'isos', links: ISOS.map((f) => `${FILES}/${f}`) });
  const parcel = () => api('GET', '/queue').then((q) => q.packages.find((p) => p.id === isos.id).files.find((f) => f.name === ISOS[0]));
  await waitFor('the first image', async () => {
    const f = await parcel();
    return f && f.size > 0 && f.received >= f.size * 0.1;
  });
  await api('PUT', '/settings/queue', { speedLimit: 12 * MB });
  await sleep(3000);
  const parcelId = (await parcel()).id;

  // Chrome, in English for its own texts.
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9334', `--user-data-dir=${join(temp, 'chrome')}`, 'about:blank'], { stdio: 'ignore', env: { ...process.env, LANG: 'en_US.UTF-8' } });
  children.push(chrome);
  await waitFor('Chrome', () => fetch('http://127.0.0.1:9334/json/version').then((r) => r.ok, () => false), 20_000);
  const rename = async (lang) => {
    for (const [key, id] of [...Object.entries(stored), ['isos', isos.id]]) await api('PATCH', `/packages/${id}`, { name: DATA[lang][key] });
  };

  // The parcel in transit first, in every language, while its progress barely moves.
  for (const lang of LANGS) {
    mkdirSync(join(OUT, lang), { recursive: true });
    await rename(lang);
    for (const theme of ['dark', 'light']) await shoot(lang, theme, `/parcels/${parcelId}`, 'parcel');
  }
  for (const lang of LANGS) {
    await rename(lang);
    for (const theme of ['dark', 'light']) {
      checkDisk();
      await shoot(lang, theme, '/warehouse', 'warehouse');
      await shoot(lang, theme, '/shipments/new', 'new-shipment', async (tab) => {
        // Types the pasted text, then waits for the check of the links and the label.
        await tab.evaluate(`(() => { const t = document.querySelector('#links'); t.value = ${JSON.stringify(PASTED(DATA[lang].note))}; t.dispatchEvent(new Event('input', { bubbles: true })); t.blur(); return true; })()`);
        await sleep(2500);
      });
    }
  }
}

main()
  .then(() => cleanup().then(() => console.log('Done.')))
  .catch((e) => cleanup().then(() => (console.error(e.message), process.exit(1))));
