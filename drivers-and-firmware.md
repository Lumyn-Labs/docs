---
hide-toc: true
---

# Drivers and firmware

Update your board's firmware, and install a USB driver on Windows if Lumyn Studio can't find the board.

## Install drivers on Windows

On Windows, you may need to install a specific driver to allow Lumyn Studio to communicate with the ConnectorX device over USB.

### Use Zadig

If your device doesn't appear in Device Manager, use the [Zadig](https://zadig.akeo.ie/) utility to install the correct driver:

1. **Download and install Zadig**: [Download the latest version of Zadig](https://zadig.akeo.ie/).
2. **Run Zadig** and select `Options` > `List All Devices`.
3. **Find `TinyUSB Serial Interface 0`** in the dropdown list.
4. **Install the USB CDC driver** for this device.
5. **Reconnect your device** and try again.

(updating-firmware)=
## Update firmware

### Update from Lumyn Studio

Lumyn Studio offers newer firmware when you connect, and installs it over USB on boards running firmware 4.3 or later:

```{image} assets/ota-update-available-prompt.png
:alt: Firmware update available prompt in Lumyn Studio
```

1. Connect the board in Lumyn Studio.
2. When **Firmware update available** appears, click **Flash via USB**. Your browser automatically downloads the `.uf2` firmware file and the button changes to **Select Downloaded UF2**.
3. Click **Select Downloaded UF2** and choose the file your browser just downloaded.
4. Keep the cable plugged in and Lumyn Studio open until the board restarts.

```{image} assets/ota-update-upload-in-progress.png
:alt: Firmware upload in progress in Lumyn Studio
```

If Lumyn Studio shows **Firmware update required** (a major-version gap that only offers **Download UF2**), the update fails, the board is running firmware older than 4.3, or it doesn't boot, flash it manually using the steps below.

### Download firmware

1. Go to the [Lumyn Labs releases page](https://github.com/Lumyn-Labs/Releases/releases) and open the latest **ConnectorX Firmware** release (skip the SDK releases).
2. Download the UF2 file for your board:
   - ConnectorX: `connectorx-v<version>.uf2`
   - ConnectorX Animate: `connectorx-animate-v<version>.uf2`

(entering-bootloader-mode)=
### Enter bootloader mode

Both boards have two buttons, labeled `BOOTSEL` and `RST`. This works whatever firmware the board runs, including firmware that doesn't start.

1. Connect the board to your computer with a USB cable.
2. Press and hold `BOOTSEL`.
3. While you hold `BOOTSEL`, press and release `RST`.
4. Release `BOOTSEL`.

The board appears on your computer as a removable drive named `RPI-RP2`.

### Flash firmware

1. **Copy the UF2 file**: Drag the downloaded UF2 firmware file onto the `RPI-RP2` drive.
2. **Wait for completion**: The device automatically flashes the firmware and restarts. The `RPI-RP2` drive disappears when the update completes.
3. **Done**: The board reboots on the new firmware.
