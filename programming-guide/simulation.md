---
hide-toc: true
---

# Simulation

Test your LED code on your computer, without a board, in WPILib's desktop simulator. It shows your LED strips and matrices as your code runs.

```{note}
Simulation requires the Java/C++ WPILib vendordep. Python and standalone C/C++ SDKs do not support simulation.
```

## Quick start

### 1. Load the configuration when the robot program starts

In your `Robot` constructor, connect and apply the configuration from your project's `deploy` folder:

::::{tab-set}
:sync-group: language

:::{tab-item} Java
:sync: java

```java
m_cx.Connect(USBPort.kUSB1);
m_cx.LoadConfigurationFromDeploy().ifPresent(m_cx::ApplyConfiguration);
```
:::

:::{tab-item} C++
:sync: cpp

```cpp
m_cx.Connect(lumyn::connection::USBPort::kUSB1);
if (auto cfg = m_cx.LoadConfigurationFromDeploy()) {
    m_cx.ApplyConfiguration(*cfg);
}
```
:::
::::

When you run the simulation GUI, the **ConnectorX Simulation** window shows your LED zones.

Each board your robot code connects to is simulated on its own, with its own LEDs, module readings, and saved configuration. With more than one, pick the board to show at the top of the window. Two boards of the same kind are named by their port, such as "ConnectorX Animate (USB 1)".

## Simulator tabs

| Tab | Purpose |
| --- | ------- |
| **LEDs** | Your strips and matrices as your code drives them. Send a color or an animation to a zone to try it. |
| **Modules** | Type in a module's readings and send them to your robot code. |
| **Device** | Restart the board, or report an error event to your robot code. |

Turn on **Send on change** to send each change as you make it.

## Send module readings

Test sensor-driven logic without hardware:

1. Open the **Modules** tab.
2. Type the readings into your module's fields, such as a distance sensor's distance.
3. Select **Send**. Your robot code gets the readings as it would from the board.

## Image sequences

The **LEDs** tab names the image sequence each zone plays. The simulator doesn't draw an image sequence's frames yet.

## Troubleshooting

| Problem | Solution |
| ------- | -------- |
| No zones visible | Call `ApplyConfiguration()` in the `Robot` constructor |
| Modules tab empty | Add the modules to your configuration |
