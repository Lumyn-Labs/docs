---
hide-toc: true
---

# Advanced topics

Build custom firmware with your own animations and modules.

## Custom firmware development

Start from our firmware starter repositories and follow each repo's README for environment setup, building, and debugging:

- **ConnectorX**: [ConnectorX Firmware Starter](https://github.com/Lumyn-Labs/ConnectorX-Firmware-Starter)
- **ConnectorX Animate**: [ConnectorX Animate Firmware Starter](https://github.com/Lumyn-Labs/ConnectorX-Animate-Firmware-Starter)

### When to use custom firmware

Custom firmware development is typically only necessary if you need:

- Custom Animations for use in Animation Sequences
- Custom Modules to read from specialized sensors or hardware
- Custom communication protocols
- Performance optimizations for specific use cases
- Integration with non-standard hardware

### Setup

#### Install PlatformIO

After cloning the repository and opening in VS Code, [install the PlatformIO extension](https://marketplace.visualstudio.com/items?itemName=platformio.platformio-ide) and then [follow these instructions](https://arduino-pico.readthedocs.io/en/latest/platformio.html#important-steps-for-windows-users-before-installing) if you're on Windows to enable long filepaths.

Reopen the repository in VS Code after rebooting. PlatformIO installs the toolchains, libraries, and board files, which can take several minutes.

#### main.cpp structure

Open `main.cpp` in the firmware starter and notice the registration section between the two system init calls. Ordering here is important:

1. `LumynLabs::System::init()`
2. Register your custom modules/animations
3. `LumynLabs::System::initServices()`

This ensures custom types are registered before services load your configuration.

### Register custom animations

#### How an animation works

An animation is an effect that draws one zone. The board makes a new effect for each zone the animation plays on, sized to that zone. The effect moves in ticks, 60 a second at the animation's default delay; a command with a shorter delay runs them faster, and a longer one slower.

- `step()` moves the effect on by one tick.
- `draw(frame)` draws the effect as it is now on a cleared frame. The frame's pixels run row by row from the top left, and a strip is one row.

#### Write the animation

This chase lights one LED that crosses the zone every two seconds. Put it in `main.cpp`, above `setup()`:

```cpp
class ChaseEffect : public LumynLabs::Effect {
 public:
  static constexpr uint32_t kCycle = 2 * LumynLabs::kTicksPerSecond;

  void step() override { _tick = (_tick + 1) % kCycle; }
  void draw(LumynLabs::Frame& frame) override {
    if (frame.size() == 0) return;
    frame.pixels[_tick * frame.size() / kCycle] = frame.color;
  }

 private:
  uint32_t _tick = 0;
};

static const LumynLabs::AnimationInstance BumperChase = {
    .id = "BumperChase",
    .defaultDelay = 50,
    .defaultColor = LumynLabs::Color::Green(),
    .cycleTicks = ChaseEffect::kCycle,
    .flags = 0,
    .make = LumynLabs::makeEffect<ChaseEffect>};
```

| Member | Description |
|---|---|
| `id` | The name commands and sequences use. It can't match a built-in animation's name. |
| `defaultDelay` | The delay, in milliseconds, at which the animation plays at its designed speed. |
| `defaultColor` | The color when a command gives none. |
| `cycleTicks` | One cycle, in ticks at the default delay. A step of a sequence plays for one cycle. |
| `flags` | `kMatrixOnly`, `kOwnsReverse`, `kEnds`, or `kStill`, combined with `\|`. |
| `make` | Makes the effect for a zone: `LumynLabs::makeEffect<YourEffect>`. |

#### Register it

Register the animation between the two system calls in `setup()`:

```cpp
LumynLabs::registerAnimation(BumperChase);
```

```{note}
Built-in animations are registered **automatically** by the SDK and should not need to be re-registered.
```

### Register custom modules

Custom modules should inherit from `LumynLabs::Module<T>`, where `T` is your module payload struct.

Use Lumyn Studio's generated Source templates as your starting point (see [Modules](user-guide/modules)):

- **Module Header**: generated class skeleton implementing `initModule()` and `readData(T* dataOut)`
- **Module Registration**: generated registration snippet for `main.cpp`

A minimal registration looks like:

```cpp
LumynLabs::registerModule<MyCustomData, MyCustomModule>("MY_CUSTOM_MODULE_ID");
```

The module ID string must match the Module ID used in Lumyn Studio. Register modules during startup before services are initialized.

When implementing module code:

- Populate payload values in `readData(T* dataOut)`.
- Keep payload struct layout stable between firmware and host-side expectations.
- Parse optional custom configuration from `config().customConfig` and `config().customConfigSize`.
- Use `config().connectionType` to select the expected peripheral behavior.

```{note}
`config().customConfig` is a raw byte blob and is module-defined. In the current SDK headers, `customConfigSize` is limited to 32 bytes.
```

### Flash custom firmware

On the left pane in VS Code, click the PlatformIO icon (the ant), then open the folder labeled `cx` (`cx-animate` on ConnectorX Animate) and click `General > Upload` after ensuring your board is available for flashing (see [Recovery](#recovery) and follow through step 3).

```{warning}
PlatformIO gives the option to **Upload Filesystem Image**. DO NOT CLICK THIS because the ConnectorX ships with its filesystem already flashed with important internal files that will render the device **inoperable** if deleted/overwritten.
```

### Recovery

If you or your device get stuck, you can recover by flashing a default UF2 file. The firmware starter repositories contain a default UF2 file that is identical in function to the image that shipped on your device (no custom Modules or Animations), although be aware that future releases of the firmware will also be reflected in it, such as bug fixes or new features.

1. Put the board in bootloader mode. Follow the steps in [Enter bootloader mode](drivers-and-firmware.md#enter-bootloader-mode).
2. Drag the UF2 file from the repository's `firmware` folder onto the `RPI-RP2` drive, and wait for it to copy.
3. The board restarts with the default firmware.

This works whatever firmware the board runs, including firmware stuck in an infinite loop.

Alternatively, you can follow the setup instructions above to compile the default firmware locally and then flash via PlatformIO.

### Firmware APIs

#### System APIs

Use `LumynLabs::System::init()` and `LumynLabs::System::initServices()` as shown in the firmware starter `main.cpp`. Register custom modules and animations between those calls.

#### LedService

In here, you can manually register additional Channels, Animations, Animation Sequences, and Image Sequences. There are also methods that expose sending asynchronous LED commands from your code.

#### SerialLogger

Use `SerialLogger` to log messages via the secondary serial port in a thread-safe way. There are 5 different logging levels: `Verbose`, `Info`, `Warn`, `Error`, and `Fatal`.

#### Event APIs

Use the event service APIs provided by your selected firmware starter version for asynchronous events. If you're working from interrupt context, use the ISR-safe variant documented in that starter's README/source comments.

## Create custom modules in Lumyn Studio

Custom modules in Lumyn Studio define metadata, payload shape, and configuration inputs, then generate source templates you can copy into firmware. You still need to implement, build, and flash firmware for the module to run on hardware.

### Workflow

1. **Create Module**: Open the Create dialog, set a Module ID, and create your custom module.
2. **Define Editor Sections**: Fill out Overview, Details, README, and Data sections in the custom module editor.
3. **Model Payload + Config**: Define payload fields and configuration options that are passed into firmware at runtime.
4. **Copy Source Artifacts**: Use the Source tab to copy:
   - the generated module header template
   - the module registration snippet for `main.cpp`
5. **Implement + Flash**: Complete TODOs in the generated template, build with PlatformIO, and flash your device.

See the [Modules](user-guide/modules) page for UI details and screenshots of the module creation interface.

