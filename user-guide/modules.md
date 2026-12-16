---
hide-toc: true
---

# Modules

Modules read sensors and other peripherals connected to the board, and send their data to your code.

The Modules page lists available modules and allows you to filter by category or search. Don't see a module for your sensor or peripheral? Use **Create module** to author a custom module.

```{image} ../assets/lumyn-studio/modules-page/modules-page.png
:alt: Modules Page
```

Click a module to open its detail page. Every module specifies its category, supported interfaces, configurable fields, and source code. Use **Back to modules** to return to the catalog.

```{image} ../assets/lumyn-studio/modules-page/module-preview.png
:alt: Module Preview
```

## Add a module to a device

From a module's detail view, click **Add to device** and fill in the form:

- **Module ID**: Unique name for this module instance on the device.
- **Device**: Target device configuration.
- **Connection**: Interface type (filtered to match the selected device's supported interfaces).
- **Polling**: Toggle polling on or off and set the interval in milliseconds (`ms`).
- **Module-specific options**: Any pins, addresses, or settings defined by the module (shown once a target device is selected).

Click **Add module** to attach it to the device.

```{image} ../assets/lumyn-studio/modules-page/add-module.png
:alt: Add a Module
```

## See a module's readings

With the board connected, open the connection dialog's **Modules** tab, then pick a module. **Readings** graphs each of its fields (with **Refresh** and **Pause** / **Resume** controls), and **Values** shows the latest of each. A module that sends JSON shows it under **Messages** (with a **Pretty print** toggle).

```{image} ../assets/lumyn-studio/modules-page/module-readings.png
:alt: Modules tab showing live graphs, JSON messages, and the Send drawer
```

Select **Send** to open a side-by-side drawer where you can send typed **Fields** or raw **JSON** while watching live readings update. Use the footer's **Refresh** and **Clear readings** buttons to refresh or clear the graph history.

If a board you import uses a custom module not defined on this computer, Lumyn Studio keeps the board's settings intact so they survive uploads. On the device's **Modules** page, editing is disabled until you add that module definition, and the **Modules** tab shows a notice pointing you to the Modules page.

## Create a custom module

To create a custom module, navigate to the Modules page and click **Create module**.

```{image} ../assets/lumyn-studio/modules-page/create-module.png
:alt: Create Module Dialog
```

In the **Create custom module** dialog, enter a **Module ID** and optional **Display name**, then click **Create module**. The Module ID must be PascalCase (for example, `TemperatureSensor`). New modules open in the edit workspace so you can start defining behavior and configuration fields.

```{image} ../assets/lumyn-studio/modules-page/module-editor.png
:alt: Module Editor
```

Lumyn Studio provides two detail experiences:

- **Catalog module detail**: A read-focused view with **Overview**, **Data**, and **Source**.
- **Custom module editor**: An authoring view with **Preview** and **Edit** modes and five sections:

- **Overview**: View and edit the module's display name, category, discovery tags, and supported interfaces.
- **Details**: Add a hero image plus Datasheet URL, Purchase URL, and Wiring diagram URL.
- **README**: Markdown editor for the module's README, which appears in the catalog.
- **Data**: Define the module's **Payload data structure** and **Custom configuration options**.
- **Source**: View generated source artifacts for use in custom firmware.

For custom modules, **Add to device** is available from preview mode after saving changes (it is hidden while editing or when there are unsaved edits).

### Module data

The **Data** page defines two things for your custom module:

- **Payload data structure**: The binary fields the firmware sends on each poll (for example, a single `distance` field for a rangefinder).
- **Custom configuration options**: Settings like pin numbers, thresholds, or modes that you fill in when adding the module to a device.

### Generated source

Once your payload and configuration fields are defined, the **Source** page generates C++ boilerplate you can drop into your custom firmware to register and populate the module.

## Next steps

- Configure zones for module-driven effects: [Zones and zone groups](zones-and-zone-groups)
- Use module data in code: [Programming guide](../programming-guide/index)
