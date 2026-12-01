---
title: Following your parcels on the dock
description: The steps of each parcel, the doors, the speed, the dock hours.
order: 3
---

**The dock** is the main screen of Fret: everything that is waiting, travelling or just arrived. It updates live, there is nothing to refresh.

## Reading the dock

The title says what matters right now: “4 parcels in transit.”, “2 parcels at the dock.”… Under it, a line gives the total speed, the free doors and the expected time of the last arrival.

The first section of the list, **At the doors**, shows the dock doors: each door carries one parcel at a time, with its progress and the time left. A free door stays in the list, faint, **waiting for a parcel**.

The other parcels are listed by step:

| List | Parcels |
| --- | --- |
| **At the dock** | Waiting for a door, held, or waiting for a new attempt. |
| **In transit** | Picked up, held at customs, being inspected or being unpacked. |
| **Delivered** | Arrived in the warehouse. |
| **Unpacked** | Delivered archives whose content has been extracted. |
| **Returns** | Dead links, damaged parcels, and files already in the warehouse. |

Click a door or a parcel: its **label** shows on the right, with its number, its destination, its weight, its carrier and a stub stamped with its last steps.

## What each step means

| Step | What happens |
| --- | --- |
| **At the dock** | The parcel waits for a free door. |
| **Picked up** | Fret looks for the best route for this file. |
| **In transit** | The file is downloading. |
| **Held at customs** | The hoster imposes a wait: the parcel leaves again on its own at the given time. |
| **Missed delivery** | The network or the server failed: Fret tries again on its own, further and further apart. |
| **Held at the dock** | The parcel waits for something from you; its reason says what. |
| **Inspection on arrival** | Fret checks the size of the file that arrived. |
| **Delivered** | The file is in the warehouse. |
| **Return to sender** | The link is dead or access is refused. |
| **Damaged parcel** | The size does not match on arrival. |

What to do when a parcel is held is in [Questions and troubleshooting](/guide/faq).

## Acting on a parcel

**Open the parcel** shows its page: its pieces downloading side by side, the history of its journey and its actions.

| Button | Effect |
| --- | --- |
| **Hold at the dock** | Puts the parcel aside; in transit, it keeps what it already received. |
| **Release** | Puts it back at the dock: it resumes where it stopped. |
| **Send back to the dock** | Gives it a new chance, right now. |
| **Remove from the dock** | For a delivered parcel: it leaves the dock, the file stays in the warehouse. |

For a whole shipment, **Move to the front** makes it leave before the other shipments of the same priority.

## Closing the dock

**Close the dock**, under the lists, stops every departure: the parcels in transit go back to the dock keeping what they received, and resume when you click **Open the dock**. A cut, a restart or an update have the same effect: nothing is lost.

## Dock hours

In **Settings › Dock hours**, you can plan slots every week. Each slot has its days, its start and end time, and an action:

| Action | During the slot |
| --- | --- |
| **Night slot** | The **Overnight** shipments may leave. |
| **Limit the gauge** | The speed of the dock is limited to the chosen value. |
| **Close the dock** | Nothing leaves. |

A slot that ends before it starts runs past midnight: `22:00 → 06:00` covers the night. The changes apply after **Save the hours**.

> **Example** To keep your connection free during the day: Monday to Friday, from 08:00 to 19:00, **Limit the gauge** to 2 MB/s.

<div class="more"><b>Go further</b><p>The technical documentation, for the details and the advanced settings: <a href="https://opalehq.github.io/fret/use/dock/">The dock</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Dock hours</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Statuses</a></p></div>
