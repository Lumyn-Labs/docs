---
hide-toc: true
---

# Device configuration

Load, build, and apply device configurations programmatically.

Device configurations define your LED channels, zones, groups, and modules. You can:

- Load configurations from JSON files
- Build configurations programmatically with ConfigBuilder
- Request the current configuration from a connected device
- Apply configurations to hardware or simulation

## Load a configuration from a file

Load a JSON configuration from your project's deploy directory (WPILib) or any file path (Python).

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import com.lumynlabs.domain.config.LumynDeviceConfig;
import java.util.Optional;

// Load from deploy/lumyn_config.json (default filename)
Optional<LumynDeviceConfig> cfg = mCx.LoadConfigurationFromDeploy();
cfg.ifPresent(mCx::ApplyConfiguration);

// Load from a custom filename in deploy/
Optional<LumynDeviceConfig> customCfg = mCx.LoadConfigurationFromDeploy("my_config.json");
customCfg.ifPresent(mCx::ApplyConfiguration);
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
#include <lumyn/device/ConnectorX.h>
#include <lumyn/configuration/Configuration.h>

// Load from deploy/lumyn_config.json
auto config = m_cx.LoadConfigurationFromDeploy();
if (config) {
    m_cx.ApplyConfiguration(*config);
}

// Load from a custom filename
auto customConfig = m_cx.LoadConfigurationFromDeploy("my_config.json");
if (customConfig) {
    m_cx.ApplyConfiguration(*customConfig);
}
```
:::

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import ConnectorX

cx = ConnectorX()
cx.connect("COM3")

# Apply a configuration from a file. This returns at once; wait() waits until the board runs it.
result = cx.load_configuration_from_file("my_config.json")
if not result.wait():
    print(f"Configuration not applied: {result.reason_text}")

# Or apply one from a JSON string
with open("my_config.json") as f:
    result = cx.apply_configuration_json(f.read())
result.wait()
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <cstdio>
#include <lumyn/cpp/connectorXVariant/ConnectorX.hpp>

lumyn::device::ConnectorX cx;
cx.Connect("/dev/ttyACM0");

// Apply a configuration from any JSON file. This returns at once; Wait waits until the board runs it.
lumyn::ConfigResult result = cx.LoadConfigurationFromFile("my_config.json");
if (!result.Wait(std::chrono::minutes(1)) || !result.Succeeded())
  std::printf("Configuration not applied: %s\n", result.GetReasonText());
```
:::

:::{tab-item} C
:sync: c
```c
#include <lumyn/c/lumyn_device.h>
#include <lumyn/c/lumyn_config.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Pass &cx.base (or &cx_animate.base for ConnectorX Animate) to config functions
FILE* f = fopen("my_config.json", "rb");
fseek(f, 0, SEEK_END);
long len = ftell(f);
rewind(f);

char* config_json = (char*)malloc((size_t)len + 1);
fread(config_json, 1, (size_t)len, f);
config_json[len] = '\0';
fclose(f);

lumyn_ApplyConfig(&cx.base, config_json, (size_t)len);
free(config_json);
```
:::
::::

## Build with ConfigBuilder

In Java, import `com.lumynlabs.domain.config.ConfigBuilder` and replace `LumynDeviceConfig.Builder()` with `new ConfigBuilder()`. The chain still ends with `.Build()` and returns a `LumynDeviceConfig`.

If your 2026 code names a nested builder type, use the type under `ConfigBuilder` instead. For example, `LumynDeviceConfig.ChannelBuilder` becomes `ConfigBuilder.ChannelBuilder` and `LumynDeviceConfig.StepBuilder` becomes `ConfigBuilder.SequenceBuilder.StepBuilder`. For I2C, change `SetI2CAddress` to `SetI2cAddress`. Omit `WithMd5` because configurations no longer carry a checksum.

### Basic configuration

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
import com.lumynlabs.domain.config.ConfigBuilder;
import com.lumynlabs.domain.config.LumynDeviceConfig;
import com.lumynlabs.domain.config.NetworkType;

ConfigBuilder builder = new ConfigBuilder();
LumynDeviceConfig cfg = builder
    .ForTeam("9993")
    .SetNetworkType(NetworkType.USB)
    .AddChannel(1, "climbers", 120)  // Channel 1, name, total LEDs
        .AddStripZone("left-climber", 60)       // Zone name, LED count
        .AddStripZone("right-climber", 60)
        .EndChannel()
    .Build();

mCx.ApplyConfiguration(cfg);
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
#include <lumyn/device/ConnectorX.h>
#include <lumyn/configuration/ConfigBuilder.h>

lumyn::config::ConfigBuilder builder;
auto cfg = builder
    .ForTeam("9993")
    .SetNetworkType(lumyn::config::NetworkType::USB)
    .AddChannel(1, "climbers", 120)
        .AddStripZone("left-climber", 60)
        .AddStripZone("right-climber", 60)
        .EndChannel()
    .Build();

m_cx.ApplyConfiguration(cfg);
```
:::

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import ConfigBuilder, NetworkType, SerializeConfigToJson

config = ConfigBuilder() \
    .ForTeam("9993") \
    .SetNetworkType(NetworkType.USB) \
    .AddChannel(1, "climbers", 120) \
        .AddStripZone("left-climber", 60, False) \
        .AddStripZone("right-climber", 60, False) \
        .EndChannel() \
    .Build()

result = cx.apply_configuration_json(SerializeConfigToJson(config))
result.wait(10.0)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorX.hpp>

std::string config_json = R"({
    "team": "9999",
    "network": {"mode": "USB"},
    "channels": {
        "1": {
            "id": "1",
            "length": 144,
            "brightness": 255,
            "zones": [{
                "id": "main",
                "type": "strip",
                "length": 144,
                "brightness": 100
            }]
        }
    }
})";

lumyn::device::ConnectorX cx;
cx.Connect("/dev/ttyACM0");
auto result = cx.ApplyConfigurationJson(config_json);
result.Wait(std::chrono::seconds(10));
```
:::

:::{tab-item} C
:sync: c
```c
#include <lumyn/c/lumyn_device.h>
#include <lumyn/c/lumyn_config.h>
#include <string.h>

const char* config_json =
    "{"
      "\"team\":\"9999\","
      "\"network\":{\"mode\":\"USB\"},"
      "\"channels\":{"
        "\"1\":{"
          "\"id\":\"1\","
          "\"length\":144,"
          "\"brightness\":255,"
          "\"zones\":[{"
            "\"id\":\"main\","
            "\"type\":\"strip\","
            "\"length\":144,"
            "\"brightness\":100"
          "}]"
        "}"
      "}"
    "}";

lumyn_ApplyConfig(&cx.base, config_json, strlen(config_json));
```
:::
::::

### With matrix zones

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
LumynDeviceConfig cfg = builder
    .ForTeam("9993")
    .SetNetworkType(NetworkType.USB)
    .AddChannel(1, "climbers", 316)
        .AddStripZone("strip", 60)
        .AddMatrixZone("front-matrix", 16, 16)  // 16x16 matrix
        .EndChannel()
    .Build();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
auto cfg = builder
    .ForTeam("9993")
    .SetNetworkType(lumyn::config::NetworkType::USB)
    .AddChannel(1, "climbers", 316)
        .AddStripZone("strip", 60)
        .AddMatrixZone("front-matrix", 16, 16)
        .EndChannel()
    .Build();
```
:::

:::{tab-item} Python
:sync: python
```python
config = ConfigBuilder() \
    .ForTeam("9993") \
    .SetNetworkType(NetworkType.USB) \
    .AddChannel(1, "climbers", 316) \
        .AddStripZone("strip", 60, False) \
        .AddMatrixZone("front-matrix", 16, 16, 100) \
        .EndChannel() \
    .Build()
```
:::
::::

### With modules

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
LumynDeviceConfig cfg = builder
    .ForTeam("9993")
    .SetNetworkType(NetworkType.USB)
    .AddChannel(1, "climbers", 60)
        .AddStripZone("strip", 60)
        .EndChannel()
    .AddModule("digital-input", "DigitalInput", 50, "DIO")
        .WithConfig("pin", "DIO0")
        .EndModule()
    .AddModule("tof-sensor", "VL53L1X", 100, "I2C")
        .WithConfig("address", "0x29")
        .EndModule()
    .Build();
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
auto cfg = builder
    .ForTeam("9993")
    .SetNetworkType(lumyn::config::NetworkType::USB)
    .AddChannel(1, "climbers", 60)
        .AddStripZone("strip", 60)
        .EndChannel()
    .AddModule("digital-input", "DigitalInput", 50, "DIO")
        .WithConfig("pin", std::string("DIO0"))
        .EndModule()
    .AddModule("tof-sensor", "VL53L1X", 100, "I2C")
        .WithConfig("address", std::string("0x29"))
        .EndModule()
    .Build();
```
:::

:::{tab-item} Python
:sync: python
```python
config = ConfigBuilder() \
    .ForTeam("9993") \
    .SetNetworkType(NetworkType.USB) \
    .AddChannel(1, "climbers", 60) \
        .AddStripZone("strip", 60, False) \
        .EndChannel() \
    .AddModule("digital-input", "DigitalInput", 50, "DIO") \
        .WithConfig("pin", "DIO0") \
        .EndModule() \
    .AddModule("tof-sensor", "VL53L1X", 100, "I2C") \
        .WithConfig("address", "0x29") \
        .EndModule() \
    .Build()
```
:::
::::

## Request the configuration from the device

Retrieve the current configuration from a connected device.

In a WPILib robot program, `RequestConfig` returns a `RequestedConfig` at once and never blocks the robot thread. The board's answer arrives in the background. Check the result later with `IsDone()` and `Succeeded()`. Once it succeeded, `GetConfig()` returns the configuration. If it failed, `GetReason()` says why: the board isn't connected, it didn't answer, or its answer isn't a configuration.

::::{tab-set}
:sync-group: language

:::{tab-item} Java (WPILib)
:sync: java
```java
// When the robot starts:
RequestedConfig requested = mCx.RequestConfig();

// Later, in a periodic method:
if (requested.IsDone() && requested.Succeeded()) {
    requested.GetConfig().ifPresent(cfg -> System.out.println("Channels: " + cfg.channels.size()));
}
```
:::

:::{tab-item} C++ (WPILib)
:sync: cpp
```cpp
// When the robot starts:
lumyn::config::RequestedConfig requested = m_cx.RequestConfig();

// Later, in a periodic method:
if (requested.IsDone() && requested.Succeeded()) {
    if (auto config = requested.GetConfig()) {
        std::cout << "Channels: " << (config->channels ? config->channels->size() : 0) << std::endl;
    }
}
```
:::

:::{tab-item} Python
:sync: python
```python
# Blocking read-back
config = cx.request_config()
if config:
    num_channels = len(config.channels) if config.channels else 0
    print(f"Channels: {num_channels}")

# Or non-blocking in the background
pending = cx.start_request_config(timeout_ms=5000)
if pending.wait() and pending.config:
    print(f"Channels: {len(pending.config.channels or [])}")
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <lumyn/cpp/connectorXVariant/ConnectorX.hpp>
#include <iostream>

std::string config_json;
if (cx.RequestConfig(config_json, 5000) == LUMYN_OK) {
    std::cout << config_json << std::endl;
}
```
:::

:::{tab-item} C
:sync: c
```c
char* config_json = NULL;
lumyn_error_t err = lumyn_RequestConfigAlloc(&cx.base, &config_json, 5000);
if (err == LUMYN_OK && config_json) {
    printf("%s\n", config_json);
    lumyn_FreeString(config_json);
}
```
:::
::::

## Apply a configuration

`ApplyConfiguration` works the same way for hardware and simulation:

- **Hardware**: sends the configuration to the connected board.
- **Simulation**: drives the WPILib simulator.

With firmware 4.4 and later, the board starts using a configuration as soon as it receives it, and saves it as the configuration it loads at the next power-up. You don't need to restart the board. Two exceptions:

- If the board can't parse the configuration, it refuses it and keeps running its saved configuration. The [Configuration file reference](../config-reference.md#configurations-the-board-refuses) lists what the board refuses.
- A change to the network transport (`network.mode`) takes effect the next time the board starts.

Firmware earlier than 4.4 uses a new configuration only after the board restarts.

The call to apply a configuration in each SDK:

| SDK | Call |
|---|---|
| WPILib Java | `ApplyConfiguration(cfg)` |
| WPILib C++ | `ApplyConfiguration(cfg)` |
| Python | `apply_configuration_json(json_text)` |
| Standalone C++ | `ApplyConfigurationJson(json_text)` |
| C | `lumyn_ApplyConfig(device, json, json_len)` |

In a WPILib robot program, `ApplyConfiguration` returns a `ConfigResult` at once and never blocks the robot thread. The vendordep sends the configuration and checks it in the background. Later, check the result:

| Java and C++ | Meaning |
|---|---|
| `IsDone()` | The check has finished. |
| `Succeeded()` | The board is running that configuration. |
| `GetReason()` | Why it failed: `NotConnected`, `TooLarge`, `Refused` or `NoAnswer` (`kNotConnected` and so on in C++). |
| `GetReasonText()` | The reason as a short sentence. |

If the configuration isn't applied, the Driver Station also shows a warning: `[Lumyn] The config was not applied:` followed by the reason.

A configuration applied right after `Connect` waits up to 10 seconds for that connection, so you can apply it in the `Robot` constructor. If the board hasn't connected by then, the result fails with `NotConnected`. `RequestConfig` waits the same way.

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

:::{tab-item} Python
:sync: python
```python
from lumyn_sdk import SerializeConfigToJson
result = cx.apply_configuration_json(SerializeConfigToJson(config))
result.wait(10.0)
```
:::

:::{tab-item} C++ (Standalone)
:sync: cpp-standalone
```cpp
#include <chrono>
#include <fstream>
#include <iterator>
#include <string>

std::ifstream file("my_config.json", std::ios::binary);
std::string config_json((std::istreambuf_iterator<char>(file)),
                         std::istreambuf_iterator<char>());
auto result = cx.ApplyConfigurationJson(config_json);
result.Wait(std::chrono::seconds(10));
```
:::

:::{tab-item} C
:sync: c
```c
const char* config_json =
    "{\"team\":\"9999\",\"network\":{\"mode\":\"USB\"},"
    "\"channels\":{\"1\":{\"id\":\"1\",\"length\":144,"
    "\"zones\":[{\"id\":\"main\",\"type\":\"strip\",\"length\":144}]}}}";
lumyn_ApplyConfig(&cx.base, config_json, strlen(config_json));
```
:::
::::

## SDK example configurations (standalone C/C++)

The standalone C and C++ example programs use these configurations.

::::{tab-set}

:::{tab-item} CX basic

```json
{
  "team": null,
  "network": {
    "mode": "USB"
  },
  "channels": {
    "1": {
      "id": "MyChan",
      "length": 72,
      "brightness": 20,
      "zones": [
        {
          "id": "MyStrip",
          "type": "strip",
          "length": 8,
          "brightness": 255,
          "reversed": false
        },
        {
          "id": "MyMatrix",
          "type": "matrix",
          "rows": 8,
          "cols": 8,
          "brightness": 255,
          "orientation": {
            "cornerTopBottom": "top",
            "cornerLeftRight": "left",
            "axisLayout": "cols",
            "sequenceLayout": "zigzag"
          }
        }
      ]
    }
  },
  "sequences": [
    {
      "id": "1",
      "steps": [
        {
          "animationId": "Blink",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 500,
          "reversed": false,
          "repeat": 2
        }
      ]
    },
    {
      "id": "cool",
      "steps": [
        {
          "animationId": "RainbowRoll",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 10,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "AlternateBreathe",
          "color": {
            "r": 13,
            "g": 158,
            "b": 2
          },
          "delay": 5,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "GrowingBreathe",
          "color": {
            "r": 255,
            "g": 0,
            "b": 204
          },
          "delay": 1,
          "reversed": false,
          "repeat": null
        }
      ]
    }
  ],
  "animations": [],
  "sensors": [
    {
      "id": "digital-1",
      "type": "DigitalInput",
      "pollingRateMs": 100,
      "connection": "DIO",
      "config": {
        "pin": "DIO0",
        "interruptMode": null
      }
    },
    {
      "id": "analog-1",
      "type": "AnalogInput",
      "pollingRateMs": 50,
      "connection": "AIO",
      "config": {
        "pin": "AIO0",
        "scaleFactor": 1,
        "outputMin": 0,
        "outputMax": 1023
      }
    }
  ],
  "groups": [
  ]
}
```
:::

:::{tab-item} CX Animate basic

```json
{
  "team": null,
  "network": {
    "mode": "USB"
  },
  "channels": {
    "1": {
      "id": "MyChannel",
      "length": 320,
      "brightness": null,
      "zones": [
        {
          "id": "MyStrip",
          "type": "strip",
          "length": 320,
          "brightness": 255,
          "reversed": false
        }
      ]
    },
    "3": {
      "id": "MyChan",
      "length": 72,
      "brightness": 20,
      "zones": [
        {
          "id": "MyMatrix",
          "type": "matrix",
          "rows": 8,
          "cols": 8,
          "brightness": 255,
          "orientation": {
            "cornerTopBottom": "top",
            "cornerLeftRight": "left",
            "axisLayout": "cols",
            "sequenceLayout": "zigzag"
          }
        }
      ]
    }
  },
  "sequences": [
    {
      "id": "1",
      "steps": [
        {
          "animationId": "Blink",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 500,
          "reversed": false,
          "repeat": 2
        }
      ]
    },
    {
      "id": "cool",
      "steps": [
        {
          "animationId": "RainbowRoll",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 10,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "AlternateBreathe",
          "color": {
            "r": 13,
            "g": 158,
            "b": 2
          },
          "delay": 5,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "GrowingBreathe",
          "color": {
            "r": 255,
            "g": 0,
            "b": 204
          },
          "delay": 1,
          "reversed": false,
          "repeat": null
        }
      ]
    }
  ],
  "animations": [],
  "groups": [
  ]
}
```
:::

:::{tab-item} CX Animate advanced

```json
{
  "team": null,
  "network": {
    "mode": "USB"
  },
  "channels": {
    "1": {
      "id": "MyChannel",
      "length": 320,
      "brightness": null,
      "zones": [
        {
          "id": "MyStrip",
          "type": "strip",
          "length": 320,
          "brightness": 255,
          "reversed": false
        }
      ]
    },
    "3": {
      "id": "MyChan",
      "length": 72,
      "brightness": 20,
      "zones": [
        {
          "id": "MyOtherStrip",
          "type": "strip",
          "length": 8,
          "brightness": 255,
          "reversed": false
        },
        {
          "id": "MyMatrix",
          "type": "matrix",
          "rows": 8,
          "cols": 8,
          "brightness": 255,
          "orientation": {
            "cornerTopBottom": "top",
            "cornerLeftRight": "left",
            "axisLayout": "cols",
            "sequenceLayout": "zigzag"
          }
        }
      ]
    }
  },
  "sequences": [
    {
      "id": "1",
      "steps": [
        {
          "animationId": "Blink",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 500,
          "reversed": false,
          "repeat": 2
        }
      ]
    },
    {
      "id": "cool",
      "steps": [
        {
          "animationId": "RainbowRoll",
          "color": {
            "r": 10,
            "g": 10,
            "b": 200
          },
          "delay": 10,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "AlternateBreathe",
          "color": {
            "r": 13,
            "g": 158,
            "b": 2
          },
          "delay": 5,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "GrowingBreathe",
          "color": {
            "r": 255,
            "g": 0,
            "b": 204
          },
          "delay": 1,
          "reversed": false,
          "repeat": null
        }
      ]
    },
    {
      "id": "fadebreathe",
      "steps": [
        {
          "animationId": "FadeIn",
          "color": {
            "r": 81,
            "g": 200,
            "b": 10
          },
          "delay": 10,
          "reversed": false,
          "repeat": null
        },
        {
          "animationId": "Blink",
          "color": {
            "r": 23,
            "g": 200,
            "b": 10
          },
          "delay": 200,
          "reversed": false,
          "repeat": 10
        }
      ]
    }
  ],
  "animations": [],
  "groups": [
    {
      "id": "MyGroup",
      "zoneIds": [
        "MyStrip",
        "MyOtherStrip"
      ]
    }
  ]
}
```
:::
::::
