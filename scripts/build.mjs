// Writes theme.css: src/theme.css with the generated palettes and the embedded fonts.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path, encoding) => readFileSync(new URL(path, root), encoding);

const ladders = {
  light: {
    page: "e8e7e2", "page-2": "dbdad5", "page-3": "cbcac5", "rule-soft": "b4b3af",
    rule: "858481", faint: "646360", muted: "474644", ink: "1a1a19",
  },
  dark: {
    page: "1b1b1a", "page-2": "272625", "page-3": "373634", "rule-soft": "4c4b49",
    rule: "7f7e7b", faint: "9b9a96", muted: "b7b6b2", ink: "dddcd8",
  },
};
// How much red, green and blue the front light lets through at each step.
const lights = { off: [1, 1, 1], soft: [1, 0.975, 0.915], warm: [1, 0.945, 0.82], amber: [1, 0.9, 0.68] };

const tint = (hex, light) =>
  "#" + light.map((k, i) => Math.round(parseInt(hex.slice(i * 2, i * 2 + 2), 16) * k).toString(16).padStart(2, "0")).join("");

const palettes = Object.entries(ladders).flatMap(([mode, ladder]) =>
  Object.entries(lights).map(([name, light]) => {
    const selector = name === "off" ? `.theme-${mode}` : `.theme-${mode}.fl-light-${name}`;
    const vars = Object.entries(ladder).map(([key, hex]) => `  --fl-${key}: ${tint(hex, light)};`);
    return `${selector} {\n${vars.join("\n")}\n}`;
  }),
).join("\n\n");

const fonts = ["normal", "italic"].map((style) => {
  const data = read(`assets/fonts/literata-latin-wght-${style}.woff2`).toString("base64");
  return `@font-face {
  font-family: "Frontlight Literata";
  font-style: ${style};
  font-weight: 200 900;
  font-display: block;
  src: url("data:font/woff2;base64,${data}") format("woff2");
}`;
}).join("\n\n");

const css = read("src/theme.css", "utf8")
  .replace("/* build:palettes */", () => palettes)
  .replace("/* build:fonts */", () => `/* Literata, SIL OFL 1.1. See assets/fonts/OFL-Literata.txt. */\n${fonts}`);
writeFileSync(new URL("theme.css", root), css);
console.log(`theme.css: ${Math.round(css.length / 1024)} KB`);
