# Frontlight E Ink Reader

![Frontlight E Ink Reader, light and dark modes side by side](screenshots/cover.png)

A theme for [Obsidian](https://obsidian.md) that makes your vault look like an E Ink reader: gray paper, black ink, a book typeface and a front light you can warm up at night.

- **No color, except the light.** Everything is drawn in shades of ink on paper. Pictures too, unless you want them in color.
- **A front light you can set.** Five lights, from pure white to amber, plus two sliders for brightness and warmth. In light and dark mode.
- **Reading progress** under each note, as a percentage and a bar.
- **An optional reader frame** that puts the note inside a plastic body, and an optional paper texture.
- **Desktop, tablet and phone.** The theme works on its own. To change its options, add [Style Settings](https://github.com/obsidian-community/obsidian-style-settings).

**Contents:** [Brightness and warmth](#brightness-and-warmth) · [Optional plugin](#-optional-plugin-the-light-panel) · [Install](#install) · [Settings](#settings) · [What it looks like](#what-it-looks-like) · [Good to know](#good-to-know) · [Is it safe?](#is-it-safe) · [How it was made](#how-it-was-made) · [Development](#development)

## Brightness and warmth

![The same page with the light off and at full brightness, from no warmth to amber](screenshots/front-light-strips.png)

Set the light like on a real reader: **brightness** from 0 to 100% and **warmth** from 0 to 10. The whole app changes with it: paper, ink, lines, menus and panels.

**Everything here comes with the theme.** Choose a front light and add brightness and warmth to it. With the [Style Settings](https://github.com/obsidian-community/obsidian-style-settings) plugin installed, the options are in **Settings → Style Settings**:

![Front light, Brightness and Warmth, the light options of the theme in Style Settings](screenshots/light-sliders.png)

### 🔌 Optional plugin: the light panel

> [!IMPORTANT]
> **What you see below is a separate plugin, not part of the theme.** It is called [Frontlight](https://github.com/DavidHurtadoAI/frontlight), you install it on its own, and you don't need it: the theme already has the options above.

If you change the light often, the plugin puts both controls one click away, with a button to turn the light on and off:

![The light panel of the optional plugin: brightness and warmth in ten steps, and a button to turn the light on and off](screenshots/light-panel.gif)

**[Get the Frontlight plugin](https://github.com/DavidHurtadoAI/frontlight#install)**

## Install

### From Obsidian

The theme is in the [community directory](https://community.obsidian.md/themes/frontlight-e-ink-reader):

1. Open **Settings → Appearance** and click **Manage** next to **Themes**.
2. Search for **Frontlight E Ink Reader**.
3. Click **Install and use**.

### By hand

1. Download `theme.css` and `manifest.json` from the [latest release](https://github.com/DavidHurtadoAI/frontlight-e-ink-reader/releases/latest).
2. Put both files in a folder called `Frontlight E Ink Reader`, inside `.obsidian/themes/` in your vault.
3. Restart Obsidian and choose the theme in **Settings → Appearance**.

## Settings

The theme works as soon as you turn it on. To change its options, install the **Style Settings** community plugin and open **Settings → Style Settings → Frontlight E Ink Reader**. The options are in English and Spanish.

![The eight options in the Style Settings panel](screenshots/settings.png)

| Setting | What it does | Default |
| --- | --- | --- |
| [Front light](#front-light) | The light to start from: White, Neutral, Soft, Warm or Amber | Neutral |
| [Brightness](#brightness-and-warmth-sliders) | Adds light, from 0 to 100% | 0 |
| [Warmth](#brightness-and-warmth-sliders) | Adds warmth, up to amber | 0 |
| [Reader frame](#reader-frame) | Puts each note inside the plastic frame of a reader | Off |
| [Inked callout titles](#inked-callout-titles) | Gives every callout a solid title bar | Off |
| [Images](#images) | Gray, the soft colors of a color reader, or the original | Gray |
| [Paper texture](#paper-texture) | Adds a fine grain to the whole screen | Off |
| [Hide reading progress](#hide-reading-progress) | Removes the percentage and the bar under each note | Off |

### Front light

Current readers let you warm up their light in the evening. This does the same. Pick the light you like, and you are done: the sliders are only for fine tuning.

| Light | Paper and ink, light mode | Paper and ink, dark mode | Good for |
| --- | --- | --- | --- |
| **White** | `#ffffff` · `#000000` | `#000000` · `#ffffff` | Real E Ink screens, which already have their own light |
| **Neutral** | `#e8e7e2` · `#1a1a19` | `#1b1b1a` · `#dddcd8` | Daytime. The plain gray of the screen with the light off |
| **Soft** | `#e8e1cf` · `#1a1917` | `#1b1a18` · `#ddd6c6` | All day, with a hint of cream |
| **Warm** | `#e8daba` · `#1a1915` | `#1b1915` · `#ddd0b1` | Evening |
| **Amber** | `#e8d09a` · `#1a1711` | `#1b1812` · `#ddc693` | Night, with the lamp off |

**Light mode**

![Neutral, Soft, Warm and Amber in light mode](screenshots/front-light-light-mode.png)

**Dark mode.** Here the light tints the letters more than the page.

![Neutral, Soft, Warm and Amber in dark mode](screenshots/front-light-dark-mode.png)

**White.** No tint at all: pure white and pure black. It is made for people who also open Obsidian on a real E Ink device.

![White in light and dark mode](screenshots/front-light-white.png)

### Brightness and warmth sliders

The sliders **add to the front light you chose**. With both at 0, you see that light as it is.

- **Brightness**, from 0 to 100%, takes the page from gray to almost white. In dark mode it lights up the text. White is already as bright as it can be, so there it does nothing.
- **Warmth**, from 0 to 10, adds amber. Soft starts at about 3, Warm at about 6 and Amber at 10, which is the maximum. So Soft with 3 more looks like Warm, and in Amber the slider does nothing.

Choosing another light does not move the sliders: they stay where you left them and add to the new one.

![The same page in dark mode, with the light off and at full brightness, from no warmth to amber](screenshots/front-light-strips-dark.png)

Text keeps a contrast of at least 10:1 with the paper in every combination.

### Reader frame

Puts each note inside a plastic body. The top bar, the edge around the page and the status bar become one dark piece. It is for desktop only: on a phone, the phone is already the frame.

![Reader frame off and on, in light and dark mode](screenshots/reader-frame.png)

With the Soft light:

![Reader frame with the Soft light](screenshots/reader-frame-soft.png)

### Inked callout titles

By default, callouts are ruled boxes and only the serious ones (warning, danger, failure and bug) get a solid title. Turn this on to give the solid title to all of them.

![Inked callout titles off and on, light mode](screenshots/callouts-light.png)

![Inked callout titles off and on, dark mode](screenshots/callouts-dark.png)

### Images

- **Gray:** images and videos are printed in gray, like on most readers.
- **Color E Ink:** they keep their colors, but washed out, like on a color reader.
- **Original:** they are left as they are.

With the first two, white backgrounds turn into paper in light mode, so charts and scans blend into the page.

![The same images in Gray, Color E Ink and Original](screenshots/images.png)

### Paper texture

Adds a fine grain over the whole screen, like the one you see on an E Ink screen up close.

![Paper texture in light and dark mode, with the Soft light](screenshots/paper-texture.png)

### Hide reading progress

A bar and a percentage at the bottom of each note show how far you have read, both in Reading view and while editing. Turn this on to remove them.

![Reading progress shown and hidden](screenshots/reading-progress.png)

## What it looks like

### Light and dark

![Full window in light mode](screenshots/light.png)

![Full window in dark mode](screenshots/dark.png)

### Text, lists, tables and code

Notes are set in [Literata](https://github.com/googlefonts/literata), a typeface made for e-books. It is included in the theme, so nothing is downloaded. Links are underlined, highlights are gray, tags are small boxes, and code uses bold and italic where other themes use color.

![A note with text, tasks, a table and code, in light and dark mode](screenshots/notes-light-dark.png)

### Reading and editing

Reading view and Live Preview look alike.

![The same note in Reading view and in Live Preview](screenshots/reading-editing.png)

### Headings, diagrams and formulas

The title of the note opens the page like a chapter. Each heading level has its own size, weight or slant. Mermaid diagrams use the paper and ink of the page.

![Headings, and a note with a diagram and a formula](screenshots/headings-diagrams.png)

### The rest of the app

Panels, menus, the command palette and the graph use the same paper. The selected item is inverted, like in the menus of a reader, and there are no shadows or animations in the interface.

![The command palette and the graph view](screenshots/app.png)

### On a phone

![Four phone screens: Neutral, Warm, Soft in dark mode, and the file list](screenshots/phone.png)

## Good to know

- **Your own font wins.** If you have picked a text font in **Settings → Appearance → Font**, you will see that one. Clear it to see Literata.
- **Reading progress** needs a recent Obsidian installer (Chromium 116 or later). If you don't see it, download the installer again from [obsidian.md](https://obsidian.md/download). It is not shown on phones.
- **Emoji keep their color.** So do plugins that set their own colors.
- **It imitates a reader on a normal display.** On a real E Ink screen, choose the White light.

## Is it safe?

The theme is one CSS file, with no scripts. You can check it yourself:

- **It is plain text.** Open `theme.css` in any editor. The long unreadable blocks are the Literata font and the grain of the paper texture, embedded in the file.
- **It loads nothing from the internet.** Search the file for `http`: there are no results.
- **It is built from this repository.** Run `node scripts/build.mjs`, which needs no packages, and you get the same `theme.css`. GitHub makes the same check before each release.

## How it was made

I'm David Hurtado, and I asked for this theme more than I wrote it. The code was written by **Máquina**, the name I use for my AI assistant, in this case Claude. I had the idea, tried each version in my own vault, and decided what stayed and what went.

If something looks off, [open an issue](https://github.com/DavidHurtadoAI/frontlight-e-ink-reader/issues) and I'll get it fixed.

## Development

`theme.css` is generated. Edit `src/theme.css` for the styles and `scripts/build.mjs` for the palettes.

```bash
npm ci
npm run lint
npm run build
```

To publish a version, update it in `manifest.json`, `package.json` and the first line of `src/theme.css`, build, commit, and push a tag with the same number. The release is created with `theme.css` and `manifest.json` attached.

Changes are listed in the [changelog](CHANGELOG.md).

## License

Made by [David Hurtado](https://github.com/DavidHurtadoAI). [MIT](LICENSE). The embedded Literata font is under the [SIL Open Font License](assets/fonts/OFL-Literata.txt).

E Ink is a registered trademark of E Ink Corporation. This theme is an independent project, not affiliated with or endorsed by them.
