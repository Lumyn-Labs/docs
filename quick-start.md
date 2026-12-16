---
hide-toc: true
---

# Quick start guide

Set up your board and Lumyn Studio, and light your first LEDs.

## System requirements

Before you begin, ensure you have the following:

### Lumyn Studio

- **Browser**: A browser that supports the Web Serial API.
  - Google Chrome (version 89 or newer)
  - Microsoft Edge (version 89 or newer)
  - Mozilla Firefox (version 151 or newer)
- **Operating system**: Any OS that can run the browsers listed above.
  - Windows 10 or 11
  - macOS
  - Linux

### Hardware

- **USB cable**: A USB-A to USB-C or USB-C to USB-C cable that supports **data transfer**. Some cheaper cables are for charging only and don't work.
- **microSD card**: 8 GB or larger, formatted as **FAT32** (exFAT and NTFS are not supported).
- **Power supply**: A 12 V power source, such as the FRC Power Distribution Hub (PDH) or Power Distribution Panel (PDP). You need 12 V only to light LEDs. USB-C alone powers the board to connect to Lumyn Studio and configure it.

## First-time setup

Follow these steps to set up your ConnectorX or ConnectorX Animate for the first time.

### Step 1: Format the microSD card

Before using your device, you must format your microSD card to **FAT32**.

- **Windows**: Use the official [SD Card Formatter](https://www.sdcard.org/downloads/formatter/) tool or the built-in Windows format utility. Ensure you select "FAT32" as the file system.
- **macOS**: Use the "Disk Utility" application. Select the SD card, click "Erase," and choose "MS-DOS (FAT)" as the format.
- **Linux**: Use `gparted` or the command line: `sudo mkfs.vfat -F 32 /dev/sdX` (replace `sdX` with your SD card device).

### Step 2: Add the default configuration

Create a file named `config.json` in the **root** of the microSD card with the following contents:

```json
{
  "team": null,
  "network": { "mode": "USB" },
  "channels": {},
  "sequences": [],
  "animations": [],
  "sensors": [],
  "groups": []
}
```

This is a minimal starter configuration. Lumyn Studio replaces it when you send your configuration.

### Step 3: Connect power and USB

1. Insert the formatted microSD card into your device.
2. Connect your device to your computer using a USB data cable.
3. **For LED control**: Connect your device to a 12 V power source. For FRC robots, connect directly to a spare port on the PDH or PDP. See [Hardware, wiring, and power](hardware-wiring-and-power) for the connectors and polarity.

### Step 4: Install drivers (Windows only)

If your board doesn't appear when you connect in Lumyn Studio, install a driver. See the [Drivers and firmware](drivers-and-firmware) page for detailed instructions.

### Step 5: Access Lumyn Studio

Open your browser and navigate to [studio.lumynlabs.com](https://studio.lumynlabs.com).

The Lumyn Studio interface is organized into tabs: Devices, Modules, Animation sequences, Image sequences, and Settings. For a detailed overview, see [Getting started with Lumyn Studio](user-guide/getting-started-with-lumyn-studio).

### Step 6: Connect to the device

1. Wait for the device to boot. The onboard RGB LED breathes blue when it's ready.
2. In Lumyn Studio, click the connection icon in the top-right corner of the navigation bar.

```{image} assets/quickstart/connect-button.png
:alt: Click Connect Button in Lumyn Studio
```

3. In the dialog that shows up, click **Connect device**.

```{image} assets/quickstart/disconnected-connection-dialog.png
:alt: Click Connect in the device dialog
```

4. A dialog appears listing available serial ports. Select your Lumyn Labs device from the list and click **Connect**.

If you don't see your device, see the [Troubleshooting and FAQ](troubleshooting-faq) for help.

### Step 7: Update firmware

Lumyn Studio offers newer firmware when you connect, and installs it over USB on boards running firmware 4.3 or later: click **Flash via USB** (your browser downloads the `.uf2` file automatically), then click **Select Downloaded UF2** and choose that file. To update an older board, see [Drivers and firmware](drivers-and-firmware).

### Step 8: Create your first configuration

Once connected, Lumyn Studio prompts you to set up the device. Click **Set up this device**, then choose **Create new device** or **Associate existing**:

- **Create new device**: Enter a **Name**, optionally pick a starting point under **Start from** (an empty configuration, a starter template, or **This board's configuration** if the board already has one), then click **Create device** (if you choose a template, click **Next**, adjust the zone sizes, and click **Create device**).
- **Associate existing**: Pick an existing Lumyn Studio device from the list and click **Associate device**.

Close the device dialog to view your device's **Configuration** page.

### Step 9: Configure LEDs

Open **LED channels** in the left sidebar. On ConnectorX Animate, click an empty port and choose **Configure** (on ConnectorX, you land directly on Port 1 with a **Configure** button). Set a **Channel ID**, **Length** (number of LEDs), and **Brightness**, then click **Configure channel**. Next, click **Create zone**, choose **Strip** (linear LEDs) or **Matrix** (2D grid), fill in the zone details, and click **Add zone**. See [Getting started with Lumyn Studio](user-guide/getting-started-with-lumyn-studio).

### Step 10: Add content

- **For strips**: Open the top-level **Animation sequences** tab, click **Create sequence**, and add animation steps with colors and timing. Then open your device's **Animation sequences** page in the left sidebar and click **Add animation sequence** to attach it to the device. See [Animation sequences](user-guide/animation-sequences).
- **For matrices**: Open the top-level **Image sequences** tab, click **Create sequence**, and start from **A GIF**, **An image**, **Your team's avatar**, or **A blank canvas**. Then open your device's **Image sequences** page in the left sidebar and click **Add image sequence** to attach it to the device. See [Image sequences](user-guide/image-sequences-matrix).

### Step 11: Upload your configuration

- With your board connected over USB, open the device's **Configuration** page and click **Upload configuration** in the status banner (or click **Export configuration**, check **Include image assets in export** if you have image sequences, and click **Send to device**). Lumyn Studio sends `config.json` and any `.lla` image sequence files directly to the board, which applies them right away on firmware 4.4 and later.
- To deploy manually using a microSD card instead, click **Export configuration** (check **Include image assets in export** if you have image sequences), copy `config.json` and the `animations` folder to the microSD root, and insert the card. See [Saving and exporting configurations](user-guide/saving-and-exporting-configurations).

## Next steps

Now that your device is set up, explore these resources:

- **[User guide](user-guide/index)**: Learn how to use Lumyn Studio to configure your device
- **[Programming guide](programming-guide/index)**: Control your device from robot code

## Troubleshooting

Having trouble? Check out:

- **[Troubleshooting and FAQ](troubleshooting-faq)**: Common issues and solutions
- **[Drivers and firmware](drivers-and-firmware)**: Windows driver installation and firmware updates
