// Fetches the latest GitHub release of Fret at build time so the download links
// stay in sync with the published release. Fret ships a Docker image and two Linux
// archives (fret_<version>_linux_amd64.tar.gz, fret_<version>_linux_arm64.tar.gz).
// Before the first release, or if the API is unreachable, the links point to the
// releases page of the repository: no version number is ever made up.

export const REPO = 'opalehq/fret';
export const GITHUB = `https://github.com/${REPO}`;
export const IMAGE = 'ghcr.io/opalehq/fret';
const RELEASES = `${GITHUB}/releases`;
// A token, when the build has one, lifts the limit of 60 calls an hour.
const TOKEN = process.env.GITHUB_TOKEN;
const HEADERS = { Accept: 'application/vnd.github+json', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

const FALLBACK = {
  version: null,
  linux: { amd64: { url: RELEASES, size: null }, arm64: { url: RELEASES, size: null } },
};

function formatSize(bytes) {
  return `${Math.round(bytes / 1024 / 1024)} MB`;
}

// Picks each Linux archive by the end of its file name; a missing one is null.
function platformAssets(assets = []) {
  const pick = (suffix) => {
    const asset = assets.find((a) => a.name.endsWith(suffix));
    return asset ? { url: asset.browser_download_url, size: formatSize(asset.size) } : null;
  };
  return { linux: { amd64: pick('_linux_amd64.tar.gz'), arm64: pick('_linux_arm64.tar.gz') } };
}

// Asked once per build: the header and the download page show the links.
let latest;
export function getLatestRelease() {
  latest ??= loadLatestRelease();
  return latest;
}

async function loadLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: HEADERS });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const data = await res.json();
    const { linux } = platformAssets(data.assets);
    return {
      version: data.tag_name.replace(/^v/, ''),
      linux: { amd64: linux.amd64 ?? FALLBACK.linux.amd64, arm64: linux.arm64 ?? FALLBACK.linux.arm64 },
    };
  } catch (err) {
    console.warn(`[release] Falling back to the releases page: ${err.message}`);
    return FALLBACK;
  }
}

// Fetches every published release so the releases page can list past versions.
// Drafts and pre-releases are kept out; returns [] if the API is unreachable.
let every;
export function getAllReleases() {
  every ??= loadAllReleases();
  return every;
}

async function loadAllReleases() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers: HEADERS });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const data = await res.json();
    return data
      .filter((r) => !r.draft && !r.prerelease)
      .map((r) => ({
        version: r.tag_name.replace(/^v/, ''),
        tag: r.tag_name,
        date: r.published_at,
        notesUrl: r.html_url,
        ...platformAssets(r.assets),
      }));
  } catch (err) {
    console.warn(`[release] Could not load release history: ${err.message}`);
    return [];
  }
}
