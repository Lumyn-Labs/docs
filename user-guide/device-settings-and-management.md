---
hide-toc: true
---

# Device settings and management

Use the device dialog and Lumyn Studio's Settings to manage your devices.

## Device dialog

Open the dialog using the connection icon in the top-right of the navigation bar.

```{image} ../assets/lumyn-studio/connected-device-panel/connected-device-panel.png
:alt: Device dialog
```

Tabs shown depend on your board:

- **Connection**: Device summary, status (for example Connected, Booting, Error, Fatal, Unknown), and device setup when needed. Footer: **Refresh**, **Reboot**.
- **LED Commander**: Send test LED commands. Command types include Color, Animation, Animation Sequence, Lumyn Animation (`.lla` files, firmware 4.3+), and Matrix Text Scroll (plus **Turn off all zones**). Targets are filtered using the connected board's configuration, with a live preview. After choosing a command, click **Send command** in the footer.
- **Modules**: Live module graphs, latest values, JSON messages, and a side-by-side **Send** drawer (typed fields or raw JSON). Footer: **Refresh**, **Clear readings**. Shown for module-capable devices.
- **Events**: Device event log.
- **Logs**: Human-readable serial output from the device. Requires **Debug mode** to be enabled in Lumyn Studio settings and device firmware (see Advanced section below).

```{warning}
Configurations are stored in browser storage. Export regularly to avoid data loss.
```

## Lumyn Studio settings

Open the **Settings** tab in the main navigation bar.

```{image} ../assets/lumyn-studio/settings-page/settings-screen.png
:alt: Settings Page
```

- **General**: **Theme** (**Automatic (device)**, **Light**, or **Dark**) and **Team number** (1–99999).
- **Advanced**: Leave **Debug mode** off unless you are developing custom firmware or troubleshooting with Lumyn support.
- **Network**: Under **Refresh cached content**, click **Refresh** to clear and re-download catalog assets.
- **Resources**: Links to these docs and support.

## Firmware and drivers

- See [Drivers and firmware](../drivers-and-firmware) for Windows USB driver setup and flashing official firmware.

## Related

- [Saving and exporting configurations](saving-and-exporting-configurations)
- [Troubleshooting and FAQ](../troubleshooting-faq)
