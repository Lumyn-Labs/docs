---
hide-toc: true
---

# Quick start guide

Get your Lumyn Labs device up and running in minutes. This guide covers everything you need to know for first-time setup, from system requirements to your first LED configuration.

## System requirements

Before you begin, ensure you have the following:

### Lumyn Studio

- **Browser**: A modern Chromium-based browser that supports the Web Serial API.
  - Google Chrome (version 89 or newer)
  - Microsoft Edge (version 89 or newer)
- **Operating system**: Any OS that can run the browsers listed above.
  - Windows 10 or 11
  - macOS
  - Linux

### Hardware

- **USB cable**: A USB-A to USB-C or USB-C to USB-C cable that supports **data transfer**. Some cheaper cables are for charging only and will not work.
- **microSD Card**:
  - **Format**: FAT32
  - **Size**: 8GB or larger recommended.
  - The card must be formatted as FAT32 to be recognized by the device. exFAT and NTFS are not supported.
- **Power supply**: A 12V power source, such as the FRC Power Distribution Hub (PDH) or Power Distribution Panel (PDP).

```{note}
**Power requirements**: The 12V power supply is only required if you want to drive LEDs. To connect to Lumyn Studio and configure your device, you can power it over USB-C alone.
```

## First-time setup

Follow these steps to set up your ConnectorX or ConnectorX Animate for the first time.

### Step 1: Format the microSD card

Before using your device, you must format your microSD card to **FAT32**.

- **Windows**: Use the official [SD Card Formatter](https://www.sdcard.org/downloads/formatter/) tool or the built-in Windows format utility. Ensure you select "FAT32" as the file system.
- **macOS**: Use the "Disk Utility" application. Select the SD card, click "Erase," and choose "MS-DOS (FAT)" as the format.
- **Linux**: Use `gparted` or the command line: `sudo mkfs.vfat -F 32 /dev/sdX` (replace `sdX` with your SD card device).

### Step 2: Add the default config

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

```{note}
This is a minimal starter configuration. Once you configure your device in Lumyn Studio, you will export a complete configuration file to replace it.
```

### Step 3: Connect power and USB

1. Insert the formatted microSD card into your device.
2. Connect your device to your computer using a USB data cable.
3. **For LED control**: Connect your device to a 12V power source. For FRC robots, connect directly to a spare port on the PDH or PDP. See [Hardware, wiring, and power](hardware-wiring-and-power) for the connectors and polarity. **Note**: USB-C power alone is sufficient for connecting to Lumyn Studio and configuring your device.

### Step 4: Update firmware

```{tip}
On Windows, if your device is not recognized during the firmware update, complete Step 5 (driver installation) first, then return to this step.
```

Before configuring your device, ensure you're running the latest firmware. Download the latest firmware from our [GitHub Releases page](https://github.com/Lumyn-Labs/Releases/releases) and follow the [Drivers and firmware](drivers-and-firmware) guide to update.

### Step 5: Install drivers (Windows only)

```{note}
**Driver installation**: You only need to install drivers if your device doesn't appear when you try to connect in Lumyn Studio. If you can see your device in the connection dialog, you can skip this step.
```

On Windows, you may need to install a driver to allow your browser to communicate with the device. See the [Drivers and firmware](drivers-and-firmware) page for detailed instructions.

### Step 6: Access Lumyn Studio

Open your Chromium-based browser and navigate to [studio.lumynlabs.com](https://studio.lumynlabs.com).

The Studio interface is organized into tabs: Devices, Modules, Animation Sequences, Image Sequences, and Settings. For a detailed overview, see [Getting started with Lumyn Studio](user-guide/getting-started-with-lumyn-studio).

### Step 7: Connect to the device

1. Wait for the device to boot. The onboard RGB LED will breathe blue when it's ready.
2. In Lumyn Studio, click the connection icon in the top-right corner of the navigation bar.

```{image} assets/quickstart/connect-button.png
:alt: Click Connect Button in Lumyn Studio
```

3. In the dialog that shows up, click **Connect Device**.

```{image} assets/quickstart/disconnected-connection-dialog.png
:alt: Click Connect in the Connected Device Panel
```

4. A dialog will appear listing available serial ports. Select your Lumyn Labs device from the list and click **Connect**.

If you don't see your device, see the [Troubleshooting and FAQ](troubleshooting-faq) for help.

### Step 8: Create your first configuration

Once connected, Lumyn Studio can prompt you to set up the device. Click **Set Up This Device**, then choose **Create new device** (name and create a new entry) or **Associate existing** (link to an existing Studio device). After that, you can configure channels, zones, and modules.

```{tip}
For a deeper look at the Studio interface, tabs, and features, see [Getting started with Lumyn Studio](user-guide/getting-started-with-lumyn-studio).
```

### Step 9: Configure LEDs

In the device's LED Channels page, click an empty port and choose Configure. Set an ID, the number of LEDs, and brightness. Then add a zone (Strip for linear LEDs, Matrix for a 2D grid). See: [Getting started with Lumyn Studio](user-guide/getting-started-with-lumyn-studio)

### Step 10: Add content

- **For strips**: Open the Animation Sequences tab, click Create sequence, and add animation steps with colors and timing. See: [Animation sequences](user-guide/animation-sequences)
- **For matrices**: Open Image Sequences and import a GIF or create from scratch in the Motion Editor. See: [Image sequences](user-guide/image-sequences-matrix)

### Step 11: Export and deploy

- Click Export Configuration on your device's overview page and download the JSON file.
- Copy `config.json` to the root of your microSD card.
- For configurations with images, export as a zip and copy all contents to the microSD card root.
- Insert the microSD card into your device and power it on. See: [Saving and exporting configurations](user-guide/saving-and-exporting-configurations)

## Next steps

Now that your device is set up, explore these resources:

- **[User guide](user-guide/index)**: Learn how to use Lumyn Studio to configure your device
- **[Programming guide](programming-guide/index)**: Control your device from robot code

## Troubleshooting

Having trouble? Check out:

- **[Troubleshooting and FAQ](troubleshooting-faq)**: Common issues and solutions
- **[Drivers and firmware](drivers-and-firmware)**: Windows driver installation and firmware updates
