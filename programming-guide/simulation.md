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
:alt: The WPILib 2027 simulator: the command bar changes an animation and its color live, the board menu switches to a second board, and a distance reading sent from the Modules tab makes robot code play a smiley image sequence
```

Each board your robot code connects to is simulated on its own, with its own LEDs, module readings, and saved configuration (stored by default under `lumyn-sim/<product>-<port>/config.json`, or a custom path passed to `SetSimConfigPath(...)`). With more than one, pick the board to show at the top of the window. Two boards of the same kind are named by their port, such as "ConnectorX Animate (USB 1)".

### See how robot code responds

In this demo, the driver sends text to the front matrix and changes a distance reading in **Modules**. The robot code sees a game piece and flashes the bumpers orange. Holding the shoot button turns the LEDs into a speed gauge. When the shooter reaches speed, the matrix shows **GO**.

```{image} ../assets/whats-new/simgui-robot.gif
:alt: The driver sends HELLO! to the matrix, simulates a game piece, then holds Z as the shooter approaches 4,000 RPM and the LEDs turn green.
```

## Simulator tabs

| Tab | Purpose |
| --- | ------- |
| **LEDs** | Your strips and matrices as your code drives them. Send a color or an animation to a zone to try it. |
| **Modules** | Type in a module's readings and send them to your robot code. |
| **Device** | Restart the board, or report an error event to your robot code. |

**Send on change** starts on. When you type a module reading, press Enter or leave the field to send the complete number. The arrow buttons send each step immediately. Turn it off if you want to edit several fields and send them together.

## Send module readings

Test sensor-driven logic without hardware:

1. Open the **Modules** tab.
2. Type the readings into your module's fields, such as a distance sensor's distance. With **Send on change** on (the default), press Enter or leave the field to send the reading.
3. If you turned **Send on change** off, select **Send** to push the updated readings to your robot code.

In Java, call `board.modules.InjectModuleData("lidar", new byte[] {1, 10, 0})` to simulate a valid 10 mm reading from a VL53L1X module named `lidar`. Connect the simulated board first and include the module in its configuration. Only that board receives the reading, even if another board has a module with the same ID.

If you used `SimModules.Inject` in alpha 2, choose the board instance and drop the numeric ID. In C++, use `board.InjectModuleData("lidar", {1, 10, 0})`.

## Image sequences

The simulator plays image sequences (`.lla` files) in zones and groups at the file's frame rate, once or looping, as `SetLumynAnimation` asks. The **LEDs** tab names the image sequence each zone plays. Put each `.lla` file in your robot project's deploy folder at the path your configuration gives it. See [Create image sequences](led-matrices.md#create-image-sequences) for the locations the simulator checks.

The simulator draws a file's colors as they are. A board adds about 12% green to offset its LEDs' color correction, so a screen and a matrix can look slightly different.

## Troubleshooting

| Problem | Solution |
| ------- | -------- |
| No zones visible | Call `ApplyConfiguration()` in the `Robot` constructor |
| Modules tab empty | Add the modules to your configuration |
