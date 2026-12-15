---
hide-toc: true
---

# Getting started with Python SDK

Control Lumyn Labs devices from Python on desktop computers, Raspberry Pi, and other host controllers.

```{warning}
**Beta software**: The Python SDK is currently in beta and may be unstable. APIs and functionality are subject to change. Report any issues to [support@lumynlabs.com](mailto:support@lumynlabs.com).
```

## Prerequisites

- **Python 3.10 to 3.13**, on Linux (x64 or ARM64, including Raspberry Pi OS 64-bit), Windows (x64), or macOS (Apple silicon)
- **uv** package manager
- **USB or UART connection** to your device

## Installation

### Install with uv

[uv](https://docs.astral.sh/uv/) is a fast Python package installer and virtual environment manager. Use it to install the SDK.

#### Step 1: Install uv

::::{tab-set}
:::{tab-item} Linux / macOS
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
```
To make this permanent, add the `export` line to your shell profile (`~/.bashrc` or `~/.zshrc`).
:::
:::{tab-item} Windows (PowerShell)
```powershell
irm https://astral.sh/uv/install.ps1 | iex
```
Restart PowerShell if `uv` is not found yet.
:::
::::

#### Step 2: Install Python 3.11

```bash
uv python install 3.11
```

#### Step 3: Create and activate a virtual environment

::::{tab-set}
:::{tab-item} Linux / macOS
```bash
uv venv --python 3.11 ~/venvs/lumyn311
source ~/venvs/lumyn311/bin/activate
```
:::
:::{tab-item} Windows (PowerShell)
```powershell
uv venv --python 3.11 "$env:USERPROFILE\venvs\lumyn311"
& "$env:USERPROFILE\venvs\lumyn311\Scripts\Activate.ps1"
```
:::
::::

#### Step 4: Install pip (if needed)

```bash
python -m ensurepip --upgrade
python -m pip install -U pip
```

#### Step 5: Install the SDK

1. Open the [Lumyn Python SDK 4.4.0 release](https://github.com/Lumyn-Labs/Releases/releases/tag/python/4.4.0).
2. Download the wheel for your Python version and computer. Its name says which: `cp311` is Python 3.11, and `manylinux` with `x86_64` or `aarch64` is Linux, `win_amd64` is Windows, and `macosx` with `arm64` is macOS.
3. Install it:

::::{tab-set}
:::{tab-item} Linux / macOS
```bash
python -m pip install ~/Downloads/lumyn_sdk-4.4.0-cp311-*.whl
```
:::
:::{tab-item} Windows (PowerShell)
```powershell
uv pip install (Get-Item "$env:USERPROFILE\Downloads\lumyn_sdk-4.4.0-cp311-*.whl")
```
:::
::::

## Complete example

```python
from lumyn_sdk import ConnectorX, Animation, EventType, MatrixTextScrollDirection
from lumyn_sdk.interfaces.i_event_callback import IEventCallback
from lumyn_sdk.domain.event.event import Event
import time

class EventHandler(IEventCallback):
    def handle_event(self, event: Event) -> None:
        print(f"Event: {event.type}")

cx = ConnectorX()
cx.add_event_callback(EventHandler())
cx.set_auto_poll_events(True)

if not cx.connect("COM3"):
    raise RuntimeError("Could not connect to ConnectorX on COM3")

print("Connected!")

# Change the color of the currently running animation
cx.leds.set_color("left-climber", (255, 0, 0))
time.sleep(2)

cx.leds.set_animation(Animation.RainbowRoll) \
    .for_zone("left-climber") \
    .with_color((255, 255, 255)) \
    .with_delay(40) \
    .reverse(False) \
    .run_once(False)

cx.leds.set_text("Python SDK") \
    .for_zone("front-matrix") \
    .with_color((0, 255, 255)) \
    .with_direction(MatrixTextScrollDirection.LEFT) \
    .with_delay(80) \
    .run_once(False)

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    cx.close()
    print("Exiting...")
```

## Choose your device class

The Python SDK provides two device classes that correspond to the physical hardware you own:

### ConnectorX

Use the `ConnectorX` class if you have a **ConnectorX** device.

```python
from lumyn_sdk import ConnectorX

cx = ConnectorX()
cx.connect("COM3")
```

### ConnectorX Animate

Use the `ConnectorXAnimate` class if you have a **ConnectorX Animate** device.

```python
from lumyn_sdk import ConnectorXAnimate

cx_animate = ConnectorXAnimate()
cx_animate.connect("COM3")
```

```{important}
You must use the correct class for your physical device. Using the wrong class may result in unexpected behavior.
```

## Quick start

### Import and connect

```python
from lumyn_sdk import ConnectorX

cx = ConnectorX()

cx.connect("COM3")  # Windows
# cx.connect("/dev/ttyACM0")  # Linux
# cx.connect("/dev/cu.usbmodem1101")  # macOS; the number varies

if cx.is_connected():
    print("Connected!")
```

### Find the port

The board is a USB serial device. Its port name depends on the operating system:

| Operating system | Port name |
|---|---|
| Windows | `COM` and a number, such as `COM3` |
| Linux | `/dev/ttyACM` and a number, such as `/dev/ttyACM0` |
| macOS | `/dev/cu.usbmodem` and a number, such as `/dev/cu.usbmodem1101` |

To see the ports on your computer, list them before and after you plug in the board:

```python
from lumyn_sdk import list_available_ports

print(list_available_ports())
```

On macOS, the `/dev` folder has two entries for each USB serial device, `/dev/cu.usbmodem...` and `/dev/tty.usbmodem...`. Use the `/dev/cu.` name.

### `connect()` and `connect_usb()`

`connect(port)` opens the board on a serial port. `connect_usb(port)` does the same thing; it calls `connect(port)` and exists so USB code reads clearly. Both return `True` when the connection opens.

`ConnectorX` also has `connect_uart(port, baud=115200)` for a UART connection at a set speed. `ConnectorXAnimate` has no UART connection.

### Set LED colors

```python
# Change the color of the currently running animation on a zone (strip zones only)
cx.leds.set_color("left-climber", (255, 0, 0))  # Red

# Change the color on a group of zones
cx.leds.set_group_color("climbers", (0, 255, 0))  # Green

# To display a solid color from scratch, use the Fill animation
cx.leds.set_animation(Animation.Fill).for_zone("left-climber").with_color((255, 0, 0)).execute()
```

### Play animations

```python
from lumyn_sdk import Animation

# A blue chase, 40 ms between frames, looping
cx.leds.set_animation(Animation.Chase).for_zone("left-climber").with_color((0, 0, 255)).with_delay(40).execute()

# A green breathe, reversed, played once
cx.leds.set_animation(Animation.Breathe) \
    .for_zone("left-climber") \
    .with_color((0, 255, 0)) \
    .with_delay(30) \
    .reverse(True) \
    .run_once(True)

cx.leds.set_animation(Animation.RainbowRoll) \
    .for_zone("left-climber") \
    .with_color((255, 255, 255)) \
    .with_delay(50) \
    .reverse(False) \
    .run_once(False)

# Play a pre-configured animation sequence
cx.leds.set_animation_sequence("left-climber", "celebrate")
```

### Display text on matrix

```python
from lumyn_sdk import MatrixTextScrollDirection

# Scrolling text using builder pattern
cx.leds.set_text("Hello World") \
    .for_zone("front-matrix") \
    .with_color((255, 255, 0)) \
    .with_direction(MatrixTextScrollDirection.LEFT) \
    .with_delay(100) \
    .run_once(False)

# Static centered text
cx.leds.set_text("GO!") \
    .for_zone("front-matrix") \
    .with_color((0, 255, 0)) \
    .no_scroll(True) \
    .run_once(False)
```

### Handle events

```python
from lumyn_sdk import EventType
from lumyn_sdk.interfaces.i_event_callback import IEventCallback
from lumyn_sdk.domain.event.event import Event

class MyEventHandler(IEventCallback):
    def handle_event(self, event: Event) -> None:
        print(f"Event: {event.type}")
        if event.type == EventType.Connected:
            print("Device connected!")
        elif event.type == EventType.Disconnected:
            print("Device disconnected!")

cx.add_event_callback(MyEventHandler())

# Enable background event polling
cx.set_auto_poll_events(True)
```

### DirectLED (high-frequency updates)

```python
# Create DirectLED controller for a zone
direct = cx.leds.create_direct_led("left-climber", 60)

# Create RGB buffer (3 bytes per LED: R, G, B)
buffer = bytearray(60 * 3)

# Set all LEDs to blue
for i in range(60):
    buffer[i * 3 + 0] = 0    # Red
    buffer[i * 3 + 1] = 0    # Green
    buffer[i * 3 + 2] = 255  # Blue

direct.update(bytes(buffer))

# Reset (force full refresh)
direct.reset()
```

### Load configuration

```python
# Apply a configuration from a file. This returns at once; wait() waits until the board runs it.
result = cx.load_configuration_from_file("device_config.json")
if not result.wait():
    print(f"Configuration not applied: {result.reason_text}")

# Or apply one from a JSON string
with open("device_config.json") as f:
    result = cx.apply_configuration_json(f.read())
result.wait()
```

## Next steps

- [Connecting to devices](connecting-to-devices) - USB, UART, events, status
- [LED strip animations](led-animations) - Colors, animations, sequences
- [LED matrices](led-matrices) - Text, fonts, image sequences
- [DirectLED](directled) - High-frequency per-pixel control
- [Modules and sensors](modules-and-sensors) - Module callbacks, typed helpers
- [Device configuration](device-configuration) - ConfigBuilder, loading configs
- [Troubleshooting and FAQ](../troubleshooting-faq) - Common issues and solutions
