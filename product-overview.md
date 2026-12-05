---
hide-toc: true
---

# Product overview

ConnectorX and ConnectorX Animate are programmable LED and sensor controllers built for FRC robots. They let you configure channels, zones, groups, modules, and animations in Lumyn Studio, then control behavior from robot code through the Lumyn Labs SDKs.

## ConnectorX and ConnectorX Animate compared

| Capability | ConnectorX | ConnectorX Animate |
|---|---|---|
| LED channels | 1 | 4 |
| Maximum LEDs | Up to 320 | Up to 1,280 total (4 × 320) |
| Modules | Up to 5 (I2C, SPI, UART, DIO, AIO) | Up to 2 (I2C only) |
| Connections | USB, UART | USB |
| microSD | Yes | Yes |
| 5 V regulator output | 3000 mA | 6000 mA |

## How Lumyn Studio and your code share IDs

- **LED outputs** are configured as channels in Lumyn Studio, then divided into strip or matrix zones.
- **Zone IDs and group IDs** created in Lumyn Studio are reused directly in code.
- **Module IDs** created in Lumyn Studio map to custom module registrations in firmware and to module APIs in host SDKs.

## Where to go next

- First-time setup: [Quick start guide](quick-start)
- Lumyn Studio workflows: [Lumyn Studio guide](user-guide/index)
- Programming APIs: [Programming guide](programming-guide/index)
- Custom firmware and modules: [Advanced topics](advanced-topics)

## Product links

- ConnectorX: <https://lumynlabs.com/products/connectorx>
- ConnectorX Animate: <https://lumynlabs.com/products/connectorx-animate>
