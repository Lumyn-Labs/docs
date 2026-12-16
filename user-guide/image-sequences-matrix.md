---
hide-toc: true
---

# Image sequences (matrix)

Create and manage image sequences for LED matrices.

## Create a new image sequence

Open **Image sequences** and click **Create sequence** to open the 3-step **New image sequence** wizard:

1. **Source**: Pick one of the four tiles:
   - **A GIF**: Upload an animated GIF to split into frames.
   - **An image**: Upload a single image.
   - **Your team's avatar**: Start from your FRC team avatar (set your team number in Settings).
   - **A blank canvas**: Draw from scratch with shapes, text, and keyframes.
2. **Canvas**: Pick a preset under **Match an LED matrix** or **Shape**, set **Width** and **Height**, choose how imported media scales (**Fit**, **Stretch**, or **Original size**), and choose a **Background** (**Transparent** or **Color**). For **A blank canvas**, also set **Frames** and **Speed** (fps).
3. **Name**: Enter **Name**, **ID**, and optional **Tags**, then click **Create sequence**.

```{image} ../assets/lumyn-studio/image-sequences/create-dialog-page2.png
:alt: Image Sequence Creation Dialog Page 2
```

## Edit an image sequence

The editor includes:

- **Toolbar**: Back, sequence name (with unsaved indicator), resolution preset (for example Auto, native size, or a connected matrix size), **Preview** (GIF), **Add to device**, **More actions** (`•••`, containing **Download GIF**, **Settings**, and **Delete sequence**), and **Save**.
- **Left sidebar**: Under **Add**, insert a **Rectangle**, **Circle**, **Triangle**, **Text**, **Line**, **Image**, or **GIF**; below that, a **Layers** list with drag reorder, visibility, lock, duplicate, delete, and double-click rename.
- **Center canvas**: Vector canvas with transparency grid, selection and transform handles, zoom, and fit-to-viewport.
- **Right panel**: When a layer is selected: transform (position, scale, rotation, opacity), lifetime (start/end frame), appearance (fill, stroke), text options, geometry, and keyframes for animated properties.
- **Bottom timeline**: Transport (play, step, jump to start/end), FPS, per-layer lifetime bars, keyframe markers, interpolation, ruler, and playhead.

```{image} ../assets/lumyn-studio/image-sequences/editor-page.png
:alt: Image Sequence Editor
```

### Layers and keyframes

Add shapes, images, or GIFs from the left sidebar. Use keyframes on the timeline to animate position, scale, rotation, opacity, and other properties between frames. The editor renders the result to frames for your device.

### Save and export

Click **Save** in the toolbar to persist your project. Use **Preview** to generate a GIF preview, or open **More actions** (`•••`) and click **Download GIF** to export a GIF file.

## Add to a device configuration

From the Image sequences page or the editor toolbar, click **Add to device**.

```{image} ../assets/lumyn-studio/image-sequences/add-to-device.png
:alt: Add to Device Dialog
```

1. Select a **Device** (devices with at least one matrix zone appear in the list).
2. Choose a **Matrix zone** (click **Add matrix** to assign additional matrix zones; each zone's dimensions define the exported resolution).
3. Click **Add to device** to attach the sequence to the configuration.

Once added, you can preview your image sequence at the exact resolution of the target matrix zone.

## Next steps

- Export with image assets: [Saving and exporting configurations](saving-and-exporting-configurations)
- Create strip animations: [Animation sequences](animation-sequences)
