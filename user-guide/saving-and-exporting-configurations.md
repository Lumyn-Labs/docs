---
hide-toc: true
---

# Saving and exporting configurations

Export device configurations from Lumyn Studio and deploy them to your device.

## Export from devices page

Open a device's **Configuration** page, then click **Export configuration** in the toolbar to preview and download JSON.

```{image} ../assets/lumyn-studio/export-configuration.png
:alt: Export configuration dialog
```

If your configuration includes image sequences, check **Include image assets in export** to include an `animations` folder holding a Lumyn animation (`.lla`) file for each image sequence, at each matrix size it plays on.

Use **Download JSON** or **Download ZIP** to save the file. With the device connected, **Send to device** uploads the configuration (and its image sequences if **Include image assets in export** is checked). You need firmware 4.3 or later to send a configuration, or 4.5 or later if it includes image sequences.

## Direct upload to device

With a compatible device connected, click **Upload configuration** in the status banner on the device's **Configuration** page (shown whenever the board's configuration differs from Lumyn Studio's; always includes image sequences), or open **Export configuration** and click **Send to device**. On firmware 4.4 and later, the board applies the configuration immediately with no restart and saves it for the next boot; if a config is invalid, the board keeps its saved one.

```{image} ../assets/whats-new/live-config.gif
:alt: Uploading a configuration directly over USB without restarting the board
```

## Copy to microSD (manual deploy)

- Place `config.json` in the microSD root.
- If you exported image assets, copy the `animations` folder to the microSD root too.

Keep the structure intact so the device can locate assets.

## Work on one board from several computers

A team can set up one board from more than one computer, such as two laptops in the pit. Each computer keeps its own copy of the device in Lumyn Studio, and Lumyn Studio tells you when the copies differ.

To add a board another computer set up, connect it, click **Set up this device** in the device dialog, choose **Create new device**, and enter a **Name**. Under **Start from**, choose **This board's configuration** to start from its zones, sequences, image sequences, and modules, then click **Create device**.

When you connect, Lumyn Studio compares this computer's copy with the board's:

- If the board changed on another computer, it asks to import the board's configuration. **Import configuration** replaces this computer's copy.
- If only this computer changed, it asks to upload. **Upload configuration** sends this computer's copy to the board.
- If both changed, it asks which configuration to keep.

Select **Compare** to see the differences first. **Not now** leaves both as they are, and Lumyn Studio asks again the next time the board connects.

```{image} ../assets/lumyn-studio/getting-started/multi-laptop-sync.png
:alt: Configuration conflict prompt asking whether to import or upload
```

Image sequences imported from a board come back as flat frames rather than editable layers. An image sequence that plays on matrices of two sizes comes back from the board as two image sequences, one for each size. The larger keeps its name, and the other is named for its size, such as "Logo 16 × 16". Robot code plays each one by the same ID as before.

If the board is missing an image sequence its configuration names (for example after swapping microSD cards), Lumyn Studio flags it on the device status card. Select **Upload configuration** to send the missing files.

If Lumyn Studio can't read back a local image sequence to check it, uploads are held back until the sequence opens cleanly in the editor and you reconnect the board.

## History

Each device's **History** page lists every configuration you uploaded to the board (**Uploaded**) or imported from it (**Imported from the board**), newest first, with what changed since the one before. The entry matching your device now is marked **Current configuration**.

```{image} ../assets/lumyn-studio/getting-started/history.png
:alt: Device History page showing imported and uploaded snapshots
```

For any earlier entry, you can:

- Select **`config.json`** to download its configuration file.
- Select **Compare** to see how it differs from the device's configuration now.
- Select **Replace current configuration** to go back to it, then confirm **Replace** (when disconnected) or **Replace and upload** (when connected).

When an import replaces changes you hadn't uploaded, History keeps them as **Before importing from the board**, so you can go back to them. History stores `config.json` snapshots only (not `.lla` image frames), so image sequences deleted from this computer cannot be restored from History.

## Next steps

- Create sequences: [Animation sequences](animation-sequences)
- Create matrix content: [Image sequences](image-sequences-matrix)
