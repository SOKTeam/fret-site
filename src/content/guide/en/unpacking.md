---
title: Unpacking
description: Archives opened on their own, passwords, and what to do when it fails.
order: 6
---

When a delivered parcel is an archive, Fret **unpacks** it in the same folder, as soon as all its volumes have arrived. The parcel then moves to the **Unpacked** list of the dock.

## Supported archives

| Format | Recognised names | With a password |
| --- | --- | --- |
| ZIP | `name.zip` | No: encrypted ZIP files are refused |
| RAR, RAR5 | `name.rar`, or in volumes `name.part1.rar`, `name.part2.rar`… or `name.r00`, `name.r01`… | Yes |
| 7z | `name.7z`, or in volumes `name.7z.001`, `name.7z.002`… | Yes |

An archive in several volumes is unpacked once, from the first one, when **all** its volumes are delivered. It is first opened out of sight, in a hidden folder, then laid down at once: you never see a half-extracted file.

## Passwords

Fret tries, in order:

1. the **password of the shipment**, given in the new shipment;
2. your **saved passwords**, in **Settings › Collection and unpacking**, one per line;
3. no password at all.

The first one that opens the archive wins.

## Options

In **Settings › Collection and unpacking**:

- **Automatic unpacking**, on by default: unpack as soon as an archive is complete. Off, archives stay as they are until you ask for it.
- **Discard the boxes**, off by default: delete the archive and its volumes after a **successful** unpacking. A failed unpacking never deletes anything.

## When unpacking fails

The parcel stays **Delivered**, and its page shows **Unpacking pending** with the reason:

| Reason | What to do |
| --- | --- |
| Missing or wrong password | Type it in **Archive password**, then **Unpack**. |
| Missing volume | Check that every volume is part of the shipment, then **Unpack**. |
| Encrypted ZIP | Fret cannot open it: unpack it yourself. |
| Damaged archive | The parcel turns **Damaged parcel**: **Send back to the dock** downloads it again. |

The password you type becomes the password of the shipment. The same action exists in the warehouse: **Unpack again**.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://sokteam.github.io/fret/use/unpacking/">Unpacking</a></p></div>
