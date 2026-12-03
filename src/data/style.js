import { dataStyle } from "./data-style";
import { theme } from "@/theme";

const url = "pmtiles://" + import.meta.env.BASE_URL + 'basemap.pmtiles'
const glyphsUrl = new URL(import.meta.env.BASE_URL, window.location.href).href + 'fonts/{fontstack}/{range}.pbf'
const firstLabel = theme.basemap.findIndex((layer) => layer.type === "symbol")

export const style = {
    "version": 8,
    "sources": {
        "protomaps": {
            "type": "vector",
            "url": url
        }, ...dataStyle.sources
    },
    "layers": [
        ...theme.basemap.slice(0, firstLabel),
        ...dataStyle.below,
        ...theme.basemap.slice(firstLabel),
        ...dataStyle.layers,
    ],
    "glyphs": glyphsUrl
}
