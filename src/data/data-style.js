import mask from "@/data/kyiv-mask.json";
import { theme } from "@/theme";
import { gridFill, gridOverlays } from "./grid-style";

export const dataStyle = {
    "sources": {
        "grid": {
            "type": "vector",
            "url": "pmtiles://" + import.meta.env.BASE_URL + "grid.pmtiles",
        }, "mask": {
            "type": "geojson",
            "data": mask,
        }
    },
    // drawn under the basemap labels: the mask first, the grid over it
    "below": [
        {
            id: "mask",
            type: "fill",
            source: "mask",
            paint: {
                "fill-color": theme.data.mask,
                "fill-opacity": theme.data.maskOpacity,
            },
        },
        gridFill,
    ],
    "layers": gridOverlays,
}
