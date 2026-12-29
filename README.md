# Frontlight E Ink Reader

![Frontlight E Ink Reader, light and dark modes side by side](screenshots/cover.png)

A theme for [Obsidian](https://obsidian.md) that makes your vault look like an E Ink reader: gray paper, black ink, a book typeface and a front light you can warm up at night.

- **No color, except the light.** Everything is drawn in shades of ink on paper. Pictures too, unless you want them in color.
- **A front light with five steps**, from pure white to amber, in light and dark mode.
- **Reading progress** under each note, as a percentage and a bar.
- **An optional reader frame** that puts the note inside a plastic body, and an optional paper texture.
- **Desktop and phone.** No plugin needed. [Style Settings](https://github.com/obsidian-community/obsidian-style-settings) is only for changing the options, and the [Frontlight](https://github.com/DavidHurtadoAI/frontlight) plugin adds a light panel.

**Contents:** [Install](#install) · [Settings](#settings) · [What it looks like](#what-it-looks-like) · [Good to know](#good-to-know) · [Is it safe?](#is-it-safe) · [How it was made](#how-it-was-made) · [Development](#development)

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

The theme works as soon as you turn it on. To change its options, install the **Style Settings** community plugin and open **Settings → Style Settings → Frontlight E Ink Reader**. The panel is in English and Spanish.

![The six options in the Style Settings panel](screenshots/settings.png)

| Setting | What it does | Default |
| --- | --- | --- |
| [Front light](#front-light) | Color of the page: White, Neutral, Soft, Warm or Amber | Neutral |
| [Reader frame](#reader-frame) | Puts each note inside the plastic frame of a reader | Off |
| [Inked callout titles](#inked-callout-titles) | Gives every callout a solid title bar | Off |
| [Images](#images) | Gray, the soft colors of a color reader, or the original | Gray |
| [Paper texture](#paper-texture) | Adds a fine grain to the whole screen | Off |
| [Hide reading progress](#hide-reading-progress) | Removes the percentage and the bar under each note | Off |

### Front light

Current readers let you warm up their light in the evening. This does the same. The whole app changes with it: paper, ink, lines, menus and panels.

![The same page under the five lights: White, Neutral, Soft, Warm and Amber](screenshots/front-light-strips.png)

| Light | Paper and ink, light mode | Paper and ink, dark mode | Good for |
| --- | --- | --- | --- |
| **White** | `#ffffff` · `#000000` | `#000000` · `#ffffff` | Real E Ink screens, which already have their own light |
| **Neutral** | `#e8e7e2` · `#1a1a19` | `#1b1b1a` · `#dddcd8` | Daytime. The plain gray of the screen with the light off |
| **Soft** | `#e8e1cf` · `#1a1917` | `#1b1a18` · `#ddd7c6` | All day, with a hint of cream |
| **Warm** | `#e8dab9` · `#1a1915` | `#1b1a15` · `#ddd0b1` | Evening |
| **Amber** | `#e8d09a` · `#1a1711` | `#1b1812` · `#ddc693` | Night, with the lamp off |

Text keeps a contrast of at least 10:1 with the paper in all ten combinations.

**Light mode**

![Neutral, Soft, Warm and Amber in light mode](screenshots/front-light-light-mode.png)

**Dark mode.** Here the light tints the letters more than the page.

![Neutral, Soft, Warm and Amber in dark mode](screenshots/front-light-dark-mode.png)

**White.** No tint at all: pure white and pure black. It is made for people who also open Obsidian on a real E Ink device.

![White in light and dark mode](screenshots/front-light-white.png)

#### The light panel

Want finer steps and a button at hand? The [Frontlight](https://github.com/DavidHurtadoAI/frontlight) plugin adds a panel like the light menu of a reader, with brightness and warmth in ten steps each. It opens from the status bar, the ribbon or a command.

![The light panel of the Frontlight plugin](https://raw.githubusercontent.com/DavidHurtadoAI/frontlight/main/screenshots/frontlight.gif)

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
