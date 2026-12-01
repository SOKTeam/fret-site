---
title: Carriers and accounts
description: Add a debrid service or a premium account, and understand how Fret picks its route.
order: 4
---

Fret fetches your files from two kinds of services:

- **carriers** are the hosters themselves: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- **forwarders** are the debrid services, AllDebrid and Real-Debrid: with a subscription, they unlock the links of many hosters and deliver them at full speed.

Any other `http` or `https` link is downloaded as is, as a **direct link**. The **Carriers** screen shows them all, with the state of your accounts.

## How Fret picks the route

When a parcel leaves, Fret tries in this order:

1. **your forwarders** that support the hoster of the link;
2. **your premium account** at that hoster;
3. **the free mode** of the hoster, when it has one;
4. **the link itself**, when no carrier knows it.

When a route fails because of the account (key refused, quota spent), Fret moves to the next one on its own. When the file itself is the problem (dead link, wrong password), it stops: another route would get the same answer.

## Adding an account

On the **Carriers** screen, click the service, enter its key or its login, then **Add**. Fret checks them at once with the service, then every 12 hours.

| Service | What it needs | Where to find it |
| --- | --- | --- |
| AllDebrid | API key | On alldebrid.com, the “API keys” section of your account. |
| Real-Debrid | API token | On real-debrid.com/apitoken. |
| 1fichier | API key | In the settings of your account (subscribers). Without a key: free mode. |
| Rapidgator | Login and password | Those of your Rapidgator account. |
| Pixeldrain | API key, optional | On pixeldrain.com/user/api_keys. Without a key: free mode. |

MEGA, Google Drive, Dropbox, MediaFire and WeTransfer need no account: Fret downloads their public links.

Your keys are encrypted on the server and never shown in full again, only their last four characters. **Replace** changes a key, **Remove** erases it, **Test** checks it right away and **Disable** keeps it without using it.

## The state of your accounts

| Stamp | What it means | Used to download |
| --- | --- | --- |
| **Approved** | Valid premium account. | Yes |
| **To check** | Saved, not checked yet. | Yes |
| **Not premium** | Valid key, but no subscription. | No |
| **Expired** | The subscription has ended. | No |
| **Refused** | The service rejects the key or the password. | No |
| **Unreachable** | The check failed (service down, network). | If it was premium at the last check |
| **Disabled** | Set aside with **Disable**. | No |

When a service refuses the key during a download, the account turns **Refused** at once. When it reports a spent quota, the account is set aside for one hour. In both cases, the parcel moves to the next route.

## Free mode

Without a subscription, some hosters only accept a few parcels at a time: one for 1fichier, MEGA and Rapidgator, two for Pixeldrain. Their other parcels wait for their turn without blocking the rest of the dock. An approved forwarder or a premium account lifts this limit.

Some hosters also impose a wait before each free download: the parcel is then **Held at customs** until the given time, then leaves again on its own.

> **Rapidgator** In free mode, Rapidgator asks for a captcha, which Fret does not solve: its links wait for an account or a forwarder that supports it.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://opalehq.github.io/fret/use/carriers/">Carriers and forwarders</a> · <a href="https://opalehq.github.io/fret/reference/services/">Supported services</a></p></div>
