---
hide-toc: true
---

# Getting started with the WPILib vendordep

Use LumynLabs 2027.1.0-beta-1 with WPILib 2027.1-1.0-beta on Systemcore. If your team still uses WPILib Alpha 8, keep LumynLabs 2027.0.0-alpha-3 until you upgrade. For a roboRIO, use the 2026 vendordep with firmware 4.0.2 or later.

## Upgrade from Alpha 8

1. [Import your robot project into WPILib Beta 1](https://docs.wpilib.org/en/latest/docs/software/vscode-overview/importing-gradle-project.html).
2. Replace `vendordeps/LumynLabs.json` with [the beta vendordep](https://packages.lumynlabs.com/LumynLabs.json).
3. Rename the methods that run when a robot mode starts or ends. For example, change `teleopInit()` to `teleopStart()` and `teleopExit()` to `teleopEnd()` in Java. In C++, use `TeleopStart()` and `TeleopEnd()`.
4. If your code uses `UARTPort`, remove its import or header and connect over USB. The examples below show how to connect to the first board.

## What you need

- WPILib 2027.1-1.0-beta and the WPILib extension for VS Code
- A Java or C++ robot project with GradleRIO 2027.1-1.0-beta. Java projects use Java 25.
- A Systemcore controller with the 2027.1.0-beta image and a computer running FIRST Driver Station 2027.1.0-beta
- A ConnectorX or ConnectorX Animate and a USB data cable

Check the GradleRIO version in your project's `build.gradle`.

```groovy
plugins {
    id "org.wpilib.GradleRIO" version "2027.1-1.0-beta"
}
```

## Installation

### Install from the vendordep URL

1. Open your robot project in VS Code. Press `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS).
2. Type `Manage Vendor Libraries` and select it.
3. Choose **Install new libraries (online)**.
4. Paste the vendordep URL and press Enter.

   ```text
   https://packages.lumynlabs.com/LumynLabs.json
   ```

5. Build your project.

### Install from the WPILib dependency list

1. Open your robot project in VS Code.
2. Click the WPILib icon in the sidebar.
3. Find **LumynLabs** under **Available Dependencies**. If the beta isn’t listed, use the vendordep URL above.
4. Click **Install**.

To update later, open this list and click **To Latest**.

## Your first program

::::{tab-set}
:::{tab-item} Java
```java
package frc.robot;

import org.wpilib.framework.TimedRobot;
import org.wpilib.util.Color;
import org.wpilib.util.Color8Bit;
import org.wpilib.units.Units;

import com.lumynlabs.devices.ConnectorXAnimate;
import com.lumynlabs.connection.usb.USBPort;
import com.lumynlabs.domain.led.Animation;

public class Robot extends TimedRobot {
    private ConnectorXAnimate m_leds = new ConnectorXAnimate();

    public Robot() {
        // Starts connecting in the background; check IsConnected() for board status
        m_leds.Connect(USBPort.kUSB1);
    }

    @Override
    public void teleopStart() {
        m_leds.leds.SetAnimation(Animation.Fill)
            .ForZone("left-climber")
            .WithColor(new Color(new Color8Bit(0, 255, 0)))
            .WithDelay(Units.Milliseconds.of(0))
            .RunOnce(false)
            .Execute();
    }

    @Override
    public void autonomousStart() {
        m_leds.leds.SetAnimation(Animation.RainbowRoll)
            .ForZone("left-climber")
            .WithColor(new Color(new Color8Bit(255, 255, 255)))
            .WithDelay(Units.Milliseconds.of(50))
            .Reverse(false)
            .RunOnce(false)
            .Execute();
    }
}
```
:::
:::{tab-item} C++
```cpp
// Robot.h
#pragma once

#include <wpi/framework/TimedRobot.hpp>
#include <lumyn/device/ConnectorXAnimate.h>

class Robot : public wpi::TimedRobot {
public:
    Robot();
    void TeleopStart() override;
    void AutonomousStart() override;

private:
    lumyn::device::ConnectorXAnimate m_leds;
};
```

```cpp
// Robot.cpp
#include "Robot.h"
#include <lumyn/connection/USBPort.h>
#include <lumyn/led/Animation.h>
#include <wpi/util/Color8Bit.hpp>
#include <wpi/units/time.hpp>
#include <iostream>

using lumyn::led::Animation;

Robot::Robot() {
    // Starts connecting in the background; check IsConnected() for board status
    m_leds.Connect(lumyn::connection::USBPort::kUSB1);
}

void Robot::TeleopStart() {
    m_leds.SetAnimation(Animation::Fill)
        .ForZone("left-climber")
        .WithColor(wpi::util::Color{0, 255, 0})
        .WithDelay(0_ms)
        .RunOnce(false);
}

void Robot::AutonomousStart() {
    m_leds.SetAnimation(Animation::RainbowRoll)
        .ForZone("left-climber")
        .WithColor(wpi::util::Color{255, 255, 255})
        .WithDelay(50_ms)
        .Reverse(false)
        .RunOnce(false);
}
```
:::
::::

## Zones, groups, and ports

### Zones and groups

Zones are named sections of your LED strips/matrices configured in Lumyn Studio. Groups let you control multiple zones together.

::::{tab-set}
:::{tab-item} Java
```java
// Change the color of the currently running animation on a zone
m_leds.leds.SetColor("left-climber", new Color(new Color8Bit(255, 0, 0)));

// Change the color on a group of zones
m_leds.leds.SetGroupColor("climbers", new Color(new Color8Bit(0, 255, 0)));
```
:::
:::{tab-item} C++
```cpp
// Change the color of the currently running animation on a zone
m_leds.SetColor("left-climber", wpi::util::Color{255, 0, 0});

// Change the color on a group of zones
m_leds.SetGroupColor("climbers", wpi::util::Color{0, 255, 0});
```
:::
::::

### Connection ports

On Systemcore, connect over USB with the `USBPort` enum, `USBPort.kUSB1` or `USBPort.kUSB2` (`USBPort::kUSB1` or `USBPort::kUSB2` in C++):

- With one board plugged in, `kUSB1` and `kUSB2` both find it.
- With two boards plugged in, each device object takes a board of its own type: a `ConnectorXAnimate` object opens the ConnectorX Animate, and a `ConnectorX` object opens the ConnectorX. When two boards are the same type, `kUSB1` and `kUSB2` follow the order of the Systemcore USB ports they are plugged into.
- A board can be open in only one device object at a time.

## Next steps

Now that you're connected, explore what you can do:

- [Connecting to devices](connecting-to-devices) - USB ports and event handling
- [LED strip animations](led-animations) - Colors, animations, and sequences
- [LED matrices](led-matrices) - Text and image display
- [DirectLED](directled) - Per-pixel control with WPILib LEDPattern
- [Modules and sensors](modules-and-sensors) - Sensor data callbacks (ConnectorX Animate supports I2C modules only)
- [Device configuration](device-configuration) - Load and apply configurations
- [Simulation](simulation) - Test in the WPILib simulator
