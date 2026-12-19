---
hide-toc: true
---

# What's new in 2027

This release brings firmware 4.4 and 4.5, Lumyn Studio 4.8, the WPILib 2027 vendordep for Systemcore, C/C++ SDK 4.4.2, and Python SDK 4.4. Read [Upgrading from 2026](#upgrade-from-2026) before you update a board or a robot project.

---

## Firmware 4.4 and 4.5

### 37 animations

Eleven animations are new: Strobe, Wipe, Fireworks, Aurora, Converge, Starfield, Snake, DigitalRain, Drops, Monitor, and BouncingBalls. Six of them run on matrix zones only: Starfield, Snake, DigitalRain, Drops, Monitor, and BouncingBalls. The other five run on strips and matrices. That makes 37 animations in all. See [Available animations](programming-guide/led-animations.md#available-animations).

Every built-in animation has its own default color, and each one is redrawn so the board, the simulator, and Lumyn Studio show the same thing.

### Animations on matrices

All 26 earlier animations now play on matrix zones, sized to the zone. Before 4.4, matrix zones refused them. See [LED matrices](programming-guide/led-matrices.md).

### Matrix text, now up and down

Matrix text can scroll up and down on firmware 4.5 and later. Pick `Up` or `Down` in the LED Commander, or set the direction from robot code.

```{image} assets/whats-new/matrix-updown.gif
:alt: Matrix text scrolling up and down in Lumyn Studio LED Commander
```

### Image sequences as Lumyn animations (`.lla`)

Lumyn Studio now sends and exports image sequences as `.lla` Lumyn animation files only, and `SetLumynAnimation` plays them in Java, C++, C, and Python. On firmware 4.5 and later, `SetImageSequence` also plays the `.lla` file with the same ID when the board has one. Legacy bitmap folders are deprecated. See [Image sequences](programming-guide/led-matrices.md#image-sequences).

### OKLab blending and color accuracy

Built-in animations now blend colors in OKLab instead of HSV, so cyan, orange, and pink stay vivid in gradients like `RainbowRoll`. The LED output engine is also tuned for WS2812B strips so dim and mid-brightness colors keep their hue instead of washing out.

### Live configuration

A configuration you upload is used at once, with no restart, and is saved for the next power-up. Zones that didn't change keep playing. A configuration the board can't parse is refused, and the saved one keeps running. See [Configurations the board refuses](config-reference.md#configurations-the-board-refuses).

```{image} assets/whats-new/live-config.gif
:alt: Live config upload in Lumyn Studio without restarting the board
```

### Reliability

If the firmware crashes, the board reboots and reports what failed instead of freezing with USB dead. Errors found before a host connects are sent when one does.

---

## Lumyn Studio 4.8

Lumyn Studio has a new look, new navigation, and redesigned device, module, sequence, and image pages, plus live LED previews in LED Commander. See the [Lumyn Studio guide](user-guide/index).

```{image} assets/whats-new/studio-refresh.gif
:alt: The refreshed Lumyn Studio interface and live LED preview
```

### Team colors and avatars

Add your FRC team number in Settings and your team's primary and secondary colors appear right in the color picker. You can also start a new image sequence directly from your team's avatar.

```{image} assets/whats-new/team-colors.gif
:alt: Using FRC team colors in Lumyn Studio's color picker
```

### Animation sequence templates

Animation sequences can start from 12 built-in templates covering common robot states: alliance colors, Disabled, Low battery, game-piece confirmation flash, and Celebration with confetti and a rainbow. Each template shows how long it plays on the board.

```{image} assets/whats-new/templates.gif
:alt: Starting a new animation sequence from a built-in template
```

### Identify zones and channels

Not sure which LED strip or matrix is which on your robot? Click **Identify** on any zone or channel and Lumyn Studio blinks those LEDs on the board so you can see where they are.

### Start from a starter configuration

When adding a new device, start from a ready-made layout (one strip, two strips, or one strip and a matrix) or import **This board's configuration** straight from a connected board.

```{image} assets/whats-new/start-config.gif
:alt: Starting a new device from a starter configuration
```

### Code for every SDK

Each device's **Code** page writes copy-ready code for all five SDK targets based on your device's zones, groups, sequences, and modules: Java and C++ for a robot, and Python, C, and C++ for a computer or Raspberry Pi.

```{image} assets/whats-new/code-sdks.gif
:alt: Switching between Java, C++, Python, and C on the Code page
```

### Several computers on one board and History

Lumyn Studio 4.8 detects whether the board, this computer, or both changed since they last agreed, lets you **Compare** diffs side by side before choosing, and keeps every upload, import, and pre-import snapshot under **History** with one-click **Replace**. See [Work on one board from several computers](user-guide/saving-and-exporting-configurations.md#work-on-one-board-from-several-computers) and [History](user-guide/saving-and-exporting-configurations.md#history).

```{image} assets/whats-new/multi-laptop-sync.gif
:alt: Resolving a multi-laptop configuration sync and inspecting History diffs in Lumyn Studio 4.8
```

### More in Lumyn Studio

- **Live module readings and Send**: The connection dialog's **Modules** tab shows live graphs, latest values, JSON messages, and a side-by-side **Send** drawer (typed fields or raw JSON). See [See a module's readings](user-guide/modules.md#see-a-modules-readings).
- **Live LED and animation previews**: Preview all 37 animations on strips and matrices with the same animation code as the board, and inspect what a connected zone is displaying live on firmware 4.4 and later.

---

## WPILib 2027 and Systemcore

If you’re moving to WPILib Beta 1, [update the vendordep and rename your robot callbacks](programming-guide/getting-started-wpilib.md#upgrade-from-alpha-8). Lumyn Studio 4.8.1 uses the new names in the Java and C++ examples on the **Code** page.

### Multi-board WPILib simulator

Each board robot code connects to is simulated on its own, with its own LEDs, module readings, and saved configuration. Inject simulated sensor data per board with `board.modules.InjectModuleData(...)` in Java or `board.InjectModuleData(...)` in C++. See [Simulation](programming-guide/simulation).

```{image} assets/whats-new/simgui.gif
:alt: The WPILib 2027 simulator: the command bar changes an animation and its color live, the board menu switches to a second board, and a distance reading sent from the Modules tab makes robot code play a smiley image sequence
```

### ApplyConfiguration returns a ConfigResult

`ApplyConfiguration` returns a `ConfigResult` at once and never blocks the robot thread. Check it later to see whether the board is running the configuration. See [Applying configuration](programming-guide/device-configuration.md#apply-a-configuration).

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
// When the robot starts:
ConfigResult result = mCx.ApplyConfiguration(cfg);

// Later, in a periodic method:
if (result.IsDone() && !result.Succeeded()) {
    System.out.println("Config not applied: " + result.GetReasonText());
}
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
// When the robot starts:
lumyn::config::ConfigResult result = m_cx.ApplyConfiguration(cfg);

// Later, in a periodic method:
if (result.IsDone() && !result.Succeeded()) {
    std::cout << "Config not applied: " << result.GetReasonText() << std::endl;
}
```
:::
::::

### Robot code never blocks

`Connect(USBPort)` returns at once. The vendordep finds, opens, and greets the board in the background, and connects again if the board is unplugged and plugged back in. Check `IsConnected()` later. `RequestConfig()` also returns at once. See [Connecting to devices](programming-guide/connecting-to-devices).

Commands you send while the board isn't connected wait and go out in order once it connects.

### Send JSON to a custom module

Robot code can send JSON to a custom module with `SendModuleJson(moduleId, json)`, up to about 4 KB per send. See [Send JSON to a module](programming-guide/modules-and-sensors.md#send-json-to-a-module).

### Animation builders

Builders are the way to play an animation, a text scroll, or a Lumyn animation. In Java, call `.Execute()` at the end of every builder chain.

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import org.wpilib.util.Color;
import org.wpilib.units.Units;
import com.lumynlabs.domain.led.Animation;

cXAnimate.leds.SetAnimation(Animation.Chase)
    .ForZone("left-climber")
    .WithColor(new Color(0.78, 0.47, 0.06))
    .WithDelay(Units.Milliseconds.of(40))
    .Reverse(false)
    .RunOnce(false)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
#include <lumyn/led/Animation.h>
#include <wpi/util/Color.hpp>
#include <wpi/units/time.hpp>

m_animate.SetAnimation(lumyn::led::Animation::Chase)
    .ForZone("left-climber")
    .WithColor(wpi::util::Color{200, 120, 15})
    .WithDelay(40_ms)
    .Reverse(false)
    .RunOnce(false);
```
:::
::::

See [Animation builder](programming-guide/led-animations.md#animation-builder).

---

## Python SDK 4.4 and C/C++ SDK 4.4.2

- **Python SDK 4.4**: Adds `set_lumyn_animation`, `send_module_json`, `start_request_config`, `ConfigResult` return values, device-thread callbacks that can safely disconnect, and macOS / Windows `COM10`+ fixes. Wheels install from [Lumyn-Labs/Releases](https://github.com/Lumyn-Labs/Releases/releases/tag/python/4.4.0). See [Getting started (Python)](programming-guide/getting-started-python).
- **C++ SDK 4.4.2**: The installed library now includes the [configuration builder](programming-guide/getting-started-c-cpp-sdk.md#build-a-configuration).
- **C and C++ SDK 4.4.1**: Adds `lumyn_SetLumynAnimation`, late-heartbeat tolerance, >4 KB USB `RequestConfig` over the files stream, and macOS / Windows `COM10`+ / unplug fixes. See [Getting started (C and C++ SDK)](programming-guide/getting-started-c-cpp-sdk).

---

## Coming soon: Lumyn Studio on Systemcore

Open Lumyn Studio straight from the Systemcore web UI with no USB cable to your laptop. Inspect the board's configuration, play patterns on its zones, and watch live module data even while robot code is running (read-only; use Lumyn Studio on a laptop to edit configurations or update firmware).

```{image} assets/whats-new/studio-systemcore.gif
:alt: Opening Lumyn Studio from the Systemcore home page
```

---

## Upgrade from 2026

### Before you update a board

- **Check modules and delays.** A configuration with more modules than the board runs (5 on ConnectorX, 2 on ConnectorX Animate) is refused, and a saved one skips the extra modules. A looping animation can now run up to 10 times its designed speed.

### Before you update robot code

- **Check your WPILib version.** On Systemcore, use WPILib 2027.1-1.0-beta with LumynLabs 2027.1.0-beta-1. On a roboRIO, keep the 2026 vendordep.
- **Update your imports.** In Java, use `org.wpilib.util.Color`, `org.wpilib.units`, and `org.wpilib.hardware.led.AddressableLEDBuffer`. In C++, use `wpi::util::Color` and `wpi::units::millisecond_t`.
- **End each Java builder with `Execute()`.** A builder sends its command when you call `.Execute()`. `.RunOnce(true)` or `.RunOnce(false)` only sets whether it plays once, so a chain that ends there compiles and sends nothing.
- **Use the new Java method names.** Lumyn's Java methods are PascalCase, such as `ForTeam`, `IsDone`, `OnUpdate`, and `CreateDirectLED`. The 2026 names still work this season, with a deprecation warning that names the new one.
- **Use builders.** The direct calls that take a zone or group ID are removed: `SetAnimation`, `SetGroupAnimation`, `SetText`, `SetGroupText`, `SetImageSequence`, and `SetGroupImageSequence`. Use `SetAnimation(Animation.Chase).ForZone("left-climber").Execute()`, `SetText("HI").ForZone("front-matrix").Execute()`, or `SetLumynAnimation("robot-eyes_32x8").ForZone("front-matrix").Execute()`. Use `ForGroup(...)` for groups. `SetColor` and `SetAnimationSequence` stay.
- **Handle the ConfigResult.** Code that ignores it still compiles. With a board older than firmware 4.4, `ApplyConfiguration` restarts the board first.
- **Use public C++ names.** Names in `lumyn::internal` are removed. Use `lumyn::event::Event`, `lumyn::config::NetworkType`, and `lumyn::led::MatrixTextScrollDirection`. In Java, use `ConfigBuilder` instead of `LumynDeviceConfig.Builder`.

The [changelog](changelog) lists every change in this release. If you hit a problem, see the [troubleshooting FAQ](troubleshooting-faq) or write to [support@lumynlabs.com](mailto:support@lumynlabs.com).
