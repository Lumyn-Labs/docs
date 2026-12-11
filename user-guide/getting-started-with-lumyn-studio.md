---
hide-toc: true
---

# Getting started with Lumyn Studio

To get started with Lumyn Studio, you'll need a browser that supports Web Serial, such as Chrome, Edge, or Firefox, and a Lumyn Labs device. You can explore most features without a device, but applying configurations requires hardware.

## Open Lumyn Studio

Open: [studio.lumynlabs.com](https://studio.lumynlabs.com)

## Interface overview

The Lumyn Studio interface is organized into tabs:

- Devices: Lists saved devices and lets you view, edit, and export a device configuration.
- Modules: Browse official modules and read module API details.
- Animation sequences: Create and manage LED strip animation sequences.
- Image sequences: Create and manage LED matrix image sequences.
- Settings: Lumyn Studio settings, including FRC team number, the theme selector (Automatic / Light / Dark), network cache refresh, links to documentation and support.

The title bar shows the Lumyn Studio brand and version on the left, the five navigation tabs in the center, and the connected device link (when connected) and connection button on the right.

## Connect to a device

```{note}
Connecting requires a browser that supports the Web Serial API. If connecting fails, try a different browser.
```

Connect your device via USB and wait for it to boot. Click the connection icon in the top-right of the navigation bar. In the dialog, click **Connect device**, then select your Lumyn device from the serial port list. When connected, the device dialog opens.

```{note}
**Configuration sync**: Lumyn Studio reads your device's configuration when you connect. If it differs from the one saved in Lumyn Studio, you're asked whether to import the board's or upload Lumyn Studio's. See [Work on one board from several computers](saving-and-exporting-configurations.md#work-on-one-board-from-several-computers). You'll also be notified if a new firmware version is available.
```

```{image} ../assets/lumyn-studio/getting-started/new-device.png
:alt: New Device
```

Click **Set up this device**, choose a setup mode (**Create new device** to name and create a new Lumyn Studio entry, or **Associate existing** to link this hardware to an existing Lumyn Studio device), then click **Create device** or **Associate device**.

```{image} ../assets/lumyn-studio/getting-started/new-config.png
:alt: Setting up a new device
```

To learn more about this panel, see [Device settings and management](device-settings-and-management).

Click outside the panel to explore the Devices tab.

## Device configuration page

The Devices tab shows your device and its configuration overview, including channels, sequences, and modules. You can export the configuration from here.

Left-side navigation:

- Configuration: Overview of the device plus channels, sequences, and modules.
- LED channels: Configure channels, zones, and groups (shown when the device supports LEDs).
- Modules: View and edit modules added to the device (shown when the device supports modules).
- Animation sequences: Preview and edit sequence assets on the device (shown when the device supports LEDs).
- Image sequences: Preview and edit image sequences on the device (shown when the device supports LEDs).
- Code: Snippets for this device's zones, groups, and sequences, in Java and C++ for a robot, and Python, C, and C++ for a computer.
- Information: Device variant, firmware version, serial number, rename, specifications, communication modes, and peripheral support.
- Back to devices: Return to the device list.

```{image} ../assets/lumyn-studio/getting-started/configuration-overview.png
:alt: Configuration Overview
```

Your next step is to create LED channels and zones. See [Zones and zone groups](zones-and-zone-groups).

## Next steps

- Configure channels, zones, and groups: [Zones and zone groups](zones-and-zone-groups)
- Create your first sequence: [Animation sequences](animation-sequences)
- Build an LED matrix animation: [Image sequences](image-sequences-matrix)
- Add modules to extend your device: [Modules](modules)
- Learn more about device tabs and tools: [Device settings and management](device-settings-and-management)
- Save and deploy: [Saving and exporting configurations](saving-and-exporting-configurations)
