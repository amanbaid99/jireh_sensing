/**
 * Theme registry.
 *
 * Themes are pure CSS — each `id` matches a `:root[data-theme="…"]`
 * block in globals.css. This file only carries what the picker UI needs
 * to render (name, description, swatches).
 *
 * To add a theme: add the CSS block, then add an entry here.
 */

export type Theme = {
  id: string;
  name: string;
  description: string;
  /** Three swatches shown in the picker: surface, primary, accent. */
  swatches: [string, string, string];
};

export const themes: Theme[] = [
  {
    id: "original",
    name: "Original",
    description: "Signal orange on neutral",
    swatches: ["#ffffff", "#0a0a0b", "#ff4d14"],
  },
  {
    id: "navy",
    name: "Navy & Gold",
    description: "Navy, royal blue, gold",
    swatches: ["#ffffff", "#0b2d4d", "#d4a72c"],
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Dark chassis, signal cyan",
    swatches: ["#0b0e11", "#f4f6f8", "#22d3ee"],
  },
];

export const DEFAULT_THEME = "original";
export const THEME_STORAGE_KEY = "jireh-theme";

/**
 * Runs before first paint (injected into <head>) so a stored theme is
 * applied without a flash of the default palette. Kept dependency-free
 * and wrapped in try/catch — Safari private mode throws on localStorage.
 */
export const themeInitScript = `
(function(){try{
  var t = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
  var valid = ${JSON.stringify(themes.map((t) => t.id))};
  if (t && valid.indexOf(t) !== -1 && t !== ${JSON.stringify(DEFAULT_THEME)}) {
    document.documentElement.setAttribute('data-theme', t);
  }
}catch(e){}})();
`.trim();
