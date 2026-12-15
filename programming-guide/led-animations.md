---
hide-toc: true
---

# LED strip animations

Control LED strips with solid colors, built-in animations, and animation sequences.

## Set colors

Display a solid color on a zone or group using the `Fill` animation.

### Single zone

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java

```java
import org.wpilib.util.Color;
import org.wpilib.units.Units;
import com.lumynlabs.domain.led.Animation;

cXAnimate.leds.SetAnimation(Animation.Fill)
    .ForZone("left-climber")
    .WithColor(new Color(1.0, 0, 0))
    .WithDelay(Units.Milliseconds.of(0))
    .RunOnce(false)
    .Execute();
```
:::
:::{tab-item} C++ (WPILib)
:sync: cpp

```cpp
#include <wpi/util/Color.hpp>
#include <wpi/units/time.hpp>
#include <lumyn/led/Animation.h>

// Use wpi::util::Color{r, g, b} for 0-255 RGB values.
m_animate.SetAnimation(lumyn::led::Animation::Fill)
    .ForZone("left-climber")
    .WithColor(wpi::util::Color{255, 0, 0})
    .WithDelay(0_ms)
    .RunOnce(false);
```
:::
:::{tab-item} Python
:sync: python

```python
from lumyn_sdk import Animation

cx_animate.leds.set_animation(Animation.Fill) \
    .for_zone("left-climber") \
    .with_color((255, 0, 0)) \
    .with_delay(0) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone

```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorXAnimate.hpp>

lumyn::device::ConnectorXAnimate cx;
cx.Connect("/dev/ttyACM0");
cx.SetAnimation(lumyn::led::Animation::Fill)
    .ForZone("left-climber")
    .WithColor({255, 0, 0})
    .WithDelay(0)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c

```c
lumyn_color_t red = {255, 0, 0};
lumyn_SetAnimation(LUMYN_BASE_PTR(&cx), "left-climber",
    LUMYN_ANIMATION_FILL, red, 0, false, false);
```
:::
::::

### Zone groups

Display a solid color on multiple zones:

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java

```java
cXAnimate.leds.SetAnimation(Animation.Fill)
    .ForGroup("climbers")
    .WithColor(new Color(0, 1.0, 0))
    .WithDelay(Units.Milliseconds.of(0))
    .RunOnce(false)
    .Execute();
```
:::
:::{tab-item} C++ (WPILib)
:sync: cpp

```cpp
m_animate.SetAnimation(lumyn::led::Animation::Fill)
    .ForGroup("climbers")
    .WithColor(wpi::util::Color{0, 255, 0})
    .WithDelay(0_ms)
    .RunOnce(false);
```
:::
:::{tab-item} Python
:sync: python

```python
from lumyn_sdk import Animation

cx_animate.leds.set_animation(Animation.Fill) \
    .for_group("climbers") \
    .with_color((0, 255, 0)) \
    .with_delay(0) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone

```cpp
cx.SetAnimation(lumyn::led::Animation::Fill)
    .ForGroup("climbers")
    .WithColor({0, 255, 0})
    .WithDelay(0)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c

```c
lumyn_color_t green = {0, 255, 0};
lumyn_SetGroupAnimation(LUMYN_BASE_PTR(&cx), "climbers",
    LUMYN_ANIMATION_FILL, green, 0, false, false);
```
:::
::::

## Built-in animations

Use the builder API to configure and play animations.

### Available animations

There are 37 built-in animations, plus `None`. The last 11 in the table, from `Strobe` on, need firmware 4.4 or later. The six marked *Matrix only* run only on a matrix zone; a strip zone refuses them.

| Animation | Description |
|-----------|-------------|
| `None` | No animation |
| `Fill` | Solid fill. Use this to display a solid color on a zone |
| `Blink` | On/off blinking |
| `Breathe` | Smooth fade in/out |
| `Chase` | Moving dot pattern |
| `RainbowRoll` | Rainbow colors rolling along strip |
| `RainbowCycle` | Rainbow cycling in place |
| `SineRoll` | Sine wave color pattern |
| `FadeIn` / `FadeOut` | Gradual fade effects |
| `AlternateBreathe` | Alternating breathing pattern |
| `GrowingBreathe` | Growing breath effect |
| `Comet` | Comet with fading tail |
| `Sparkle` | Random sparkles |
| `Fire` | Fire/flame effect |
| `Scanner` | Back and forth scanner |
| `TheaterChase` | Theater marquee chase |
| `Twinkle` | Random twinkling |
| `Meteor` | Meteor rain effect |
| `Wave` | Wave pattern |
| `Pulse` | Pulsing effect |
| `Larson` | Larson scanner (Knight Rider style) |
| `Ripple` | Ripple effect |
| `Confetti` | Random confetti colors |
| `Lava` | Lava lamp effect |
| `Plasma` | Plasma effect |
| `Heartbeat` | Heartbeat pattern |
| `Strobe` | Short hard flashes in bursts of three, with a pause between bursts |
| `Wipe` | Fills along the zone, holds, then clears in the same direction |
| `Fireworks` | Rockets climb and burst into sparks that fall and fade |
| `Aurora` | Northern lights: bright rays that sway and shift toward purple |
| `Converge` | Two bars glide in from the ends, flash when they meet, and start over |
| `Starfield` | Stars stream out of the center as streaks. *Matrix only* |
| `Snake` | A snake that plays itself, chasing an apple. *Matrix only* |
| `DigitalRain` | Streams fall down the columns with bright heads and fading tails. *Matrix only* |
| `Drops` | Raindrops on a pond: rings start at random points and fade as they spread. *Matrix only* |
| `Monitor` | A heart monitor's trace sweeps across the matrix. *Matrix only* |
| `BouncingBalls` | Balls drop, bounce off the walls and each other, and slow down. *Matrix only* |

### Animation builder

The builder API follows this pattern:

1. Call `SetAnimation(animation)` with your chosen animation
2. Target a zone with `ForZone("left-climber")` or group with `ForGroup("climbers")`
3. Set color with `WithColor(color)`
4. Set timing with `WithDelay(delay)`
5. Optionally set `Reverse(bool)` for direction
6. Optionally call `RunOnce(true)` to play it once instead of looping
7. Send it with `Execute()`

```{tip}
In Java, a builder sends only on `Execute()`, so end each chain with it. In C++ and Python, `RunOnce(...)` sends too, so end a chain with either `RunOnce(...)` or `Execute()` (`execute()` in Python and the standalone C++ SDK), not both.
```

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java

```java
import org.wpilib.util.Color;
import org.wpilib.units.Units;
import com.lumynlabs.domain.led.Animation;

// Gold chase animation, 40 ms between frames, looping
cXAnimate.leds.SetAnimation(Animation.Chase)
    .ForZone("left-climber")
    .WithColor(new Color(0.78, 0.47, 0.06))  // Gold
    .WithDelay(Units.Milliseconds.of(40))
    .Reverse(false)
    .RunOnce(false)
    .Execute();

// Red chase on a group, reversed, runs once
cXAnimate.leds.SetAnimation(Animation.Chase)
    .ForGroup("climbers")
    .WithColor(new Color(1.0, 0, 0))
    .WithDelay(Units.Milliseconds.of(40))
    .Reverse(true)
    .RunOnce(true)
    .Execute();

cXAnimate.leds.SetAnimation(Animation.RainbowRoll)
    .ForZone("left-climber")
    .WithColor(new Color(1.0, 1.0, 1.0))  // Color tint
    .WithDelay(Units.Milliseconds.of(50))
    .Reverse(false)
    .RunOnce(false)
    .Execute();
```
:::
:::{tab-item} C++ (WPILib)
:sync: cpp

```cpp
#include <lumyn/device/ConnectorXAnimate.h>
#include <lumyn/led/Animation.h>
#include <wpi/util/Color.hpp>
#include <wpi/units/time.hpp>

using lumyn::led::Animation;

// Gold chase animation, 40 ms between frames, looping
m_animate.SetAnimation(Animation::Chase)
    .ForZone("left-climber")
    .WithColor(wpi::util::Color{200, 120, 15})
    .WithDelay(40_ms)
    .Reverse(false)
    .RunOnce(false);

// Red chase on a group, reversed, runs once
m_animate.SetAnimation(Animation::Chase)
    .ForGroup("climbers")
    .WithColor(wpi::util::Color{255, 0, 0})
    .WithDelay(40_ms)
    .Reverse(true)
    .RunOnce(true);

m_animate.SetAnimation(Animation::RainbowRoll)
    .ForZone("left-climber")
    .WithColor(wpi::util::Color{255, 255, 255})
    .WithDelay(50_ms)
    .Reverse(false)
    .RunOnce(false);
```
:::
:::{tab-item} Python
```python
from lumyn_sdk import Animation

# Gold chase animation, 40 ms between frames, looping
cx_animate.leds.set_animation(Animation.Chase) \
    .for_zone("left-climber") \
    .with_color((200, 120, 15)) \
    .with_delay(40) \
    .reverse(False) \
    .run_once(False)

# Red chase on a group, reversed, runs once
cx_animate.leds.set_animation(Animation.Chase) \
    .for_group("climbers") \
    .with_color((255, 0, 0)) \
    .with_delay(40) \
    .reverse(True) \
    .run_once(True)

cx_animate.leds.set_animation(Animation.RainbowRoll) \
    .for_zone("left-climber") \
    .with_color((255, 255, 255)) \
    .with_delay(50) \
    .reverse(False) \
    .run_once(False)
```
:::
:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorXAnimate.hpp>

// Gold chase animation, 40 ms between frames, looping
cx.SetAnimation(lumyn::led::Animation::Chase)
    .ForZone("left-climber")
    .WithColor({200, 120, 15})
    .WithDelay(40)
    .Reverse(false)
    .RunOnce(false);

// Red chase on a group, reversed, runs once
cx.SetAnimation(lumyn::led::Animation::Chase)
    .ForGroup("climbers")
    .WithColor({255, 0, 0})
    .WithDelay(40)
    .Reverse(true)
    .RunOnce(true);
```
:::
:::{tab-item} C
```c
lumyn_color_t gold = {200, 120, 15};
lumyn_SetAnimation(LUMYN_BASE_PTR(&cx), "left-climber",
    LUMYN_ANIMATION_CHASE, gold, 40, 0, 0);

lumyn_color_t red = {255, 0, 0};
lumyn_SetAnimation(LUMYN_BASE_PTR(&cx), "right-climber",
    LUMYN_ANIMATION_CHASE, red, 40, 1, 1);  // reversed, run once
```
:::
::::

## Animation sequences

Animation sequences are predefined patterns configured on the device (with Lumyn Studio or configuration files). They chain multiple animations together with timing. Each step in a sequence has its own animation type, color, delay, direction, and optional repeat count.

```{important}
Animation sequences **play once** and stop. They do not loop. After the last step completes, the zone goes idle. To replay a sequence, send the `SetAnimationSequence` command again.
```

```{note}
Starting a new animation with `SetAnimation` while a sequence is playing **cancels the sequence** and replaces it with the new animation.
```

### Play a sequence

::::{tab-set}
:::{tab-item} Java (WPILib)
```java
cXAnimate.leds.SetAnimationSequence("left-climber", "celebrate");

// Play on a group of zones
cXAnimate.leds.SetGroupAnimationSequence("climbers", "celebrate");
```
:::
:::{tab-item} C++ (WPILib)
```cpp
m_animate.SetAnimationSequence("left-climber", "celebrate");

// Play on a group of zones
m_animate.SetGroupAnimationSequence("climbers", "celebrate");
```
:::
:::{tab-item} Python
```python
cx_animate.leds.set_animation_sequence("left-climber", "celebrate")

# Play on a group of zones
cx_animate.leds.set_group_animation_sequence("climbers", "celebrate")
```
:::
:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
cx.SetAnimationSequence("left-climber", "celebrate");
cx.SetGroupAnimationSequence("climbers", "celebrate");
```
:::
:::{tab-item} C
```c
lumyn_SetAnimationSequence(LUMYN_BASE_PTR(&cx), "left-climber", "celebrate");
lumyn_SetGroupAnimationSequence(LUMYN_BASE_PTR(&cx), "climbers", "celebrate");
```
:::
::::

### Create sequences

Animation sequences are typically created in Lumyn Studio:

1. Open the **Animation sequences** tab
2. Click **Create sequence**
3. Add steps with animations, colors, delays, and repeat counts
4. Use the preview to visualize the sequence
5. Save and export to your device

See [Animation sequences](../user-guide/animation-sequences) in the Lumyn Studio guide for details.
