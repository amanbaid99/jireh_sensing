/**
 * Logo mark registry.
 *
 * All five marks are original geometric constructions drawn for this
 * project — circles, arcs, polygons and strokes. None is traced from,
 * derived from, or based on an existing logo, so there is no third-party
 * copyright in them.
 *
 * The wordmark is set in Geist (Vercel), licensed under the SIL Open Font
 * License 1.1, which permits commercial use including logos. See the
 * "Logo options" section of the README for the trademark caveat — the
 * remaining legal step is clearance, which is a search, not a licence.
 */

export type LogoOption = {
  id: string;
  name: string;
  description: string;
};

export const logoOptions: LogoOption[] = [
  {
    id: "arcs",
    name: "Signal Arcs",
    description: "Emission radiating from a sensing point",
  },
  {
    id: "aperture",
    name: "Aperture",
    description: "Segmented lens ring — vision, precision",
  },
  {
    id: "waveform",
    name: "Waveform",
    description: "Square-wave trace — the signal itself",
  },
  {
    id: "caliper",
    name: "Caliper",
    description: "Measurement between two limits",
  },
  {
    id: "hex",
    name: "Hex Node",
    description: "Fitting profile around a sensing point",
  },
];

export const DEFAULT_LOGO = "arcs";
export const LOGO_STORAGE_KEY = "jireh-logo";

/**
 * Runs before first paint (injected into <head>). The marks are all
 * rendered into the DOM and gated by CSS on this attribute, so setting it
 * early means the chosen logo is correct on the very first frame — no
 * swap after hydration.
 */
export const logoInitScript = `
(function(){try{
  var l = localStorage.getItem(${JSON.stringify(LOGO_STORAGE_KEY)});
  var valid = ${JSON.stringify(logoOptions.map((l) => l.id))};
  if (l && valid.indexOf(l) !== -1) {
    document.documentElement.setAttribute('data-logo', l);
  }
}catch(e){}})();
`.trim();
