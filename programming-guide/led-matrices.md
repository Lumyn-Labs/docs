---
hide-toc: true
---

# LED matrices

Display text and image sequences on LED matrix zones.

## Display text

Use the text builder API to show scrolling or static text on matrix zones.

```{image} ../assets/whats-new/matrix-updown.gif
:alt: Matrix text scrolling up and down in Lumyn Studio LED Commander
```

### Basic scrolling text

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import org.wpilib.util.Color;
import org.wpilib.units.Units;
import com.lumynlabs.domain.led.MatrixTextScrollDirection;

// Scrolling text with white color, scrolling left
cXAnimate.leds.SetText("Hello World!")
    .ForZone("front-matrix")
    .WithColor(new Color(1.0, 1.0, 1.0))
    .WithDirection(MatrixTextScrollDirection.Left)
    .WithDelay(Units.Milliseconds.of(300))
    .RunOnce(false)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
#include <lumyn/device/ConnectorXAnimate.h>
#include <wpi/util/Color.hpp>
#include <wpi/units/time.hpp>

using Dir = lumyn::led::MatrixTextScrollDirection;

// Scrolling text with white color, scrolling left
m_animate.SetText("Hello World!")
    .ForZone("front-matrix")
    .WithColor(wpi::util::Color{1.0, 1.0, 1.0})
    .WithDirection(Dir::LEFT)
    .WithDelay(300_ms)
    .RunOnce(false);
```
:::

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import MatrixTextScrollDirection

# Scrolling text with white color, scrolling left
cx_animate.leds.set_text("Hello World!") \
    .for_zone("front-matrix") \
    .with_color((255, 255, 255)) \
    .with_direction(MatrixTextScrollDirection.LEFT) \
    .with_delay(300) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorXAnimate.hpp>

cx.SetText("Hello World!")
    .ForZone("front-matrix")
    .WithColor({255, 255, 255})
    .WithDirection(LUMYN_MATRIX_TEXT_SCROLL_LEFT)
    .WithDelay(300)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c
```c
lumyn_color_t white = {255, 255, 255};
lumyn_SetText(LUMYN_BASE_PTR(&cx), "front-matrix", "Hello World!",
    white, LUMYN_MATRIX_TEXT_SCROLL_LEFT, 300, 0);
```
:::
::::

### Text on groups

Display the same text across multiple matrix zones:

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
cXAnimate.leds.SetText("GO TEAM!")
    .ForGroup("matrices")
    .WithColor(new Color(1.0, 1.0, 0))
    .WithDirection(MatrixTextScrollDirection.Right)
    .WithDelay(Units.Milliseconds.of(500))
    .RunOnce(false)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
m_animate.SetText("GO TEAM!")
    .ForGroup("matrices")
    .WithColor(wpi::util::Color{1.0, 1.0, 0.0})
    .WithDirection(lumyn::led::MatrixTextScrollDirection::RIGHT)
    .WithDelay(500_ms)
    .RunOnce(false);
```
:::

:::{tab-item} Python
:sync: python
```python
cx_animate.leds.set_text("GO TEAM!") \
    .for_group("matrices") \
    .with_color((255, 255, 0)) \
    .with_direction(MatrixTextScrollDirection.RIGHT) \
    .with_delay(500) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
cx.SetText("GO TEAM!")
    .ForGroup("matrices")
    .WithColor({255, 255, 0})
    .WithDirection(LUMYN_MATRIX_TEXT_SCROLL_RIGHT)
    .WithDelay(500)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c
```c
lumyn_color_t yellow = {255, 255, 0};
lumyn_SetGroupText(LUMYN_BASE_PTR(&cx), "matrices", "GO TEAM!",
    yellow, LUMYN_MATRIX_TEXT_SCROLL_RIGHT, 500, false);
```
:::
::::

## Fonts, backgrounds, and alignment

### Available fonts

In Java, font names are PascalCase (`Builtin`, `TomThumb`, `FreeSans9`, and so on). In C++ and Python, they are `SCREAMING_SNAKE_CASE` as listed below.

| Category | Fonts | Best for |
|----------|-------|----------|
| Tiny (3-6px) | `BUILTIN`, `TINY_3X3`, `PICOPIXEL`, `TOM_THUMB`, `ORG_01` | 8x8 matrices |
| Small (9pt) | `FREE_MONO_9`, `FREE_MONO_BOLD_9`, `FREE_SANS_9`, `FREE_SANS_BOLD_9`, `FREE_SERIF_9`, `FREE_SERIF_BOLD_9` | 16x16 to 32x32 |
| Medium (12pt) | `FREE_MONO_12`, `FREE_MONO_BOLD_12`, `FREE_SANS_12`, `FREE_SANS_BOLD_12`, `FREE_SERIF_12`, `FREE_SERIF_BOLD_12` | 32x32+ |
| Large (18pt) | `FREE_MONO_18`, `FREE_MONO_BOLD_18`, `FREE_SANS_18`, `FREE_SANS_BOLD_18`, `FREE_SERIF_18`, `FREE_SERIF_BOLD_18` | Large displays |
| XL (24pt) | `FREE_MONO_24`, `FREE_MONO_BOLD_24`, `FREE_SANS_24`, `FREE_SANS_BOLD_24`, `FREE_SERIF_24`, `FREE_SERIF_BOLD_24` | Very large displays |

### Text builder options

| Method | Description |
|--------|-------------|
| `ForZone(zoneId)` | Target a single zone |
| `ForGroup(groupId)` | Target multiple zones |
| `WithColor(color)` | Text foreground color |
| `WithFont(font)` | Font selection |
| `WithBackgroundColor(color)` | Background color |
| `WithDelay(delay)` | Scroll speed |
| `WithDirection(dir)` | Scroll direction: `Left`, `Right`, `Up`, or `Down` in Java (`LEFT`, `RIGHT`, `UP`, `DOWN` in C++). `Up` and `Down` need firmware 4.5 or later, and place the text across the matrix by its alignment |
| `WithShowBackground(bool)` | Enable background rendering |
| `WithSmoothScroll(bool)` | Pixel-by-pixel scrolling. `Up` and `Down` always move a pixel at a time |
| `WithPingPong(bool)` | Bounce back and forth |
| `WithNoScroll(bool)` | Static text (use alignment) |
| `WithAlign(align)` | Text alignment: `Left`, `Center`, `Right` in Java (`LEFT`, `CENTER`, `RIGHT` in C++), for static text and text scrolling up or down |
| `WithYOffset(offset)` | Vertical offset |
| `RunOnce(bool)` | Run once or loop |
| `Execute()` | Send the command to the board (required at the end of every Java builder chain) |

In C, and in C++ on a computer, the directions are `CONNECTORX_MATRIX_TEXT_SCROLL_DIRECTION_LEFT`, `_RIGHT`, `_UP` and `_DOWN`. `LUMYN_MATRIX_TEXT_SCROLL_LEFT` and `LUMYN_MATRIX_TEXT_SCROLL_RIGHT`, the names from SDK 4.2, still work.

### Custom font and background

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import com.lumynlabs.domain.led.MatrixTextFont;

// Custom font with background color
cXAnimate.leds.SetText("Team 9993")
    .ForZone("front-matrix")
    .WithColor(new Color(1.0, 1.0, 0))
    .WithBackgroundColor(new Color(0, 0, 0.25))
    .WithShowBackground(true)
    .WithFont(MatrixTextFont.FreeSans9)
    .WithSmoothScroll(true)
    .WithDelay(Units.Milliseconds.of(40))
    .RunOnce(false)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
using Font = lumyn::led::MatrixTextFont;

m_animate.SetText("Team 9993")
    .ForZone("front-matrix")
    .WithColor(wpi::util::Color{1.0, 1.0, 0.0})
    .WithBackgroundColor(wpi::util::Color{0.0, 0.0, 0.25})
    .WithShowBackground(true)
    .WithFont(Font::FREE_SANS_9)
    .WithSmoothScroll(true)
    .WithDelay(40_ms)
    .RunOnce(false);
```
:::

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import MatrixTextFont, MatrixTextAlign

cx_animate.leds.set_text("Team 9993") \
    .for_zone("front-matrix") \
    .with_color((255, 255, 0)) \
    .with_background_color((0, 0, 64)) \
    .show_background(True) \
    .with_font(MatrixTextFont.FREE_SANS_9) \
    .smooth_scroll(True) \
    .with_delay(40) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
cx.SetText("Team 9993")
    .ForZone("front-matrix")
    .WithColor({255, 255, 0})
    .WithBackgroundColor({0, 0, 64})
    .ShowBackground(true)
    .WithFont(LUMYN_MATRIX_TEXT_FONT_FREE_SANS_9)
    .SmoothScroll(true)
    .WithDelay(40)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c
```c
lumyn_matrix_text_flags_t flags = {0};
flags.showBackground = 1;
flags.smoothScroll = 1;

lumyn_SetTextAdvanced(
    LUMYN_BASE_PTR(&cx), "front-matrix", "Team 9993", (lumyn_color_t){255, 255, 0},
    LUMYN_MATRIX_TEXT_SCROLL_LEFT, 40, false,
    (lumyn_color_t){0, 0, 64},
    LUMYN_MATRIX_TEXT_FONT_FREE_SANS_9,
    LUMYN_MATRIX_TEXT_ALIGN_LEFT,
    flags, 0);
```
:::
::::

### Static centered text

For non-scrolling text with alignment:

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import com.lumynlabs.domain.led.MatrixTextFont;
import com.lumynlabs.domain.led.MatrixTextAlign;

cXAnimate.leds.SetText("READY")
    .ForZone("front-matrix")
    .WithColor(new Color(0, 1.0, 0))
    .WithNoScroll(true)
    .WithAlign(MatrixTextAlign.Center)
    .WithFont(MatrixTextFont.TomThumb)
    .RunOnce(false)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
using Font = lumyn::led::MatrixTextFont;
using Align = lumyn::led::MatrixTextAlign;

m_animate.SetText("READY")
    .ForZone("front-matrix")
    .WithColor(wpi::util::Color{0.0, 1.0, 0.0})
    .WithNoScroll(true)
    .WithAlign(Align::CENTER)
    .WithFont(Font::TOM_THUMB)
    .RunOnce(false);
```
:::

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import MatrixTextFont, MatrixTextAlign

cx_animate.leds.set_text("READY") \
    .for_zone("front-matrix") \
    .with_color((0, 255, 0)) \
    .no_scroll(True) \
    .with_align(MatrixTextAlign.CENTER) \
    .with_font(MatrixTextFont.TOM_THUMB) \
    .run_once(False)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
cx.SetText("READY")
    .ForZone("front-matrix")
    .WithColor({0, 255, 0})
    .NoScroll(true)
    .WithAlign(LUMYN_MATRIX_TEXT_ALIGN_CENTER)
    .WithFont(LUMYN_MATRIX_TEXT_FONT_TOM_THUMB)
    .RunOnce(false);
```
:::

:::{tab-item} C
:sync: c
```c
lumyn_matrix_text_flags_t flags = {0};
flags.noScroll = 1;

lumyn_SetTextAdvanced(
    LUMYN_BASE_PTR(&cx), "front-matrix", "READY", (lumyn_color_t){0, 255, 0},
    LUMYN_MATRIX_TEXT_SCROLL_LEFT, 50, false,
    (lumyn_color_t){0, 0, 0},
    LUMYN_MATRIX_TEXT_FONT_TOM_THUMB,
    LUMYN_MATRIX_TEXT_ALIGN_CENTER,
    flags, 0);
```
:::
::::

## Image sequences

Play an image sequence from Lumyn Studio on a matrix zone. Lumyn Studio sends each image sequence to the board as a Lumyn animation (`.lla` file), one for each matrix size it plays on, and your code plays it with `SetLumynAnimation`. Lumyn Studio sends image sequences to boards with firmware 4.5 or later.

The ID is the image sequence's ID and the size it plays at, width by height: `robot-eyes_32x8` plays on a 32 × 8 matrix. It's the `id` of its entry in the configuration's `animations` list.

### Play an image sequence

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
// Loop "robot-eyes" on one matrix
cXAnimate.leds.SetLumynAnimation("robot-eyes_32x8")
    .ForZone("front-matrix")
    .RunOnce(false)
    .Execute();

// Play it once on every matrix in a group
cXAnimate.leds.SetLumynAnimation("robot-eyes_32x8")
    .ForGroup("matrices")
    .RunOnce(true)
    .Execute();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
// Loop "robot-eyes" on one matrix
m_animate.SetLumynAnimation("robot-eyes_32x8")
    .ForZone("front-matrix")
    .RunOnce(false);

// Play it once on every matrix in a group
m_animate.SetLumynAnimation("robot-eyes_32x8")
    .ForGroup("matrices")
    .RunOnce(true);
```
:::

:::{tab-item} Python
:sync: python
```python
# Loop "robot-eyes" on one matrix
cx_animate.leds.set_lumyn_animation("robot-eyes_32x8") \
    .for_zone("front-matrix") \
    .run_once(False)

# Play it once on every matrix in a group
cx_animate.leds.set_lumyn_animation("robot-eyes_32x8") \
    .for_group("matrices") \
    .run_once(True)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorXAnimate.hpp>

cx.SetLumynAnimation("robot-eyes_32x8")
    .ForZone("front-matrix")
    .RunOnce(false);

cx.SetLumynAnimation("robot-eyes_32x8")
    .ForGroup("matrices")
    .RunOnce(true);
```
:::

:::{tab-item} C
:sync: c
```c
lumyn_SetLumynAnimation(LUMYN_BASE_PTR(&cx), "front-matrix", "robot-eyes_32x8", false);

lumyn_SetGroupLumynAnimation(LUMYN_BASE_PTR(&cx), "matrices", "robot-eyes_32x8", true);
```
:::
::::

### Lumyn animation builder options

| Method | Description |
|--------|-------------|
| `ForZone(zoneId)` | Target a single zone |
| `ForGroup(groupId)` | Target multiple zones |
| `RunOnce(bool)` | Play once (`true`) or loop (`false`) |
| `Execute()` | Send the command to the board (required at the end of every Java builder chain) |

The animation's size must match the zone's columns and rows. A Lumyn animation keeps its own colors, so there's no color tint.

### Create image sequences

Image sequences are created in Lumyn Studio:

1. Open the **Image sequences** tab
2. Click **Create sequence**
3. Import images, animated GIFs, or draw directly
4. Configure frame timing
5. Export to your device

See [Image sequences](../user-guide/image-sequences-matrix) in the Lumyn Studio guide.

### File locations

**Hardware**: Lumyn Studio puts each `.lla` file in the `animations` folder at the root of the microSD card when you upload the configuration. If you copy an exported configuration by hand, copy its `animations` folder too.

**Simulation (WPILib)**: For `"path": "/animations/heart.lla"`, the simulator checks `src/main/deploy/animations/heart.lla` first, then `src/main/deploy/connectorx/animations/heart.lla`. The [Java and C++ examples](https://github.com/Lumyn-Labs/Examples) use the second location so you can copy the contents of `connectorx` to the root of the board’s microSD card.

The examples load `src/main/deploy/lumyn_config.json` automatically in simulation. On hardware, back up the card first and copy that file to its root as `config.json`. The spinning heart needs a 16×16 matrix. Set the [orientation](../config-reference.md#matrix-orientation) to match your first LED and the order of your rows or columns.

### Bitmap sequences are deprecated

Earlier versions of Lumyn Studio sent image sequences as bitmap sequences, folders of numbered BMP files, which `SetImageSequence` plays. Bitmap sequences and `SetImageSequence` are deprecated, and a future firmware release will remove them.

On firmware 4.5 or later, `SetImageSequence` plays the matching `.lla` file without a color tint if the board has one. Otherwise, it plays the existing bitmap sequence. Use `SetLumynAnimation` in new code.

To switch, replace each call and drop `WithColor` and `SetColor`:

| Language | Deprecated | Use |
|---|---|---|
| Java | `SetImageSequence(id)` | `SetLumynAnimation(id)` |
| C++ | `SetImageSequence(id)` | `SetLumynAnimation(id)` |
| Python | `set_image_sequence(id)` | `set_lumyn_animation(id)` |
| C | `lumyn_SetImageSequence`, `lumyn_SetGroupImageSequence` | `lumyn_SetLumynAnimation`, `lumyn_SetGroupLumynAnimation` |

In simulation, bitmap sequences load from `deploy/connectorx/<sequenceId>/`, then `deploy/<sequenceId>/`, and static bitmaps from `deploy/<path>`, then `deploy/connectorx/<path>`.

## Matrix zone configuration

Matrix zones are configured in Lumyn Studio with:

- **Rows** and **Columns**: the matrix size, such as 16 by 16 or 8 by 32.
- **Orientation**: how the LEDs are wired: the corner of the first LED, whether they run along rows or columns, and whether each line runs the same way or alternates.
- **Brightness**: an optional brightness for the zone.

The orientation lets text and images display the right way up however the LEDs are wired. The [Configuration file reference](../config-reference.md#matrix-orientation) shows the LED order for each setting.
