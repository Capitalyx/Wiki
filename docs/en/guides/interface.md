---
title: Interface
description: HUD, HUD editor, mission tracker, X menu, inventory, trunk, chat and notifications
---

The keys listed are the default ones. Change them in **Settings → Key Bindings → FiveM** (`X`, `TAB` and `B` keys).

## The HUD

| Element | Content |
|---------|---------|
| **Money and job** | Your money and current job (top right) |
| **Current mission** | What to do right now (see below) |
| **Tutorial** | The current tutorial step |
| **Job rush** | The job that pays more right now |
| **Community goal** | Progress of the server goal and your share |
| **Gas station** | Customers and tank while your station is open |
| **Bakery oven** | The batch baking, near your bakery oven |
| **Vehicle speedometer** | Speed, fuel and damage |
| **Train dashboard** | Train or tram info while on duty |
| **XP bar** | XP earned and level-ups |

### Edit the HUD: `/hud_edit`

The `/hud_edit` command opens the editor:

- drag each element with the mouse to place it;
- click an element to set its **Size**, or **Hide** it; the mouse wheel over an element also changes its size;
- arrow keys for fine adjustment (Shift = ×10);
- **Adapt to resolution** scales the whole HUD to your screen (reference 1920×1080);
- **Reset** (one element) or **Reset all**;
- **Save** to keep the layout, **Cancel** or `Esc` to leave without changes.

The **Chat** and the **Minimap** can also be set in the editor (position, size, hide). A hidden chat still opens with `T`. The big map and notifications cannot be moved.

The layout is saved on your PC.

## Mission tracker

While working a job, the **Current mission** panel shows the current objective, a detail and a progress bar (stops, parcels, liters…). It updates by itself at each step. `/stopJob` ends your duty and clears the panel.

In the **Rest Zone**, when it is free, the same panel shows your loyalty points, the time counted today and when your rest bonus is ready (see [Money](/en/guides/money/#rest-zone-and-loyalty-shop)).

## The X menu

`X` key:

| Tab | Content |
|-----|---------|
| **Online players** | Who is playing right now, with their job and total level |
| **Profile** | Player, Driving, Strength axes, global tree, active bonuses, statistics |
| **Challenges** | Daily and weekly challenges |
| **Achievements** | Permanent tiers and their rewards |
| **Leaderboards** | Weekly earnings, fortune, total level, by job |
| **Real estate** | Your properties, their rent and their register |

See [Progression](/en/guides/progression/) and [Money](/en/guides/money/) for the details of each tab.

Other menus: `/skills` (levels of all your jobs), the **Job Center** (pick a job, open its skill tree), the garage and the dealership (see [Vehicles](/en/guides/vehicles/)).

## Inventory

`TAB` key: **My inventory**.

- **Pockets**: 40 slots and **50 kg** base. The **Strength** axis adds 2 kg every 10 levels, the global tree up to 15 kg.
- Click an item to see its details and actions (**Use**, **Give**, **Drop**).

| Shortcut | Action |
|----------|--------|
| Drag | Move |
| Shift + click | Transfer all |
| Ctrl + click | Split a stack |
| Double-click | Use / take |
| Right-click | Actions |
| `Esc` | Close |

**On the ground**: a dropped item shows as a bag. Items dropped at the same spot are grouped together. To pick them up, open your inventory right next to them: they appear in the **Ground** column. A drop nobody touches disappears after 15 minutes.

**Give**: to a nearby player. Some items cannot be given (the miner's ores and ingots, for example).

**Trunk**: `B` key near your vehicle. Only your vehicles and your job vehicle on a mission can be opened (see [Vehicles](/en/guides/vehicles/#trunk)).

**Supplier**: some places (delivery dock, gas station warehouse, bakery supplier) open a **Supplier** column: drag an item into your pockets to take or buy it.

## Chat

`T` key. Tabs:

- **General**: the whole server;
- **Jobs**: only players with the same job as you (also with `/job <message>`);
- **Server**: server announcements (level-ups, events), read-only.

Private messages: `/mp <unique ID> <message>` opens a **PM** tab with that player. `/mpclose` closes the open private conversation.

Your Discord role (staff, beta tester…) shows in color in front of your name.

<Aside type="tip">

In the chat, `Tab` completes commands and `↑` `↓` pick from the suggestion list.

</Aside>

## Notifications

Game messages (pay, errors, rewards, upkeep…) show as on-screen notifications for a few seconds. Important messages (level-up, rush, community goal) also have their own HUD element.

## Interface commands

| Command | Effect |
|---------|--------|
| `/hud_edit` | Edit the HUD layout |
| `/skills` | Levels of all your jobs |
| `/tuto` | Reopen the tutorial intro, or set the GPS of the current step again |
| `/setLang <fr\|en\|es\|de>` | Change language |
| `/wiki` | Open this wiki |
| `/discord` | Open the Discord |
