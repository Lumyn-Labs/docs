---
hide-toc: true
---

# Changelog

This page documents all notable changes to Lumyn Labs products.

---

## December 19, 2026

### Lumyn Labs WPILib vendordep 2027.1.0-beta-1

- [Upgrade to WPILib 2027 Beta 1](programming-guide/getting-started-wpilib.md#upgrade-from-alpha-8) on Systemcore. If you’re staying on Alpha 8, keep LumynLabs 2027.0.0-alpha-3.
- Systemcore has no UART port. We removed `UARTPort` and the Java and C++ `Connect` methods that took it. Use `USBPort` instead.
- In SimGUI’s light theme, white and dim LEDs now stand out against a dark panel.

### Lumyn Studio 4.8.1

- The **Code** page now uses WPILib Beta 1’s callback names in Java and C++ examples. For example, the Java code shows where to change patterns in `teleopStart()` and turn the LEDs off in `disabledStart()`.

---

## December 16, 2026

### Lumyn Studio 4.8

#### Added

- **Several computers on one board**: When a board connects, Lumyn Studio asks to import its configuration if another computer changed it, to upload if only this computer did, and which to keep if both did. A new device can start from the board's configuration. See [Work on one board from several computers](user-guide/saving-and-exporting-configurations.md#work-on-one-board-from-several-computers).
- **History**: Each device's **History** page keeps every configuration you upload or import, with what changed, and can put one back. See [History](user-guide/saving-and-exporting-configurations.md#history).
- **Module readings**: The connection dialog's **Modules** tab shows a module's readings, latest values, and JSON messages together, with **Send** beside them. See [See a module's readings](user-guide/modules.md#see-a-modules-readings).

#### Fixed

- **Image sequences on two matrix sizes**: An image sequence that plays on matrices of two sizes comes back from the board as one for each size, so an upload keeps each size's frames.
- **Missing image sequences**: Lumyn Studio says when the board is missing an image sequence its configuration names, and the next upload sends it.
- **Code page**: Its code builds with the 2027 SDKs without deprecation warnings.
- **LED Commander**: It offers only the connected board's zones, not those of a board connected before it.
- **Duplicate IDs**: A zone or module ID the device already has is refused.
- **Required firmware**: The link to the firmware a board needs opens the firmware releases.
- **Sync and upload integrity**: Per-laptop `team` settings no longer trigger false sync mismatches; unreadable local image sequences hold back uploads instead of marking the board in sync; uploads abort if `.lla` encoding fails or two image sequences collide on path or animation ID; board configs omitting `network` default to USB.

### ConnectorX and ConnectorX Animate 4.5.1

A maintenance release for ConnectorX and ConnectorX Animate. Features, the communication protocol and compatibility are unchanged.

### Vendordep 2027.0.0-alpha-3

#### Changed

- **Java builders send on `Execute()`**: Call `.Execute()` at the end of every Java builder chain; `.RunOnce(...)` sets one-shot mode only. See [Animation builder](programming-guide/led-animations.md#animation-builder).
- **Java method names**: Lumyn's Java methods are PascalCase, such as `ForTeam`, `IsDone`, `OnUpdate`, and `CreateDirectLED`. Deprecated spellings point to their replacements.
- **Java configuration**: Use [`new ConfigBuilder()`](programming-guide/device-configuration.md#build-with-configbuilder) in place of `LumynDeviceConfig.Builder()`.
- **C++ names**: Modules use `OnUpdate`, `Start`, `Stop`, and `Get`, builders use `Execute()`, and `RegisterModule` takes a callback of the payload alone. Previous spellings remain deprecated.
- **Simulator**: Each board robot code connects to is simulated on its own, with its own LEDs, module readings, and saved configuration, in the WPILib simulation window. See [Simulation](programming-guide/simulation.md).

#### Added

- **Readings as booleans**: `IsHigh()` on a `DigitalInputModule` payload, `IsValid()` on a `VL53L1XModule` payload, and `IsEnabled()`, `IsConnectedUSB()`, and `IsCanOK()` on a heartbeat.

#### Deprecated

- **UART**: `UARTPort` and `Connect(UARTPort, ...)`. Systemcore has no UART.

#### Removed

- **2026 direct LED calls**: Removed the direct LED calls that take a zone or group ID (`SetAnimation`, `SetGroupAnimation`, `SetText`, `SetGroupText`, `SetImageSequence`, and `SetGroupImageSequence`). Use the LED builders.
- **Unused helpers and config fields**: Removed `EnumHelpers`, `AlertUtils`, `ConfigBuilder.withMd5`, and `LumynDeviceConfig.md5`.

#### Fixed

- **Simulator startup**: The first connection starts with an empty board. A damaged saved configuration still reports an error.
- **Simulator controls**: RGB fields have room for three digits. Entering a module reading sends the finished number instead of each digit.
- **Image sequences in simulation**: The simulator plays `.lla` image sequences in zones and groups, in the file's own colors.
- **Late heartbeats**: A board stays connected through a heartbeat that arrives a little late.
- **Reading back a configuration**: `RequestConfig` reads back a configuration larger than 4 KB over USB, and answers within its timeout from boards before firmware 4.3.
- **Two boards of one type**: Each gets its own alerts.
- **Module data**: Data that arrives while a module registers is kept.

### C and C++ SDK 4.4.2

#### Fixed

- **C++ configuration builder**: Applications using the standalone SDK can now link `ConfigBuilder` and its nested builders from the installed C++ library.

### C and C++ SDK 4.4.1

#### Fixed

- **Late heartbeats**: A board stays connected through a heartbeat that arrives a little late.
- **Reading back a configuration**: `RequestConfig` / `StartRequestConfig` reads back configurations larger than 4 KB over the USB files stream, and answers within its timeout from boards before firmware 4.3.

### Python SDK 4.4

#### Added

- **`set_lumyn_animation`**: Plays a Lumyn animation (`.lla` file), such as an image sequence from Lumyn Studio, on a zone or group: `leds.set_lumyn_animation("robot-eyes_32x8").for_zone("front-matrix").execute()`. It needs firmware 4.3 or later. See [Image sequences](programming-guide/led-matrices.md#image-sequences).
- **`send_module_json`**: Sends JSON to a module on the board, such as a custom module.
- **`start_request_config`**: Reads the board's configuration in the background and returns a `ConfigResult`.

#### Changed

- **Where to get it**: The SDK installs from the wheels on [Lumyn-Labs/Releases](https://github.com/Lumyn-Labs/Releases/releases/tag/python/4.4.0). See [Install the SDK](programming-guide/getting-started-python.md#step-5-install-the-sdk).
- **Configuration results**: `apply_configuration_json` and `load_configuration_from_file` return a `ConfigResult`. Check `succeeded`, or call `wait()`. Code that tested the old `True` or `False` raises `TypeError`.
- **Callbacks**: Event and module callbacks run on the device's own thread, and a callback can disconnect the device.

#### Deprecated

- **`set_image_sequence`**, with bitmap sequences. Use `set_lumyn_animation`. On firmware 4.5 and later, `set_image_sequence` plays the Lumyn animation with the same ID when the board has one.
- **Direct LED calls**: `set_animation`, `set_group_animation`, and `set_text` with a zone or group ID. Use the builders.

#### Removed

- `lumyn_sdk.util`'s `ISerialIO`, `PySerialIO`, `TransmissionPortListener`, and `DeltaCompressor`, and `lumyn_sdk.serial_adapter`.

#### Fixed

- **macOS**: The SDK receives data from the board on macOS.
- **COM10 and up**: Windows ports COM10 and up open, written in any case.
- **An unplugged board**: The SDK stops reading a port whose board is gone, instead of using a full CPU core on it.
- **`delay_ms=100`**: An explicit delay of 100 ms reaches the board.
- **Late heartbeats**: A board stays connected through a heartbeat that arrives a little late.
- **`connect()` return value**: `connect()` and `connect_usb()` return `False` (instead of `None`) when opening the port fails.

---

## December 3, 2026

### Firmware 4.5

#### Added

- **Matrix text scrolls up and down**: Text sent with the `Up` or `Down` direction enters from the bottom or top edge and moves a pixel at a time. See [Text builder options](programming-guide/led-matrices.md#text-builder-options).

#### Changed

- **Image sequences play as Lumyn animations**: `SetImageSequence` plays the Lumyn animation (`.lla` file) with the same ID when the board has one, so robot code that calls it plays the image sequences Lumyn Studio sends.

#### Deprecated

- **Bitmaps**: Bitmap images and sequences, a configuration's `bitmaps`, are deprecated, and a future firmware release will remove them. See [Bitmap sequences are deprecated](programming-guide/led-matrices.md#bitmap-sequences-are-deprecated).

### Lumyn Studio 4.7

#### Added

- **Matrix text up and down**: In LED Commander, **Matrix Text Scroll** scrolls text up or down on firmware 4.5 and later with a live preview.

#### Changed

- **Image sequences as Lumyn animations only**: Lumyn Studio sends and exports image sequences as `.lla` files only (firmware 4.5+ required when uploading image sequences).
- **LED Commander**: Play image sequences with the **Lumyn Animation** command.

### Vendordep and SDKs

#### Added

- **`SetLumynAnimation`**: Plays a Lumyn animation (`.lla` file), such as an image sequence from Lumyn Studio, on a zone or group. It's `SetLumynAnimation` in Java and C++, and `lumyn_SetLumynAnimation` and `lumyn_SetGroupLumynAnimation` in C. It needs firmware 4.3 or later. See [Image sequences](programming-guide/led-matrices.md#image-sequences).

#### Deprecated

- **Image sequence calls**: `SetImageSequence` and `ImageSequenceBuilder`, the `ConfigBuilder` bitmap methods (`addBitmap` and `BitmapBuilder` in Java, `AddBitmap` in C++), and `lumyn_SetImageSequence` and `lumyn_SetGroupImageSequence` in C. Use `SetLumynAnimation`.

### C and C++ SDK 4.4

#### Changed

- **Matrix text**: Text longer than 24 characters returns `LUMYN_ERR_INVALID_ARGUMENT`.

#### Fixed

- **macOS**: The serial port receives data.
- **Windows**: Ports COM10 and up open.
- **Unplugged boards**: `lumyn_serial_update` returns `LUMYN_ERR_IO` once the board is gone, and the SDK stops using a full CPU core on the port.
- **Disconnecting**: Data that arrives while you disconnect no longer crashes the program.
- **`lumyn_GetEvents`**: Events past `max_count` wait for the next call.

### Vendordep 2027.0.0-alpha-2

#### Fixed

- **Unplugged boards**: Unplugging a board from the Systemcore no longer leaves the vendordep using a full CPU core.
- **Disconnecting**: Data that arrives while the board disconnects no longer crashes robot code.
- **Monitor**: `Animation.Monitor` defaults to red, as on the board.

---

## October 27, 2026

### Firmware 4.4

#### Added

- **11 animations**: Strobe, Wipe, Fireworks, Aurora, Converge, Starfield, Snake, DigitalRain, Drops, Monitor, and BouncingBalls. Starfield through BouncingBalls run on matrix zones only. See [Available animations](programming-guide/led-animations.md#available-animations).

#### Changed

- **Live configuration**: Configurations sent to the board apply right away and save for the next boot, with no restart. Invalid configurations are refused and the saved one keeps running. Network transport changes apply on the next boot.
- **microSD card required**: Boards require a FAT32 microSD card to boot; if none is inserted, the status LED flashes magenta. See [Status LED](hardware-wiring-and-power.md#status-led).
- **Internal storage repair**: At boot, the board automatically checks and repairs damaged internal storage.
- **Module limits**: Configurations with more modules than the board supports (5 on ConnectorX, 2 on ConnectorX Animate) or unsupported connection types are refused, keeping the saved configuration. See [Configurations the board refuses](config-reference.md#configurations-the-board-refuses).

### Vendordep

#### Changed

- **WPILib 2027**: Targets Systemcore (WPILib 2027.0.0-alpha-8, GradleRIO 2027.0.0-alpha-8, Java 25). roboRIO teams stay on the 2026 vendordep.
- **WPILib 2027 types**: Lumyn methods take WPILib 2027's types (`org.wpilib.util.Color`, `org.wpilib.units`, `AddressableLEDBuffer` in Java; `wpi::util::Color`, `wpi::units::millisecond_t`, `wpi::AddressableLED::LEDData` in C++).
- **USB on Systemcore**: With one board plugged in, `kUSB1` and `kUSB2` both find it. With two, each device object claims a board of its own type, and `kUSB1`/`kUSB2` follow USB port order.
- **Alerts**: Device alerts use WPILib 2027 alert levels (`Level.HIGH` for errors, `Level.MEDIUM` for warnings).
- **ApplyConfiguration result**: Returns a non-blocking `ConfigResult` immediately (`IsDone()`, `Succeeded()`, `GetReason()`, `GetReasonText()`).
- **Non-blocking connect**: `Connect(USBPort)` returns immediately, connects and reconnects in the background, and queues commands sent before connection so they run in order once connected.
- **Module callback handles**: `RegisterModule` returns a `ModuleHandle`; `UnregisterModule(handle)` removes just that callback while keeping others running.
- **RequestConfig result**: Returns a non-blocking `RequestedConfig` immediately; once `Succeeded()`, `GetConfig()` returns the configuration.

#### Removed

- `lumyn::connection::toHalSerialPort` is no longer in the public headers.
- The `SetAnimation` and `SetGroupAnimation` methods that take a zone or group ID, an animation name, and a color are removed. Use the animation builders, such as `SetAnimation(Animation.Chase).ForZone("left-climber")`.
- Names in the `lumyn::internal` namespace are removed. Use the public names, such as `lumyn::event::Event`, `lumyn::config::NetworkType`, and `lumyn::led::MatrixTextScrollDirection`.

---

## [2026.2.0] - April 2026

Major release featuring a redesigned Lumyn Studio, OTA firmware updates, the LLA animation file format, and module support on ConnectorX Animate.

### Firmware 4.3

#### Added

- **OTA firmware updates**: Devices running firmware 4.3 or newer can be updated over the air directly from Lumyn Studio. No bootloader mode or manual UF2 flashing required.
- **LLA File Support**: New Lumyn Labs Animation (`.lla`) file format for image sequences. LLA files are highly compressed compared to raw bitmap data, load faster on-device, and are portable between teams.
- **Direct Config and Asset Uploads**: Configurations and image sequence assets can now be streamed to the device over USB from Lumyn Studio, eliminating manual SD card file transfers.
- **Module Support on ConnectorX Animate**: ConnectorX Animate now supports up to two I2C modules, bringing sensor integration to the multi-channel LED controller.

#### Changed

- Improved overall firmware stability and response times.

### Lumyn Studio 4.3

#### Added

- **Redesigned Interface**: Lumyn Studio has been rebuilt from the ground up with a new dark-mode-first UI. Every panel, dialog, and editor has been revisited for clarity and speed.
- **OTA firmware update prompt**: When a connected device has a newer firmware version available, Lumyn Studio displays an update prompt. Users can apply the update in one click without entering bootloader mode.
- **LLA Export**: The Export Configuration dialog now offers an **Export as LLA animation files** option when image sequences are included. LLA files replace raw bitmap frames with a compact, device-rendered format.
- **Direct Upload to Device**: A new **Send to Device** button in the Export Configuration dialog streams the configuration (and assets, when applicable) directly to a connected device over USB.
- **Redesigned Custom Module Workflow**: The custom module editor now guides users through creating modules step by step with dedicated sections for Overview, Details, README, Data (payload and configuration fields), and Source (generated firmware boilerplate).
- **Improved Animation Sequence Editor**: Cleaner timeline, better performance, more responsive previews, and a redesigned step editor with inline controls.
- **Image Sequence Editor 2.0 (Motion Editor)**: Completely rebuilt editor with layer support, vector shapes and text, keyframe-based animation, GIF import/export, and timeline transport controls.
- **Redesigned LED Commander**: The testing utility now populates command targets from the device configuration and shows live animation previews. Supports Animation, Animation Sequence, Image Sequence, Lumyn Animation (LLA), Matrix Text Scroll, and Color command types.
- **Configuration sync**: Lumyn Studio automatically reads the device configuration on connect and prompts the user to resolve conflicts when Studio and device configurations differ.
- **Image Sequence Preview at Matrix Size**: Image sequences can now be previewed at the exact pixel resolution of the target LED matrix.

#### Changed

- Settings page reorganized with General, Advanced, Network, and Resources sections.
- Module catalog and detail pages updated with new layout and navigation.
- Device configuration overview page redesigned with clearer channel, sequence, and module cards.

### Vendordep 2026.2.0

#### Added

- **Module support on ConnectorX Animate**: `ConnectorXAnimate` now supports I2C modules (up to two). `VL53L1XModule` and raw callbacks work on both device types. `DigitalInputModule` and `AnalogInputModule` read DIO and AIO pins, which only ConnectorX has.

#### Changed

- Improved module data reliability under high polling rates.

#### Fixed

- Fixed ConnectorX connection failures alongside a CANivore.

---

## [2026.1.2] - February 5, 2026

This release introduces Matrix Text 2.0 with enhanced text rendering capabilities, alongside new standalone SDKs and stability improvements.

### Firmware

#### Added

**Matrix Text 2.0**: Major enhancements to matrix text functionality:

- **Multiple Fonts**: Choose from optimized fonts for LED matrices (`BUILTIN`, `FREE_SANS_9`)
- **Foreground and background colors**: Independent color control for text and background
- **Static Text Mode**: Display non-scrolling text with precise positioning
- **Ping Pong Scrolling**: Text scrolls forward then reverses for smooth bouncing animation
- **Smooth Scrolling**: Pixel-by-pixel text movement for improved readability
- **Y-Offset Control**: Fine vertical positioning with `WithYOffset(int8_t)` for perfect centering
- **Text Alignment**: Left, center, and right alignment options for static text

### Vendordep

#### Added

**Enhanced Matrix Text Builder**: The fluent builder API now supports all Matrix Text 2.0 features:

- `WithBackgroundColor(frc::Color)` - Set background color (requires `WithShowBackground(true)`)
- `WithFont(MatrixTextFont)` - Select font type
- `WithAlign(MatrixTextAlign)` - Control text alignment for static text
- `WithSmoothScroll(bool)` - Enable pixel-by-pixel scrolling
- `WithPingPong(bool)` - Enable bouncing scroll animation
- `WithShowBackground(bool)` - Toggle background color rendering
- `WithNoScroll(bool)` - Create static text with alignment
- `WithYOffset(int8_t)` - Fine-tune vertical positioning

#### Changed

**SimGUI Improvements**: Enhanced simulation environment stability and usability:

- More stable and reliable under load
- Improved UI for module data injection
- Faster and more intuitive sensor testing

### SDKs

#### Added

**Standalone SDKs (Beta)**: New cross-platform SDKs for non-WPILib applications:

- **Python SDK**: Full API parity with WPILib vendordep. [Download the SDK from GitHub Releases](https://github.com/Lumyn-Labs/Releases/releases/tag/python/4.4.0).
  - LED control, module reading, configuration management
  - Screen mirroring capabilities with DirectLED
  - Cross-platform support, including desktop computers and Raspberry Pi

- **C/C++ SDK**: Performance-optimized SDK for embedded systems
  - Complete documentation and examples
  - Available on GitHub Releases

### Fixed

- Improved connection reliability and overall stability across firmware and SDKs.

---

## [2026.0.0] - January 7, 2026

This release finalizes the 2026 API surface and adds compatibility with the WPILib LED animation API.

### Added

- **DirectLED buffers** for high-frequency, delta-compressed LED updates in Java and C++
  - Create via `ConnectorX.createDirectLED(...)` (Java) or `ConnectorX::CreateDirectLED(...)` (C++)
  - Supports full-refresh interval, force-full update, and reset
  - Supported in the simulation GUI

### Changed

- Updated WPILib dependency to 2026.1.1

### Fixed

- **ConfigBuilder channels now require a channel number** (for example, `addChannel(1, "front", 60)`); channel keys are fixed to the numeric channel index


---

## [2026.0.0-beta-1] - December 6, 2025

This release includes significant API improvements, enhanced simulation capabilities, and new features for the 2026 FRC season.

### Added

#### Builder-style LED APIs

Introducing fluent builder APIs for LED control, providing improved readability and ease of use:

- **Animation builder**: `SetAnimation(Animation).ForZone("zone").WithColor(...).WithDelay(...).Reverse(false).RunOnce(false)`
- **Image sequence builder**: `SetImageSequence("sequence").ForZone("zone").WithColor(...).SetColor(true).RunOnce(false)`
- **Matrix text builder**: `SetText("text").ForZone("zone").WithColor(...).WithDirection(...).WithDelay(...).RunOnce(false)`
- All builders support both zone and group targeting via `ForZone()` and `ForGroup()` methods

#### Group LED commands

Apply effects to multiple zones simultaneously with new group control methods:

- `SetGroupColor()` - Apply a color to all zones in a group
- `SetGroupAnimation()` - Apply an animation to all zones in a group
- `SetGroupAnimationSequence()` - Apply an animation sequence to all zones in a group
- `SetGroupText()` - Display text on all matrix zones in a group

#### Configuration system

New programmatic configuration APIs for both Java and C++:

- `ConfigBuilder` - Fluent API for building device configurations in code
- `LoadConfigurationFromDeploy()` - Load device configuration from JSON files in the robot deploy directory
- `ApplyConfiguration()` - Apply configurations to both hardware devices and simulation environments
- `RequestConfig()` - Retrieve the current configuration from a connected device

#### Event handling improvements

Enhanced event system with more control over how events are processed:

- Auto-polling mode with configurable background thread for event processing
- `SetAutoPollEvents(false)` - Disable background event polling for manual control
- `PollEvents()` - Manually poll and dispatch events synchronously
- `GetEvents()` - Retrieve all pending events as a list
- `GetLatestEvent()` - Retrieve the most recent event
- C++ now supports callback-based event handlers matching Java semantics via `AddEventHandler()`
- WPILib Alerts integration for automatic error and warning reporting to the Driver Station

#### Connection enhancements

Improved connection APIs with better feedback:

- New `USBPort` enum (`kUSB1`, `kUSB2`) for USB connections
- New `UARTPort` enum (`kMXP`) for UART connections on ConnectorX
- Connect methods now return a boolean indicating connection success
- UART connections support optional custom baud rate parameter (default: 115200)

#### Module system enhancements

Typed module helpers for easier sensor integration:

- `DigitalInputModule`, `AnalogInputModule`, `VL53L1XModule` - Built-in typed helpers
- Module helpers provide automatic payload parsing and type-safe access to sensor data
- `ModuleBase` base class for creating your own custom module helpers

#### System commands

- `RestartDevice()` - Restart the device with configurable delay using WPILib units

#### Desktop simulation environment

We're the **first FRC vendor** to offer a custom GUI inside of WPILib's SimGUI:

- **LEDs Tab**: Real-time visualization of LED strips and matrices with animation playback
- **Modules Tab**: Interactive module data injection and payload testing
- **Device Tab**: Connection simulation, status control, and event injection
- Support for loading and rendering image sequences from deploy directory

### Changed

#### Connection API

- Connection methods now use Lumyn Labs-specific enums instead of WPILib HAL enums
- Java: Changed from `edu.wpi.first.wpilibj.SerialPort.Port` to `com.lumynlabs.connection.usb.USBPort`
- C++: Changed from `HAL_SerialPort` to `lumyn::connection::USBPort`

#### C++ color specification

- Colors now use `frc::Color8Bit(...).ToColor()` instead of brace-initialized structs
- Example: Changed from `{255, 0, 0}` to `frc::Color8Bit(255, 0, 0).ToColor()`

#### C++ event structure

- Event type is now accessed via `evt->header.type` instead of `evt->type`

### Deprecated

The following APIs are deprecated and will be removed in the 2027 release. Please migrate to the builder APIs:

#### Legacy image sequence methods

- `SetImageSequence(zoneId, sequenceId, color, setColor, oneShot)` → Use builder API instead
- `SetGroupImageSequence(groupId, sequenceId, color, setColor, oneShot)` → Use builder API instead

#### Legacy text methods

- `SetText(zoneId, text, color, direction, delay, oneShot)` → Use builder API instead
- `SetGroupText(groupId, text, color, direction, delay, oneShot)` → Use builder API instead

### Fixed

- Improved connection reliability and stability
- Fixed memory management issues that could cause resource leaks
- Fixed group LED command routing

---

## [2025.2.0] - February 16, 2025

Module data pipeline improvements and C++ parity for module data handling.

### Added

- Module data polling pipeline and updated JNI/driver interfaces
- C++ module data retrieval parity with Java
- Circular buffer for module data/event queues to bound memory usage

---

## [2025.0.22] - January 6, 2025

Event callbacks and background polling in the Java API.

### Added

- Java `AddEventHandler(...)` callback support
- Background event polling thread that dispatches event handlers after connect

---

## [2025.0.0] - January 2025

Initial release for the 2025 FRC season with support for ConnectorX and ConnectorX Animate devices.

### Features

- USB connection support for ConnectorX and ConnectorX Animate
- LED control: colors, animations, animation sequences, image sequences, and matrix text
- Event reporting via polling API
- Module registration scaffolding
- Full integration with WPILib for FRC robot development
