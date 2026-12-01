---
title: Shipping files
description: Paste links, check the shipment before departure, choose its folder and its priority.
order: 2
---

A **shipment** groups links that travel together: same folder, same priority, same password. Each link becomes a **parcel**. Open the screen with **New shipment**, under the lists of the dock, or press <kbd>N</kbd> from any screen.

## Paste your links

Paste your links into **Links to ship**. The field accepts any text:

- every `http` or `https` link becomes a parcel, in the order of the text;
- a link pasted twice counts only once;
- the rest (words, other kinds of links) is ignored, and Fret says how many fragments it left out.

A shipment can hold up to 1,000 links.

## The check before departure

Less than a second after you stop typing, Fret asks the carrier of each link. Each row shows the file name, its carrier, its weight and its availability: **Available**, **Not found** (the parcel will be left out) or **On departure** (the link is checked when it leaves).

This check is only a preview: even if it fails, you can ship.

## Prepare the shipment

Under the links, four fields, all optional:

| Field | What it is for |
| --- | --- |
| **Shipment name** | Empty: the file name for a single link, otherwise “Shipment of 3 parcels”. |
| **Password** | For protected links (1fichier, MediaFire, WeTransfer, or through a forwarder) and for archives to unpack. |
| **Warehouse** | A folder inside your download folder, such as `series/doc`. Empty: the root. |
| **Priority** | **Standard**, **Express** or **Overnight**, see below. |

On the right, the **label preview** shows the shipment as it will leave: its folder, its total weight, its carriers and its priority. Click **Ship 3 parcels**, or press <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>) in the links field.

## Priorities

| Priority | When the parcels leave |
| --- | --- |
| **Standard** | Next in line, in the order of the shipments. |
| **Express** | Before all the others, at the next free door. |
| **Overnight** | During the night slot of the [dock hours](/guide/dock). Without a night slot, after all the others. |

A transfer in progress is never stopped to make room: the priority only decides who takes the **next** free door. You can change the priority of a shipment later, from the page of any of its parcels.

## Folder links

A folder link from MEGA, Google Drive, MediaFire or Pixeldrain is a **consignment**: when it leaves, Fret opens it and replaces it with one parcel per file, in the same shipment. The tree of the folder is rebuilt in the warehouse. A folder can hold up to 1,000 files.

## A link already known

Fret never downloads the same thing twice. A link already on the dock or already delivered, or a file that already exists in the destination folder, becomes a parcel **Already in the warehouse**, in the **Returns** list. Nothing is overwritten.

To download it again, first delete or rename the existing file, then open the parcel and click **Send back to the dock**.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://opalehq.github.io/fret/use/new-shipment/">New shipment</a> · <a href="https://opalehq.github.io/fret/use/command-line/">Command line</a></p></div>
