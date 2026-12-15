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

When you run the simulation GUI, a window titled with the selected board's name (such as **ConnectorX** or **ConnectorX Animate**) shows your LED zones.

```{image} ../assets/whats-new/simgui.gif
:alt: WPILib SimGUI drawing a matrix animation
```

Each board your robot code connects to is simulated on its own, with its own LEDs, module readings, and saved configuration (stored by default under `lumyn-sim/<product>-<port>/config.json`, or a custom path passed to `SetSimConfigPath(...)`). With more than one, pick the board to show at the top of the window. Two boards of the same kind are named by their port, such as "ConnectorX Animate (USB 1)".

## Simulator tabs

| Tab | Purpose |
| --- | ------- |
| **LEDs** | Your strips and matrices as your code drives them. Send a color or an animation to a zone to try it. |
| **Modules** | Type in a module's readings and send them to your robot code. |
| **Device** | Restart the board, or report an error event to your robot code. |

**Send on change** starts on, so edits are sent as you make them. Turn it off if you want to edit several fields and send them together.

## Send module readings

Test sensor-driven logic without hardware:

1. Open the **Modules** tab.
2. Type the readings into your module's fields, such as a distance sensor's distance. With **Send on change** on (the default), your robot code gets each change immediately.
3. If you turned **Send on change** off, select **Send** to push the updated readings to your robot code.

In Java, call `board.modules.InjectModuleData("lidar", new byte[] {1, 10, 0})` to simulate a valid 10 mm reading from a VL53L1X module named `lidar`. Connect the simulated board first and include the module in its configuration. Only that board receives the reading, even if another board has a module with the same ID.

If you used `SimModules.Inject` in alpha 2, choose the board instance and drop the numeric ID. In C++, use `board.InjectModuleData("lidar", {1, 10, 0})`.

## Image sequences

The **LEDs** tab names the image sequence each zone plays. The simulator doesn't draw an image sequence's frames yet.

## Troubleshooting

| Problem | Solution |
| ------- | -------- |
| No zones visible | Call `ApplyConfiguration()` in the `Robot` constructor |
| Modules tab empty | Add the modules to your configuration |
