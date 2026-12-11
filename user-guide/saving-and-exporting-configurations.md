---
hide-toc: true
---

# Saving and exporting configurations

Export device configurations from Lumyn Studio and deploy them to your device.

## Export from devices page

Open a device's **Configuration overview** page, then click **Export configuration** in the toolbar to preview and download JSON.

```{image} ../assets/lumyn-studio/export-configuration.png
:alt: Export configuration dialog
```

If your configuration includes image sequences, check **Include image assets in export** to download a ZIP with `config.json` at the root and an `animations` folder that holds a Lumyn animation (`.lla`) file for each image sequence, at each matrix size it plays on.

Use **Download JSON** or **Download ZIP** to save the file. With the device connected, **Send to device** uploads the configuration and its image sequences. You need firmware 4.3 or later to send a configuration, or 4.5 or later if it includes image sequences.

## Direct upload to device

With a compatible device connected, use **Send to device** in the **Export configuration** dialog. A progress overlay shows phases such as preparing assets, uploading, and completion. This can avoid copying files manually when stream upload is available. With firmware 4.4 and later, the board uses the configuration as soon as the upload finishes and keeps it for the next power-up; you don't need to restart it. If the board can't parse the configuration, it keeps the one it had.

## Copy to microSD (manual deploy)

- Place `config.json` in the microSD root.
- If you exported image assets, copy the `animations` folder to the microSD root too.

Keep the structure intact so the device can locate assets.

## Work on one board from several computers

A team can set up one board from more than one computer, such as two laptops in the pit. Each computer keeps its own copy of the device in Lumyn Studio, and Lumyn Studio tells you when the copies differ.

To add a board another computer set up, connect it, then add the device. Under **Start from**, choose **This board's configuration** to start from its zones, sequences, image sequences, and modules.

When you connect, Lumyn Studio compares this computer's copy with the board's:

- If the board changed on another computer, it asks to import the board's configuration. **Import configuration** replaces this computer's copy.
- If only this computer changed, it asks to upload. **Upload configuration** sends this computer's copy to the board.
- If both changed, it asks which configuration to keep.

Select **Compare** to see the differences first. **Not now** leaves both as they are, and Lumyn Studio asks again the next time the board connects.

An image sequence that plays on matrices of two sizes comes back from the board as two image sequences, one for each size. The larger keeps its name, and the other is named for its size, such as "Logo 16 × 16". Robot code plays each one by the same ID as before.

If the board is missing an image sequence its configuration names, for example after its microSD card was swapped, the device's status says "The board is missing some of this device's image sequences." Select **Upload configuration** to send them.

## History

Each device's **History** page lists every configuration you uploaded to the board or imported from it, newest first, with what changed since the one before. For each one, you can:

- Download its `config.json`.
- Select **Compare** to see how it differs from the device's configuration now.
- Select **Replace current configuration** to go back to it. With the board connected, **Replace and upload** sends it to the board too.

When an import replaces changes you hadn't uploaded, History keeps them as **Before importing from the board**, so you can go back to them.

## Next steps

- Create sequences: [Animation sequences](animation-sequences)
- Create matrix content: [Image sequences](image-sequences-matrix)
