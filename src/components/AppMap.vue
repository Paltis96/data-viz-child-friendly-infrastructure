<template>
  <div class="w-full h-full" ref="container"></div>
</template>

<script setup>
import { Map, addProtocol } from "maplibre-gl";
import { Protocol } from "pmtiles";
import { style } from "@/data/style.js";
import { ref, onMounted, shallowRef, markRaw, watch } from "vue";
import { useWindowSize } from "@vueuse/core";
import { latLngToCell, cellToLatLng, cellToParent, cellToCenterChild, cellToChildren, getResolution } from "h3-js";

const { width, height } = useWindowSize();
const emit = defineEmits(["clickFeature", "loaded", "failed"]);
const props = defineProps(["filter", "color"]);
const container = ref(null);
const map = shallowRef(null);
const selectedFeature = ref(null);

const GRID = { source: "grid", sourceLayer: "grid" };

// same zoom breaks as LEVELS in scripts/build_grid_tiles.py
const h3Level = (zoom) => (zoom < 11 ? 8 : zoom < 13 ? 9 : 10);

let protocol = new Protocol({ metadata: true });

addProtocol("pmtiles", protocol.tile);

function select(feature, cell) {
  map.value.setFilter("grid-selected", ["==", ["id"], feature.id]);
  selectedFeature.value = { id: feature.id, cell };
  emit("clickFeature", feature.properties);
}

// H3 cell of a drawn hexagon, from the middle of its outline
function cellOf(feature) {
  const ring = feature.geometry.coordinates[0].slice(0, -1);
  const lng = ring.reduce((sum, point) => sum + point[0], 0) / ring.length;
  const lat = ring.reduce((sum, point) => sum + point[1], 0) / ring.length;
  return latLngToCell(lat, lng, h3Level(map.value.getZoom()));
}

function featureOf(cell) {
  const [lat, lng] = cellToLatLng(cell);
  return map.value.queryRenderedFeatures(map.value.project([lng, lat]), { layers: ["grid"] })[0];
}

// after a zoom into another H3 level: move the selection to the parent (zoom out) or a child (zoom in)
function followSelection() {
  const selected = selectedFeature.value;
  const level = h3Level(map.value.getZoom());
  if (!selected || level === getResolution(selected.cell)) return;

  const cells =
    level < getResolution(selected.cell)
      ? [cellToParent(selected.cell, level)]
      : [cellToCenterChild(selected.cell, level), ...cellToChildren(selected.cell, level)];
  for (const cell of cells) {
    const feature = featureOf(cell);
    if (feature) return select(feature, cell);
  }
  clearSelection();
}

function clearSelection() {
  map.value.setFilter("grid-selected", ["==", ["id"], -1]);
  selectedFeature.value = null;
  emit("clickFeature", null);
}
defineExpose({ clearSelection });

function calcShift() {
  let h = 0;
  if (width.value <= 768) {
    const bounds = map.value.getBounds();
    h = (bounds.getNorth() - bounds.getSouth()) /4;
  }
  return h;
}

watch(
  () => props.color,
  (color) => map.value.setPaintProperty("grid", "fill-color", color)
);
watch(
  () => props.filter,
  (filter) => {
    for (const id of ["grid", "grid-hover"]) map.value.setFilter(id, filter);

    const selected = selectedFeature.value;
    const stillShown =
      selected &&
      map.value
        .querySourceFeatures("grid", { sourceLayer: "grid", filter })
        .some((f) => f.id === selected.id);
    if (selected && !stillShown) clearSelection();
  }
);
onMounted(() => {
  map.value = markRaw(
    new Map({
      container: container.value,
      style: style,
      center: [30.49354, 50.44423],
      zoom: 11,
      maxZoom: 15,
      minZoom: 10,
      maxBounds: [
        [30.11529, 50.16268],
        [30.95087, 50.65882],
      ],     
      // disable 3D
      pitch: 0,
      maxPitch: 0,
      bearing: 0,
      dragRotate: false,
      pitchWithRotate: false
    })
  );
  let loaded = false;
  const slowTimer = setTimeout(() => !loaded && emit("failed"), 30000);
  map.value.on("error", (e) => {
    if (e.sourceId === "protomaps" || e.sourceId === "grid") emit("failed");
  });
  map.value.on("load", () => {
    loaded = true;
    clearTimeout(slowTimer);
    emit("loaded");
  });
  map.value.on("click", clearSelection);
  map.value.on("click", "grid", (e) => {
    const feature = e.features[0];
    map.value.easeTo({ center: [e.lngLat.lng, e.lngLat.lat - calcShift()] });
    select(feature, cellOf(feature));
  });
  // the new level's tiles are drawn once the map is idle
  map.value.on("zoomend", () => map.value.once("idle", followSelection));

  let hoveredId = null;
  const setHover = (id) => {
    if (id === hoveredId) return;
    if (hoveredId !== null)
      map.value.setFeatureState({ ...GRID, id: hoveredId }, { hover: false });
    if (id !== null)
      map.value.setFeatureState({ ...GRID, id }, { hover: true });
    hoveredId = id;
  };
  map.value.on("mousemove", "grid", (e) => {
    map.value.getCanvas().style.cursor = "pointer";
    setHover(e.features[0].id);
  });
  map.value.on("mouseleave", "grid", () => {
    map.value.getCanvas().style.cursor = "";
    setHover(null);
  });
});
</script>
