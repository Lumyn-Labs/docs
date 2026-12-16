---
hide-toc: true
---

# Troubleshooting and FAQ

## Troubleshooting guide

### Unable to connect using Lumyn Studio

#### 1. Verify the device has fully booted

- The status LED breathes blue when the board is ready. See [Status LED](hardware-wiring-and-power.md#status-led) for what the other colors mean.
- If it doesn't, power-cycle the device. If running custom firmware, try flashing official firmware (see [Flash official firmware](#flash-official-firmware) below).

#### 2. Check your USB cable

- Ensure the cable supports data, not only charging.
- In your OS device list, the device should appear under serial/COM interfaces.

If the device is not listed, try a different USB cable.

#### 3. Install correct USB drivers (Windows)

- Download and run [Zadig](https://zadig.akeo.ie/)
- Options > List All Devices
- Select TinyUSB Serial Interface 0
- Install USB CDC driver, then reconnect the device.

#### 4. Connect from an SDK (Python, WPILib, C/C++)

- **Check port name**: Use Device Manager on Windows, `ls /dev/ttyACM*` on Linux, or `ls /dev/cu.usbmodem*` on macOS. From Python, `lumyn_sdk.list_available_ports()` lists every serial port.
- **Check permissions**: On Linux, add your user to the `dialout` group: `sudo usermod -a -G dialout $USER`
- **Try a different port**: Some USB hubs may cause issues

---

### LED strip or matrix not responding

#### 1. Verify the microSD card

- Format as FAT32 only. exFAT/NTFS are not supported.
- If the status LED gives three quick magenta flashes once a second, the board can't find the card. See [Status LED](hardware-wiring-and-power.md#status-led).

#### 2. Verify the configuration file

- Ensure the configuration JSON is valid and uploaded to the board (or placed on the microSD root as `config.json`).
- For image sequences, upload directly from Lumyn Studio over USB, or export with assets and copy `config.json` and the `animations` folder to the microSD root.
- To check each field, see the [Configuration file reference](config-reference).

#### 3. Confirm the device is receiving 12 V power

- +12V IN to positive, GND to ground.
- Do not power the LED strip/matrix separately; the device regulates 5 V for LEDs.
- FRC: Power from PDP/PDH, not VRM.

#### 4. Ensure proper LED connection

- +5V to +5V, GND to GND, data to DATA.

#### 5. Test with a different LED strip or matrix

- ConnectorX/Animate support WS2812B-only. Try a known-good strip/matrix.

### Module data not updating

- **Check configuration**: Ensure the module is configured in the device
- **Check connection**: Modules require a stable connection
- **Check module ID**: Verify the module ID matches your configuration
- **Start the module**: Make sure you called `Start()` (Java/C++) or `start()` (Python) on the typed module, or registered a callback with `RegisterModule` / `register_module`.
- **Check polling rate**: Confirm the module's `pollingRateMs` in `config.json` is not `0` (unless it is push-only).

---

### Flash official firmware

If you need to flash or update firmware, see [Enter bootloader mode](drivers-and-firmware.md#enter-bootloader-mode) and the flashing steps after it.

---

## Frequently asked questions

### Why can't Lumyn Studio find my device?

- Use a browser that supports Web Serial, such as Chrome, Edge, or Firefox.
- Try a different USB cable that supports data.
- Install drivers on Windows (see [Troubleshooting guide](#troubleshooting-guide) above).

### Python: ModuleNotFoundError for lumyn_sdk?

Install the SDK with uv. See [Getting started (Python)](programming-guide/getting-started-python).

### My LEDs don't light up. What should I check?

- Ensure microSD is FAT32 and config.json is in the root.
- Verify +12V IN and GND wiring; device regulates 5 V for LEDs.
- Confirm DATA to the correct pin, and try a known-good WS2812B strip/matrix.

### How do I deploy a configuration?

- **Direct over USB (recommended)**: Connect your board in Lumyn Studio and click **Upload configuration** in the status banner on the device's **Configuration** page (shown whenever the board differs from Lumyn Studio), or open **Export configuration** (check **Include image assets in export** if you have image sequences) and click **Send to device**.
- **Manually using a microSD card**: Click **Export configuration** in the toolbar, check **Include image assets in export** if you have image sequences, click **Download JSON** or **Download ZIP**, and copy `config.json` (and `animations/`) to the microSD root.

If you need a default empty configuration to start with, see [Minimal configuration](config-reference.md#minimal-configuration) in the configuration file reference.

### What LED types are supported?

- ConnectorX and ConnectorX Animate support WS2812B LEDs.

### Where do I get firmware or drivers?

- See [Drivers and firmware](drivers-and-firmware) for firmware flashing steps and driver links.

---

## Support and contact information

Need help? Email [support@lumynlabs.com](mailto:support@lumynlabs.com).

For urgent hardware issues, include:

- Device model and firmware version
- OS and browser versions
- Steps to reproduce and screenshots/logs

Lumyn Labs support aims to respond within 2–3 business days.
