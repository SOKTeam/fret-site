---
title: The warehouse
description: Where your files arrive, how shipments are stored, and how to find them again.
order: 7
---

The **warehouse** is two things:

- on your disk, your **download folder**, where every parcel is delivered;
- in the interface, the **Warehouse** screen: the **register** of the shipments that arrived and the **stock** of your disk.

The dock keeps what moves, the warehouse what has arrived.

## Where the files go

Each shipment is delivered into the folder chosen in the new shipment (`series/doc`, for instance), or at the root. A folder link rebuilds its own tree.

A file being downloaded carries the `.fret` extension, then takes its real name on delivery. A file that already exists is **never overwritten**: the parcel is marked **Already in the warehouse** instead.

## Storing shipments

A shipment is **stored**, it leaves the dock for the register, when **all** its parcels are delivered:

- on its own, after the delay chosen in **Settings › Store delivered shipments**: 1 day by default, from 1 hour to 7 days, or **Never**;
- at once, with **Store 2 delivered shipments** on the dock, or **Store in the warehouse** on the page of one of its parcels.

A shipment with a return to sender or a damaged parcel stays on the dock, so that you see it. Storing changes nothing on the disk: the shipment only changes screen.

## The register

Stored shipments are listed from the newest.

- **Search the register**: a word of the name of a shipment, of a parcel or of a link, or a parcel number like `FR-0042`.
- **All carriers**: show only the shipments of one carrier.

Click a shipment: its label shows, with its parcels and its folder. You can then:

| Action | Effect |
| --- | --- |
| **Unpack again** | Starts the unpacking of its archives again, with a password if needed. |
| **Remove from the register** | The shipment leaves the register; the files stay on the disk. |
| **Delete the files** | Also erases its files from the disk. Fret asks for confirmation. |

## The stock of the disk

On the right of the screen, **Your disk** shows the space used and the space left, and the heaviest folders of the warehouse.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://sokteam.github.io/fret/use/warehouse/">The warehouse</a></p></div>
