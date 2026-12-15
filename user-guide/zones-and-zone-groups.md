---
hide-toc: true
---

# Zones and zone groups

Zones divide a channel into independently controllable sections; groups let you control multiple zones together.

## LED channels

Open your device from the **Devices** list and select **LED channels** in the left sidebar to configure channels, zones, and groups.

```{image} ../assets/lumyn-studio/getting-started/led-channels.png
:alt: LED channels page
```

Create a channel by clicking an empty port and choosing **Configure** (on single-channel ConnectorX, you land directly on Port 1 with a **Configure** button). Set:

- **Channel ID**: Unique identifier used for direct control.
- **Length**: Number of LEDs on the channel (up to 320 per channel).
- **Brightness**: Slider (1–255), or check **Auto** for power-aware brightness.

Click **Configure channel** to save.

```{tip}
For power reasons, a single channel supports up to 320 LEDs. For more LEDs, consider ConnectorX Animate (four channels, up to 1,280 LEDs total).
```

```{image} ../assets/lumyn-studio/getting-started/channel-creation.png
:alt: Channel Creation
```

## Zones

Click **Create zone** and choose the zone type using the option tiles:

- **Strip**: Linear section of LEDs.
- **Matrix**: 2D grid of LEDs.

```{image} ../assets/lumyn-studio/getting-started/zone-type.png
:alt: Zone Type Selection
```

For a strip zone, set **Zone ID** and **Length**, optionally check **Reversed** under **Direction**, set **Brightness** (or check **Auto**), and click **Add zone**.

```{image} ../assets/lumyn-studio/getting-started/strip-zone-dialog.png
:alt: Zone Creation
```

```{image} ../assets/whats-new/add-zone.gif
:alt: Walkthrough of adding a zone to an LED channel
```

For a matrix zone, work through the four tabs and click **Add zone**:

- **General**: **Zone ID** and **Brightness**.
- **Dimensions**: **Columns** and **Rows**.
- **Origin**: Corner where the first LED sits.
- **Wiring**: **Runs along** direction and **Pattern**.

Reorder zones by dragging them (or with `Shift+Up` and `Shift+Down`).

## Groups

Create groups to control multiple zones together. Groups can span zones across any channel on the device, allowing you to synchronize animations across multiple zones with a single command.

1. In **LED channels**, open the **Groups** tab.
2. Click **Create group** to open the **Add animation group** dialog. Enter a **Group ID**, check the zones you want to include (all zones in a group must be the same type: strip or matrix), and click **Create group**.
3. Use groups to apply animations or commands to multiple zones at once.
