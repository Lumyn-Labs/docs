---
hide-toc: true
---

# Animation sequences

Create and edit animation sequences, then add them to a device configuration.

The **Animation sequences** tab lists your sequences. Create a new one with **Create sequence**.

## Create a sequence

Start a new sequence in either of two ways:

- **From scratch**: Click **Create sequence** to open the 3-step **New animation sequence** wizard:
  1. **Animation**: Pick a starting animation.
  2. **Look**: Set color, speed, direction, and plays (1–20).
  3. **Name**: Enter a **Name**, **ID** (used by robot code; it can't be changed after creation), and optional **Description** and **Tags**, then click **Create sequence**.
- **From a template**: Click **Templates** in the toolbar (or **Start from a template** when your list is empty) and choose one of the 12 built-in templates (alliance colors, Disabled, Low battery, game-piece flash, Celebration, and more).

Lumyn Studio includes 37 built-in animations; see [Available animations](../programming-guide/led-animations.md#available-animations) for the list.

```{image} ../assets/lumyn-studio/animation-sequences/new-animation-sequence.png
:alt: Creating a new animation sequence
```

```{image} ../assets/whats-new/templates.gif
:alt: Creating a sequence from the Celebration template
```

```{image} ../assets/whats-new/team-colors.gif
:alt: Picking FRC team colors in the sequence editor
```

## Edit a sequence

Use the editor to add, remove, and reorder steps.

```{image} ../assets/lumyn-studio/animation-sequences/animation-sequence-editor.png
:alt: Animation Sequence Editor
```

- **Toolbar**: Back to the list, sequence name, **Settings** (**Name**, read-only **ID**, **Description**, **Tags**, then **Apply**), **Add to device**, and **Save**.
- **Left column: Animation preview**: Simulated LED strip with zone/custom target selection, LED count, play/pause, and state scrubber.
- **Left column: Animations**: Search box, type filter (**All**, **Strip**, **Matrix**), sort (**Name**, **Speed (Fast first)**, **Speed (Slow first)**, **Complexity**), a grid of animation preview cards, and **Add custom animation** at the bottom. Clicking a card creates a **Draft** step after the active step; click **Add step** to keep it or **Discard** to cancel.
- **Right column: Sequence steps**: **Play sequence** / **Stop**, a step navigation slider with previous/next, and an expandable list of steps. Expand a step to edit **Delay** (ms), **Iterations** (1–256), **Color** (when supported), and **Direction** (**Reversed**). Reorder steps by dragging or using the up/down arrow buttons, and use **Duplicate** or **Remove** to manage steps.

## Next steps

- [Image sequences](image-sequences-matrix)
- [Modules](modules)
- [Saving and exporting configurations](saving-and-exporting-configurations)
