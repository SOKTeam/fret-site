---
title: Settings
description: Every setting of Fret in plain words. Everything applies at once, without a restart.
order: 8
---

Open the settings with the gear, at the top right. Everything you change applies **right away**, without restarting Fret.

## Gauge

The **gauge** is the top speed of the whole dock, shared between the downloads. Pick a proposed value, **No limit**, or **other** to type your own. The downloads in progress slow down or speed up at once.

> **Good to know** To leave room on your connection, choose a gauge a little below your bandwidth. The [dock hours](/guide/dock) can also lower it at certain hours only.

## Dock doors

- **Dock doors**: how many parcels travel at the same time, from 1 to 12. Default: 3.
- **Segments per parcel**: in how many pieces a large file downloads at once, from 1 to 16. Default: 4. Some services accept fewer.
- **Dock open**: off, nothing leaves, and the parcels in transit go back to the dock keeping what they received.

## Dock hours

Weekly slots to close the dock, limit the gauge, or open the slot of the **Overnight** shipments. See [Following your parcels on the dock](/guide/dock).

## Store delivered shipments

How long a fully delivered shipment stays on the dock before moving to the [warehouse](/guide/warehouse): 1 hour, 6 hours, 1 day (default), 3 days, 7 days, or **Never**.

## Collection and unpacking

- **Collection (Click'n'Load)**: receive the links of websites and extensions. See [Sending from the browser](/guide/browser).
- **Confirm collected shipments**: collected shipments wait for your go on the dock. On by default, and best left that way.
- **Automatic unpacking** and **Discard the boxes**: see [Unpacking](/guide/unpacking).
- **Saved passwords**: one per line, tried after the one of the shipment.

## Appearance

These choices only apply **to this browser**:

- **Theme**: **Night dock** (dark), **Day dock** (light) or **Auto** to follow your system;
- **Language**: by default, the one of your browser.

## Dock access

**Change password**: type the current one, then the new one, of at least 8 characters. Every device has to sign in again, this one included.

## API tokens

Tokens let the command line and your scripts use Fret without a browser. Give the token a name, click **Create**, then **Copy**: it is shown **only once**. **Revoke** deletes it, and the scripts that used it lose access at once.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://sokteam.github.io/fret/use/settings/">Settings</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuration</a> · <a href="https://sokteam.github.io/fret/api/">API</a></p></div>
