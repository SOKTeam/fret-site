// The services Fret knows. carriers.json is read from Fret itself by
// scripts/carriers.mjs (GET /api/v1/carriers, the list of the Carriers screen of the
// app), at each version of Fret. The menu, the footer, the home page and the
// Carriers page count from here.
//
// A few facts are told by the interface of the app, not by the API: they are the
// NOTES below, to keep in step with the app (web/src/routes/(app)/carriers).

import data from './carriers.json';

export interface Forwarder { name: string; domains: string[]; key: 'key' | 'token' }
export interface Hoster {
  name: string;
  domains: string[];
  /** What a premium account needs: '' when the service has none. */
  premium: '' | 'key' | 'login' | 'optionalKey';
  /** Parcels at a time without an account: 0 = no limit, -1 = no free mode. */
  free: number;
  why?: 'captcha' | 'ipQuota';
  folders: boolean;
}

const NOTES: Record<string, Partial<Hoster> & Partial<Forwarder>> = {
  // The site of each forwarder, and Real-Debrid calls its key a token.
  alldebrid: { domains: ['alldebrid.com'] },
  realdebrid: { domains: ['real-debrid.com'], key: 'token' },
  // Free downloads ask for a captcha, which Fret does not solve (NO_FREE in the app).
  rapidgator: { free: -1, why: 'captcha' },
  // The transfer quota is counted per IP address: one parcel at a time.
  mega: { why: 'ipQuota' },
  // The key only lifts the limits of the free mode.
  pixeldrain: { premium: 'optionalKey' },
};

const PREMIUM = { key: 'key', login_password: 'login', login_key: 'login', none: '' } as const;

export const FORWARDERS: Forwarder[] = data.forwarders.map((f) => ({ name: f.name, domains: [], key: 'key' as const, ...NOTES[f.id] }) as Forwarder);

// Services with a premium account first, then the others, each in the order of Fret.
export const HOSTERS: Hoster[] = data.hosters
  .map((h) => ({
    name: h.name,
    domains: h.domains,
    premium: PREMIUM[h.credentials as keyof typeof PREMIUM] ?? 'key',
    free: h.freeSlots,
    folders: h.folders,
    ...NOTES[h.id],
  }) as Hoster)
  .sort((a, b) => Number(!a.premium) - Number(!b.premium));

/** The four routes of the menu, with their counts. */
export const COUNTS = {
  forwarders: FORWARDERS.length,
  premium: HOSTERS.filter((h) => h.premium).length,
  free: HOSTERS.filter((h) => h.free >= 0).length,
  hosters: HOSTERS.length,
};
