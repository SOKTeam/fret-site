---
title: Sending from the browser
description: Ship links in one click from a website, with Click’n’Load, even when Fret runs on a NAS.
order: 5
---

**Collection** lets websites and browser extensions send their links to Fret in one click. It speaks **Click’n’Load**, the same language as JDownloader and pyLoad: anything that can send them links can send them to Fret.

## How it works

A Click’n’Load button on a page, or an extension, sends its links to the address `127.0.0.1:9666`, that is **to the computer where the browser runs**. Fret listens on this port and turns them into a shipment, with the name and the password given by the site.

For safety, the shipment arrives **on hold**: a **Collection** panel shows at the top of the dock. **Ship** sends it off, **Refuse** deletes it.

> **Why this confirmation?** Any page you visit can send links to this port. Without confirmation, these links would leave at once and fill your dock. You can turn it off in the settings, but only if you accept that risk.

## If Fret runs on the same computer

This is the simplest case: there is nothing to do. With Docker, just check that port `9666` is open, as in the command of [Getting started](/guide/getting-started).

## If Fret runs on a NAS or a server

The browser sends the links to **your** computer, not to the NAS. That address must therefore lead to Fret. Two ways:

- **an extension that lets you choose the address** it sends to: enter the address of your NAS and port `9666`;
- **a port forward** from your computer to the NAS. The [Collection](https://sokteam.github.io/fret/use/collection/) page of the documentation gives the command.

## If nothing arrives

- Check that **Collection (Click'n'Load)** is on in **Settings › Collection and unpacking**: the listening address is shown there.
- If JDownloader or pyLoad runs on the same machine, they already use port `9666`, and Fret starts without collection. Close them, then restart Fret.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://sokteam.github.io/fret/use/collection/">Collection</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuration</a></p></div>
