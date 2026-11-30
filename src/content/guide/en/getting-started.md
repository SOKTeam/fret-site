---
title: Getting started
description: From installation to your first delivered file, in about ten minutes.
order: 1
---

## What you need

- **A machine that stays on** while it downloads: a server, a NAS, a Raspberry Pi or your computer.
- **Docker** on that machine. On Linux, the program alone works too.
- **The links** of the files you want to download.

## Install Fret

On the chosen machine, open a terminal and run this command:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

Fret starts, and starts again on its own with the machine. If your NAS has an interface for Docker, you can create the container there, without a terminal, with the same settings: the image `ghcr.io/sokteam/fret:latest`, port `8080` and the two folders `/data` and `/downloads`.

> **Good to know** Your files arrive in the folder mounted on `/downloads`. To find them straight on your machine, mount one of your folders there: the [Installation](https://sokteam.github.io/fret/guide/installation/) page of the documentation shows how.

## Open the dock

In your browser, open `http://localhost:8080`, or the address of the machine followed by `:8080` if Fret runs elsewhere, for instance `http://192.168.1.20:8080`.

On the first visit, Fret shows the **First run** screen. Choose a password of at least 8 characters, confirm it, then click **Open the dock**. This password is asked on every new device.

You arrive on **The dock**: it is empty and ready.

## Add your accounts

This step is optional. If you have a debrid service (AllDebrid, Real-Debrid) or a premium account at a hoster (1fichier, Rapidgator, Pixeldrain), open **Carriers** in the top bar and add its key. Fret checks it at once:

| Stamp | What it means |
| --- | --- |
| **Approved** | The key is valid, Fret will use it. |
| **Refused** | The key was not accepted: check it and paste it again. |

Without any account, Fret already downloads direct links and the free mode of the hosters that allow it.

## Ship your first links

Click **New shipment**, or press <kbd>N</kbd>, and paste your links into **Links to ship**. You can paste a whole block of text, a message for instance: Fret keeps the links and ignores the rest.

A moment later, each link is checked with its carrier:

| State | What it means |
| --- | --- |
| **Available** | The file is online. |
| **Not found** | The link is dead: it will be left out of the shipment. |
| **On departure** | The service said nothing in advance; the link will be checked when it leaves. |

Under the links, everything is optional: the shipment name, a password for protected links or archives, a folder of the warehouse (for instance `series/doc`) and the priority. Finally click **Ship 3 parcels**: the button counts the parcels of your shipment.

## Follow the journey

You are back on the dock. Your parcels wait in **At the dock**, then take a door as soon as one is free: they turn **Picked up**, then **In transit**, with their speed and the time left.

Click a parcel: its label shows, stamped at each step. **Open the parcel** shows the details, piece by piece, and the history of its journey.

On arrival, Fret checks the file (**Inspection on arrival**) then marks it **Delivered**. If it is an archive, it is unpacked as soon as all its volumes are in.

## Find the file

The file is in your download folder, at the root or in the folder chosen for the shipment.

When all the parcels of a shipment are delivered, the shipment leaves the dock for the **Warehouse**: 24 hours after its last parcel, or at once if you click **Store**. You can find it there any time with the search.

## What next?

- [Shipping files](/guide/shipping): everything a new shipment allows, priorities and folder links included.
- [Carriers and accounts](/guide/carriers): how Fret picks the best route for each file.
- [Sending from the browser](/guide/browser): ship in one click from a website.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://sokteam.github.io/fret/guide/installation/">Detailed installation</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuration</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">systemd service</a></p></div>
