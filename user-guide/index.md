---
hide-toc: true
---

# User guide

This section walks through the Lumyn Studio UI and core workflows. Learn how to configure your devices, create LED animations, integrate sensors, and manage your configurations.

## Where to start

**New to Lumyn Studio?** Start with [Getting started with Lumyn Studio](getting-started-with-lumyn-studio) for the interface, connecting your first device, and initial setup. From there, use [Zones and zone groups](zones-and-zone-groups) to add LED channels, zones, and groups.

## Guide overview

### Setup and configuration

Configure hardware layout and I/O before you create animations.

#### [Getting started with Lumyn Studio](getting-started-with-lumyn-studio)

**When to use**: First time using Lumyn Studio or you need to understand the interface.

Learn how to access Lumyn Studio, navigate the interface, connect to your device, and create your first configuration. Covers tabs, the device dialog, and initial device setup.

#### [Zones and zone groups](zones-and-zone-groups)

**When to use**: You need to divide channels into sections or control multiple zones together.

Create zones on a channel and groups that control multiple zones at once.

#### [Modules](modules)

**When to use**: Adding sensors or I/O expansion to a compatible Lumyn Labs device.

Browse official modules, add modules to your configuration, and create custom modules. Covers finding, configuring, and integrating modules.

### Create content

Build what appears on your LEDs.

#### [Animation sequences](animation-sequences)

**When to use**: Creating LED strip animations or animation sequences.

Combine built-in animations, such as Blink, Chase, Fire, Confetti, and Plasma, into sequences with timing and parameters.

#### [Image sequences (matrix)](image-sequences-matrix)

**When to use**: Working with LED matrices and need images or motion graphics.

Import images or GIFs, or start from a blank canvas. Create keyframe-animated sequences with vector shapes, text, and images in the Motion Editor.

### Manage and deploy

Run the app day-to-day and get configurations onto hardware.

#### [Device settings and management](device-settings-and-management)

**When to use**: Managing connections, viewing logs, sending test commands, or changing Lumyn Studio settings.

Use the device dialog for events, module data, LED Commander, and logs. Adjust team number, cache refresh, and optional developer settings (debug mode and experiments) from the Settings tab.

#### [Saving and exporting configurations](saving-and-exporting-configurations)

**When to use**: Ready to deploy your configuration or share it with your team.

Export JSON or zip (with assets), use Send to device when supported, or copy files to the microSD card.

## Key concepts

A quick glossary of common terms used throughout the docs and Lumyn Studio:

- **Device**: A Lumyn Labs controller such as ConnectorX or ConnectorX Animate.
- **Configuration**: The saved settings and assets for a device (channels, zones, groups, modules, sequences, images). Exported as `config.json` plus an optional `animations` folder of `.lla` files.
- **Channel**: A physical LED output on the device. ConnectorX has one; ConnectorX Animate has four.
- **Zone**: A logical subsection of a channel you can control independently (Strip Zone or Matrix Zone).
- **Strip zone**: A linear sequence of LEDs.
- **Matrix zone**: A 2D grid of LEDs, used with image sequences and text.
- **Group**: A collection of zones controlled together.
- **Animation**: A built-in effect (for example Blink, Chase, Fire, Confetti, Plasma, Heartbeat). Lumyn Studio includes 37 built-in animations.
- **Animation sequence**: An ordered list of animations with timings and parameters.
- **Image sequence**: A timeline-based animation of vector shapes, text, and images, rendered as frames for a matrix zone.
- **LLA (Lumyn LED Animation)**: A compact animation file format (`.lla`) for matrix zones. Exported from Lumyn Studio when your configuration includes image sequences.
- **DirectLED**: A mode for high-frequency per-pixel LED control from robot code, bypassing built-in animations. Uses compression for efficiency.
- **Vendordep (Vendor Dependency)**: A WPILib mechanism for adding third-party libraries to FRC robot projects. The Lumyn Labs vendordep provides Java and C++ APIs for controlling ConnectorX devices.
- **Module**: An extension providing data or behavior over I2C, SPI, UART, digital, or analog.
- **Polling rate**: How often (in milliseconds) a module reads data from its sensor and reports it to the host.
- **Brightness Auto**: Device-managed brightness based on LED count and power constraints.

```{toctree}
:caption: Setup and configuration
:maxdepth: 1
:hidden:

getting-started-with-lumyn-studio
zones-and-zone-groups
modules
```

```{toctree}
:caption: Create content
:maxdepth: 1
:hidden:

animation-sequences
image-sequences-matrix
```

```{toctree}
:caption: Manage and deploy
:maxdepth: 1
:hidden:

device-settings-and-management
saving-and-exporting-configurations
```
