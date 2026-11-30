---
hide-toc: true
---

# Changelog

All notable changes to Lumyn Labs products will be documented here.

---

## December 11, 2026

### Python SDK 4.4

#### Added

- **`set_lumyn_animation`**: Plays a Lumyn animation (`.lla` file), such as an image sequence from Lumyn Studio, on a zone or group: `leds.set_lumyn_animation("robot-eyes_32x8").for_zone("front-matrix").execute()`. It needs firmware 4.3 or later. See [Image sequences](programming-guide/led-matrices.md#image-sequences).

#### Deprecated

- **`set_image_sequence`**, with bitmap sequences. Use `set_lumyn_animation`. On firmware 4.5 and later, `set_image_sequence` plays the Lumyn animation with the same ID when the board has one.

---

## December 3, 2026

### Firmware 4.5

#### Added

- **Matrix text scrolls up and down**: Text sent with the `Up` or `Down` direction enters from the bottom or top edge and moves a pixel at a time. See [Text builder options](programming-guide/led-matrices.md#text-builder-options).

#### Changed

- **Image sequences play as Lumyn animations**: `SetImageSequence` plays the Lumyn animation (`.lla` file) with the same ID when the board has one, so robot code that calls it plays the image sequences Lumyn Studio sends.

#### Deprecated

- **Bitmaps**: Bitmap images and sequences, a configuration's `bitmaps`, are deprecated, and a future firmware release will remove them. See [Bitmap sequences are deprecated](programming-guide/led-matrices.md#bitmap-sequences-are-deprecated).

### Lumyn Studio

#### Added

- **Matrix text up and down**: In the LED Commander, **Matrix Text Scroll** can scroll text up or down on boards with firmware 4.5 or later, with its preview showing where the board places it.

#### Changed

- **Image sequences as Lumyn animations only**: Lumyn Studio sends and exports image sequences only as Lumyn animation (`.lla`) files, so the export dialog's **Export as LLA animation files** option is gone. Sending a configuration with image sequences needs firmware 4.5 or later.
- **LED Commander**: The **Image Sequence** command is gone. Play an image sequence with the **Lumyn Animation** command.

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

- **Live configuration**: A configuration sent to the board is used at once and saved for the next power-up. You no longer need to restart the board. A configuration the board can't parse is refused, and the saved one keeps running. A change to the network transport takes effect at the next boot.
- **microSD card required**: Without a microSD card, the board no longer starts from a configuration in its internal storage. It flashes the status LED magenta, three quick flashes once a second, and restarts every few seconds until a card is in. See [Status LED](hardware-wiring-and-power.md#status-led).
- **Internal storage repair**: At every boot, the board checks its internal storage, which holds only the screen logo. It reformats storage that's damaged or left from firmware 4.3, and restores the logo.
- **Module limits**: The board refuses a configuration with more modules than it runs (5 on ConnectorX, 2 on ConnectorX Animate) or with a module on a connection it doesn't have. It keeps running its saved configuration. See [Configurations the board refuses](config-reference.md#configurations-the-board-refuses).

### Vendordep

#### Changed

- **WPILib 2027**: The vendordep builds against WPILib 2027.0.0-alpha-8 and runs on Systemcore. Robot projects use GradleRIO 2027.0.0-alpha-8, and Java projects use Java 25. The roboRIO is no longer supported; roboRIO robots keep using the 2026 vendordep.
- **WPILib 2027 types**: Lumyn methods take WPILib 2027's types. In Java: `org.wpilib.util.Color` and `Color8Bit`, `org.wpilib.units`, and `org.wpilib.hardware.led.AddressableLEDBuffer`. In C++: `wpi::util::Color`, `wpi::units::millisecond_t`, and `wpi::AddressableLED::LEDData`. Lumyn's own class and method names are unchanged; apply WPILib's 2027 renames in your robot code.
- **USB on Systemcore**: With one board plugged in, `kUSB1` and `kUSB2` both find it. With two, each device object takes a board of its own type, and `kUSB1` and `kUSB2` follow USB port order. A board can be open in only one device object at a time.
- **Alerts**: Device alerts use WPILib 2027's alert levels. Errors are `Level.HIGH` and warnings are `Level.MEDIUM`.
- **ApplyConfiguration result**: In Java and C++, `ApplyConfiguration` returns a `ConfigResult` at once and does not block the robot thread. Check it later with `isDone()`, `succeeded()`, `getReason()` and `getReasonText()` in Java, or `IsDone()`, `Succeeded()`, `GetReason()` and `GetReasonText()` in C++. `succeeded()` is true only when the board is running that configuration. A configuration that isn't applied also shows a Driver Station warning.
- **Connect doesn't block**: In Java and C++, `Connect(USBPort)` (and C++ `Connect(ISerialIO*)`) returns at once. The board is found, opened and greeted in the background; `true` means connecting has started. Check `IsConnected()` later. The vendordep keeps trying every second, and connects again if the board is unplugged and plugged back in. A configuration applied or requested right after `Connect` waits up to 10 seconds for the connection.
- **Nothing sent before the connection is lost**: Commands sent while the board isn't connected (LED commands, text, sequences, DirectLED frames, module JSON) wait and go out in order once it connects. Up to 64 wait; past that the oldest are dropped with one Driver Station warning. The Python and standalone C and C++ SDKs do the same, and log the drop.
- **Module callback handles**: In Java and C++, registering a module callback (`RegisterModule`, or `registerListener` on the module dispatcher) returns a `ModuleHandle`; `UnregisterModule(handle)` removes just that callback, and the module's others keep running. Unregistering by module ID still removes them all. In C++, a typed module helper's `onUpdate` now adds a callback, as in Java, and its `stop()` removes only its own.
- **RequestConfig result**: In Java and C++, `RequestConfig()` returns a `RequestedConfig` at once instead of the configuration, and does not block the robot thread. Once `succeeded()` (`Succeeded()` in C++), `getConfig()` (`GetConfig()`) returns the configuration.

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

- Settings page reorganized with General, Advanced, Debug, Network, Experiments, and Resources sections.
- Module catalog and detail pages updated with new layout and navigation.
- Device configuration overview page redesigned with clearer channel, sequence, and module cards.

### Vendordep 2026.2.0

#### Added

- **Module support on ConnectorX Animate**: `ConnectorXAnimate` now supports I2C modules (up to two). `VL53L1XModule` and raw callbacks work on both device types. `DigitalInputModule` and `AnalogInputModule` read DIO and AIO pins, which only ConnectorX has.

#### Changed

- Improved module data reliability under high polling rates.

#### Fixed

- Fixed an issue that could cause ConnectorX devices to fail to connect when used in conjunction with a CANivore.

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

- **Python SDK**: Full API parity with WPILib vendordep, available on PyPI
  - LED control, module reading, configuration management
  - Screen mirroring capabilities with DirectLED
  - Cross-platform support, including desktop computers and Raspberry Pi

- **C/C++ SDK**: Performance-optimized SDK for embedded systems
  - Complete documentation and examples
  - Available on GitHub Releases

### Fixed

- Patched edge cases discovered since kickoff
- Overall stability improvements across all components
- Major build tooling improvements for faster development cycles
- Enhanced connection reliability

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
