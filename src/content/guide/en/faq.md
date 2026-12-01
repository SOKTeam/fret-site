---
title: Questions and troubleshooting
description: Answers to the frequent questions, and what to do when a parcel does not leave or does not arrive.
order: 9
---

## General

### Is Fret free?

Yes. Fret is free software, its code is open, under the AGPL-3.0 license. There is no paid version and no account to create.

### Do I need a debrid service?

No. Without one, Fret goes through your premium accounts, the free mode of the hosters or the direct link. With AllDebrid or Real-Debrid, it also opens every hoster of your subscription.

### Does Fret handle torrents or captchas?

No. Fret is about direct downloads: torrents and magnet links are not planned, and it does not solve captchas. A hoster that asks for one, like Rapidgator in free mode, goes through an account or a forwarder.

### Can several people use it?

Fret is made for one person: a single password protects the whole dock. Several devices can sign in with that password.

### What happens if Fret restarts in the middle of a download?

Nothing is lost. The parcels in transit resume exactly where they were, as long as the original server accepts to send the rest of the file. Otherwise, the parcel starts over, rather than risk a damaged file.

### How do I update Fret?

With Docker Compose, two commands: `docker compose pull`, then `docker compose up -d`. Your settings and your shipments are kept, and the transfers in progress resume.

## A parcel does not leave or does not arrive

Fret recognises each problem and acts on its own when it can. Open the parcel: its **reason** says what is going on.

| What you see | Why | What to do |
| --- | --- | --- |
| **Missed delivery** | Network cut or busy server. | Nothing: Fret tries again on its own, further and further apart. After 5 attempts, the parcel is held; **Release** starts it again. |
| **Held at customs** | The hoster imposes a wait in free mode. | Nothing: the parcel leaves again on its own at the given time. |
| **Return to sender** | The link is dead, or access is refused. | Check the link. If it comes back, **Send back to the dock**. |
| **Held at the dock**, password | The link is protected. | Delete the parcel and ship the link again with the right password. |
| **Held at the dock**, subscribers only | The file needs a premium account. | Add an account or a forwarder, then **Release**. |
| **Held at the dock**, key refused or quota | Your account was refused. | Fret already tried the other routes. Fix the account in **Carriers**, then **Release**. |
| **Damaged parcel** | The size does not match on arrival. | **Send back to the dock** downloads it again, from the start. |
| **Already in the warehouse** | The file already exists. | Nothing was overwritten. To download it again, delete or rename the old one, then **Send back to the dock**. |

## Other issues

### Nothing leaves the dock

Look at the line above the title: **DOCK CLOSED** means that the dock was closed by hand or by the **dock hours**. Open it again with **Open the dock**, or check your slots in the settings. Also check that **Overnight** shipments are not simply waiting for their slot.

### Everything is slow

Look at the **gauge** in the settings and in the dock hours: the lowest of the limits applies. In free mode, a hoster can also limit the speed or accept only one parcel at a time.

### The interface shows “Connection lost”

Fret no longer answers: it is restarting, or the network dropped. The interface connects again on its own as soon as it is back, and the dock reloads.

### I forgot my password

The [Troubleshooting](https://opalehq.github.io/fret/operate/troubleshooting/) page of the documentation explains how to erase it from the server. Fret then asks you for a new one, as on the first run: your shipments, your accounts and your tokens are kept.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://opalehq.github.io/fret/reference/statuses/">Statuses</a> · <a href="https://opalehq.github.io/fret/operate/troubleshooting/">Troubleshooting</a> · <a href="https://opalehq.github.io/fret/operate/upgrading/">Upgrading</a></p></div>
