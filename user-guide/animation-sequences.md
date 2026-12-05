---
hide-toc: true
---

# Animation sequences

Create and edit animation sequences, then add them to a device configuration.

The **Animation sequences** tab lists your sequences. Create a new one with **Create sequence**.

## Create a sequence

Creating a sequence opens the sequence editor. Use the **Settings** button (gear icon) in the toolbar to set:

- ID: Used to reference the sequence.
- Name: Human-readable title.
- Description and tags (optional).

Lumyn Studio includes 37 built-in animations; see [Available animations](../programming-guide/led-animations.md#available-animations) for the list.

```{image} ../assets/lumyn-studio/animation-sequences/new-animation-sequence.png
:alt: Creating a new animation sequence
```

## Edit a sequence

Use the editor to add, remove, and reorder steps.

```{image} ../assets/lumyn-studio/animation-sequences/animation-sequence-editor.png
:alt: Animation Sequence Editor
```

- **Toolbar**: Back to the list, sequence name, **Settings** (ID, Name, Description, Tags), **Add to device**, and **Save**.
- **Left column: Animation preview**: Simulated LED strip with zone/custom target selection, LED count, play/pause, and state scrubber.
- **Left column: Animations**: Search box, sort (Name, Speed, Complexity), and a grid of animation preview cards. Click a card to add or edit a step.
- **Right column: Sequence steps**: Play/stop for the whole sequence, a step navigation slider with previous/next, and an expandable list of steps. Each step shows the animation name, delay, iterations, reversed state, and color. Expand a step to edit delay (ms), iterations (1–20), reversed, and color. Click an animation to add a step after the current one. Use **Duplicate**, **Move up**, **Move down**, and **Remove** to manage steps.

## Next steps

- [Image sequences](image-sequences-matrix)
- [Modules](modules)
- [Saving and exporting configurations](saving-and-exporting-configurations)
