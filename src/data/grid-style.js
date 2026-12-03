import LucideStar from "@/components/icons/LucideStar.vue";
import LucideFerrisWheel from "@/components/icons/LucideFerrisWheel.vue";
import LucideGraduationCap from "@/components/icons/LucideGraduationCap.vue";
import LucideStethoscope from "@/components/icons/LucideStethoscope.vue";
import LucideTrees from "@/components/icons/LucideTrees.vue";
import LucideFactory from "@/components/icons/LucideFactory.vue";
import LucideSiren from "@/components/icons/LucideSiren.vue";

const ramp = (input, colors) => ["interpolate", ["linear"], input, ...colors.flatMap((color, i) => [i * 25, color])];
const good = (name) => ["get", name];
const bad = (name) => ["-", 100, ["get", name]]; // stored as "how bad"

// one gradient per attribute; colours are ColorBrewer ramps as published in d3-scale-chromatic.
// accent is the ramp's own strong colour, used for the chart and the controls while it is picked
export const gradients = [
    { key: "SCORE", label: "Загальна оцінка", icon: LucideStar, color: ramp(good("SCORE"), ["#d7191c", "#fdae61", "#ffffc0", "#a6d96a", "#1a9641"]) },
    { key: "ENTERTAINMENT", label: "Розваги", icon: LucideFerrisWheel, accent: "#9e047d", color: ramp(good("ENTERTAINMENT"), ["#fddad7", "#faa1b5", "#e6499b", "#9e047d", "#49006a"]) },
    { key: "EDUCATION", label: "Освіта", icon: LucideGraduationCap, accent: "#1a67ad", color: ramp(good("EDUCATION"), ["#d9e8f5", "#a1cae3", "#539dcc", "#1a67ad", "#08306b"]) },
    { key: "MEDICINE", label: "Медицина", icon: LucideStethoscope, accent: "#bf171b", color: ramp(good("MEDICINE"), ["#fed7c7", "#fc9678", "#f34e39", "#bf171b", "#67000d"]) },
    { key: "RECREATION", label: "Озеленення", icon: LucideTrees, accent: "#18823d", color: ramp(good("RECREATION"), ["#def2d9", "#a4da9f", "#56b567", "#18823d", "#00441b"]) },
    // the two negative groups run dark to light: the bad places are the ones to show
    { key: "CONTRARIETY", label: "Придатність", icon: LucideFactory, negative: true, accent: "#c84303", color: ramp(bad("CONTRARIETY"), ["#7f2704", "#c84303", "#f57724", "#fdb271", "#fee1c4"]) },
    { key: "CRIME", label: "Безпека", icon: LucideSiren, negative: true, accent: "#63459d", color: ramp(bad("CRIME"), ["#3f007d", "#63459d", "#8c88bf", "#bfbfdd", "#eae9f3"]) },
];

const hovered = ["boolean", ["feature-state", "hover"], false];

export const gridFill = {
    id: "grid",
    type: "fill",
    source: "grid",
    "source-layer": "grid",
    paint: {
        "fill-color": gradients[0].color,
        "fill-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            10,
            ["case", hovered, 1, 0.8],
            16,
            ["case", hovered, 1, 0.25],
        ],
        "fill-antialias": false,
    },
};

const gridHover = {
    id: "grid-hover",
    type: "line",
    source: "grid",
    "source-layer": "grid",
    paint: {
        "line-color": "#ffffff",
        "line-width": 2,
        "line-opacity": ["case", hovered, 1, 0],
    },
};

const gridSelected = {
    id: "grid-selected",
    type: "line",
    source: "grid",
    "source-layer": "grid",
    paint: {
        "line-color": "#08a0f7",
        "line-width": 3,
    },
    filter: ["==", ["id"], -1],
};

export const gridOverlays = [gridHover, gridSelected];
