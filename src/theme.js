import basemap from "@/data/basemap-light.json";

export const theme = {
  basemap,

  data: {
    mask: "#ffffff",
    maskOpacity: 0.55,
  },

  ui: {
    surface: "#fff",
    surfaceRaised: "oklch(96.7% .001 286.375)",
    line: "oklch(92% .004 286.32)",
    overlay: "#000",
    fg: "oklch(44.2% .017 285.786)",
    fgStrong: "oklch(21% .006 285.885)",
    fgMuted: "oklch(55.2% .016 285.938)",
    fgSubtle: "oklch(70.5% .015 286.067)",
    accent: "oklch(51.1% .262 276.966)",
    accentHover: "oklch(45.7% .24 277.023)",
    accentActive: "oklch(58.5% .233 277.117)",
    onAccent: "#fff",
    neutral: "oklch(55.2% .016 285.938)",
    valuePrice: "oklch(68.5% .169 237.323)",
    scrollThumb: "oklch(87.1% .006 286.286)",
    scrollThumbHover: "oklch(70.5% .015 286.067)",
  },
};

const cssName = (key) => "--ui-" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

export function applyUiTheme(t = theme) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(t.ui)) root.style.setProperty(cssName(key), value);
}
