---
hide-toc: true
---

# Getting started with Lumyn Studio

To get started with Lumyn Studio, you need a browser that supports Web Serial, such as Chrome, Edge, or Firefox, and a Lumyn Labs device. You can explore most features without a device, but applying configurations requires hardware.

## Open Lumyn Studio

Open: [studio.lumynlabs.com](https://studio.lumynlabs.com)

## Interface overview

The Lumyn Studio interface is organized into tabs:

- Devices: Lists saved devices and lets you view, edit, and export a device configuration.
- Modules: Browse official modules and read module API details.
- Animation sequences: Create and manage LED strip animation sequences.
- Image sequences: Create and manage LED matrix image sequences.
- Settings: Lumyn Studio settings, including the theme selector (**Automatic (device)**, **Light**, **Dark**), team number, network cache refresh, and links to documentation and support.

The title bar shows the Lumyn Studio brand and version on the left, the five navigation tabs in the center, and the connected device link (when connected) and connection button on the right.

## Connect to a device

```{note}
Connecting requires a browser that supports the Web Serial API. If connecting fails, try a different browser.
```

Connect your device over USB and wait for it to boot. Click the connection icon in the top-right of the navigation bar to open the device dialog, click **Connect device**, then select your Lumyn device from the serial port list and click **Connect**. The dialog updates to show your connected board.

```{note}
**Configuration sync**: Lumyn Studio reads your device's configuration when you connect. If it differs from the one saved in Lumyn Studio, you're asked whether to import the board's or upload Lumyn Studio's. See [Work on one board from several computers](saving-and-exporting-configurations.md#work-on-one-board-from-several-computers). Lumyn Studio also notifies you when a new firmware version is available.
```

```{image} ../assets/lumyn-studio/getting-started/new-device.png
:alt: New Device
```

Click **Set up this device**, then choose a setup mode:

- **Create new device**: Enter a **Name**, choose a starting point under **Start from** (**Empty**, a starter template, or **This board's configuration** when the board already has a saved configuration on firmware 4.3+), and click **Create device**. If you select a template, click **Next**, adjust the zone sizes, and click **Create device**.
- **Associate existing**: Choose an **Existing device** from the dropdown and click **Associate device**.

```{image} ../assets/lumyn-studio/getting-started/new-config.png
:alt: Setting up a new device
```

```{image} ../assets/whats-new/start-config.gif
:alt: Walkthrough of creating a new device from a starter configuration and uploading it
```

To learn more about this panel, see [Device settings and management](device-settings-and-management).

Close the dialog (or click outside it) to view your device's **Configuration** page.

## Device configuration page

The Devices tab shows your device and its configuration overview, including channels, sequences, and modules. You can export the configuration from here.

Left-side navigation (LED and module pages appear when the board supports them):

- **Configuration**: Overview of the device plus channels, sequences, and modules.
- **LED channels**: Configure channels, zones, and groups.
- **Modules**: View and edit modules on the device.
- **Animation sequences**: Preview and edit animation sequences on the device.
- **Image sequences**: Preview and edit image sequences on the device.
- **Code**: Copy-ready snippets for this device's zones, groups, and sequences in Java, C++, Python, and C.
- **History**: Every configuration uploaded to or imported from this board, with diffs, `config.json` downloads, and **Replace current configuration**.
- **Information**: Variant, firmware version, serial number, rename, and hardware specs.
- **Back to devices**: Return to the device list.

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
