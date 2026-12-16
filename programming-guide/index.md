---
hide-toc: true
---

# Programming guide

Control Lumyn Labs devices with code. This guide covers all features across Java, C++, Python, and C SDKs.

## Installation

Before writing code, connect your device in Lumyn Studio and build a configuration. See the [Quick start guide](../quick-start) and [Lumyn Studio guide](../user-guide/index).

### WPILib vendordep (Java/C++)

For FRC robots using WPILib, see [Getting started with the WPILib vendordep](getting-started-wpilib).

### Python SDK

See [Getting started (Python)](getting-started-python) and install with uv.

### C/C++ SDK

Download from the [Lumyn Labs releases page](https://github.com/Lumyn-Labs/Releases/releases). See [Getting started with C/C++ SDK](getting-started-c-cpp-sdk).

## SDK overview

Lumyn Labs provides several SDKs for different platforms and use cases:

| SDK | Language | Platform | Use case |
|-----|----------|----------|----------|
| **WPILib vendordep** | Java | Systemcore | FRC robots using Java |
| **WPILib vendordep** | C++ | Systemcore | FRC robots using C++ |
| **Python SDK** | Python | Desktop, Raspberry Pi | Host controllers, testing |
| **C/C++ SDK** | C, C++ | Embedded, Desktop, Raspberry Pi | Standalone host apps, low-level integration |

:::{important}
**Java and C++ API style difference:** In Java, call LED commands on the `.leds` sub-object (for example, `cXAnimate.leds.SetAnimation(...)`). In C++, call LED commands directly on the device object (for example, `m_animate.SetAnimation(...)`). Module commands follow the same pattern: Java uses `cX.modules.RegisterModule(...)`, C++ uses `m_cx.RegisterModule(...)`.
:::

:::{note}
This guide uses terminology from the [WPILib / FRC ecosystem](https://frcdocs.wpi.edu). Key terms: **Systemcore** (the FRC robot controller the 2027 vendordep runs on), **roboRIO** (the FRC robot controller before Systemcore), **vendordep** (a WPILib third-party library package), and **SimGUI** (WPILib's desktop simulation environment).
:::

## How Lumyn Studio and code connect

The zone IDs, group IDs, module IDs, and sequence IDs you create in Lumyn Studio are the exact strings you use in your robot code. For example, if you create a strip zone called `left-climber` in Lumyn Studio, reference it as `"left-climber"` in `SetAnimation(...).ForZone("left-climber").Execute()`. Keep IDs short, lowercase-with-hyphens, and consistent between Lumyn Studio and code.

## Task guide

Find what you want to do:

::::{grid} 1 2 2 2
:gutter: 3

:::{grid-item-card} Connecting to devices
:link: connecting-to-devices
:link-type: doc

USB and UART connections, event handling, device status, and system commands.
:::

:::{grid-item-card} LED strip animations
:link: led-animations
:link-type: doc

Set colors, play built-in animations, and use animation sequences.
:::

:::{grid-item-card} LED matrices
:link: led-matrices
:link-type: doc

Display text, fonts, and image sequences on matrix zones.
:::

:::{grid-item-card} DirectLED
:link: directled
:link-type: doc

High-frequency per-pixel control with WPILib LEDPattern integration.
:::

:::{grid-item-card} Modules and sensors
:link: modules-and-sensors
:link-type: doc

Read sensor data with typed helpers and raw callbacks. ConnectorX Animate supports I2C modules only.
:::

:::{grid-item-card} Device configuration
:link: device-configuration
:link-type: doc

Load, build, and apply configurations programmatically.
:::

:::{grid-item-card} Simulation
:link: simulation
:link-type: doc

Test in the WPILib desktop simulator. Java/C++ vendordep only.
:::

::::

```{toctree}
:maxdepth: 1
:hidden:

getting-started-wpilib
getting-started-python
getting-started-c-cpp-sdk
connecting-to-devices
led-animations
led-matrices
directled
modules-and-sensors
device-configuration
simulation
```
