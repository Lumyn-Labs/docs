---
hide-toc: true
---

# Saving and exporting configurations

Export device configurations from Lumyn Studio and deploy them to your device.

## Export from devices page

Open a device's **Configuration Overview** page, then click **Export configuration** in the toolbar to preview and download JSON.

```{image} ../assets/lumyn-studio/export-configuration.png
:alt: Export configuration dialog
```

If your configuration includes image sequences, check **Include image assets in export** to download a zip with `config.json` at the root and an `animations` folder that holds a Lumyn animation (`.lla`) file for each image sequence, at each matrix size it plays on.

Use **Download JSON** or **Download ZIP** to save the file. With the device connected, **Send to device** uploads the configuration, and its image sequences, from this dialog. Sending needs firmware 4.3 or later, and firmware 4.5 or later when the configuration has image sequences.

## Direct upload to device

With a compatible device connected, use **Send to device** in the **Export configuration** dialog. A progress overlay shows phases such as preparing assets, uploading, and completion. This can avoid copying files manually when stream upload is available. With firmware 4.4 and later, the board uses the configuration as soon as the upload finishes and keeps it for the next power-up; you don't need to restart it. If the board can't parse the configuration, it keeps the one it had.

```{note}
For very large configurations, copying `config.json` to the microSD card can still be the most reliable approach if USB apply limits apply on your hardware. See [Troubleshooting and FAQ](../troubleshooting-faq).
```

## Copy to microSD (manual deploy)

- Place `config.json` in the microSD root.
- If you exported image assets, copy the `animations` folder to the microSD root too.

Keep the structure intact so the device can locate assets.

## Next steps

- Create sequences: [Animation sequences](animation-sequences)
- Create matrix content: [Image sequences](image-sequences-matrix)
