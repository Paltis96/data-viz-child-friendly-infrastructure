<template>
  <AppMapCard v-if="data">
    <AppTooltip label="Закрити">
      <button
        class="absolute top-4 right-4 z-10 cursor-pointer rounded-md text-fg-subtle hover:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label="Закрити"
        @click="emit('close')"
      >
        <LucideX class="size-5" />
      </button>
    </AppTooltip>
    <div class="relative h-64 md:h-72">
      <Radar :data="chart" :options="options" :plugins="[labelBoxes]" />
      <!-- one can be on; switching it off gives undefined, which the app reads as the total score -->
      <ToggleGroupRoot
        type="single"
        :model-value="active"
        class="absolute inset-0"
        @update:model-value="(key) => emit('select', key)"
      >
        <template v-for="(group, i) in groups" :key="group.key">
          <!-- 4px of padding around the place Chart.js gave the label -->
          <ToggleGroupItem
            v-if="boxes[i]"
            :value="group.key"
            class="absolute flex cursor-pointer flex-col rounded-md p-1 text-sm leading-[1.2] hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            :class="sides[boxes[i].side]"
            :style="{
              left: boxes[i].left - 4 + 'px',
              top: boxes[i].top - 4 + 'px',
              width: boxes[i].width + 8 + 'px',
            }"
          >
            <span class="whitespace-nowrap text-fg-muted">{{ group.label }}</span>
            <span class="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-fg-strong">
              <component
                :is="group.icon"
                class="size-4"
                :class="group.key === active ? 'text-accent' : 'text-fg-muted'"
                aria-hidden="true"
              />
              {{ group.value }}
            </span>
          </ToggleGroupItem>
        </template>
      </ToggleGroupRoot>
    </div>
  </AppMapCard>
</template>

<script setup>
import { computed, ref } from "vue";
import { Chart, RadarController, RadialLinearScale, PointElement, LineElement, Filler } from "chart.js";
import { Radar } from "vue-chartjs";
import { ToggleGroupItem, ToggleGroupRoot } from "reka-ui";
import AppMapCard from "./MapCard.vue";
import AppTooltip from "./AppTooltip.vue";
import LucideX from "./icons/LucideX.vue";
import { gradients } from "@/data/grid-style";
import { theme } from "@/theme";

Chart.register(RadarController, RadialLinearScale, PointElement, LineElement, Filler);

const props = defineProps(["data", "color", "active"]);
const emit = defineEmits(["close", "select"]);
const { ui } = theme;
const family = getComputedStyle(document.body).fontFamily;

// the negative groups are stored as "how bad", so they are shown as 100 minus the value
const groups = computed(() =>
  gradients
    .filter((group) => group.key !== "SCORE")
    .map((group) => ({
      ...group,
      value: group.negative ? 100 - props.data[group.key] : props.data[group.key],
    }))
);

const chart = computed(() => {
  const color = props.color ?? ui.valuePrice;
  return {
    // invisible two-line labels: Chart.js keeps the room, the labels themselves are HTML
    labels: groups.value.map((group) => [group.label, ""]),
    datasets: [
      {
        data: groups.value.map((group) => group.value),
        borderColor: color,
        borderWidth: 2,
        backgroundColor: `color-mix(in srgb, ${color} 35%, transparent)`,
        pointBackgroundColor: color,
        pointBorderWidth: 0,
        pointRadius: 3,
      },
    ],
  };
});

const options = {
  maintainAspectRatio: false,
  events: [],
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: { stepSize: 25, display: false },
      backgroundColor: ui.surfaceRaised,
      grid: { color: ui.line },
      angleLines: { color: ui.line },
      pointLabels: { color: "transparent", font: { size: 14, family } },
    },
  },
};

// where Chart.js placed each label: side is -1 left of the chart, 0 above or below, 1 right
const boxes = ref([]);
const sides = { "-1": "items-end", 0: "items-center", 1: "items-start" };
const labelBoxes = {
  id: "labelBoxes",
  afterLayout({ data, scales: { r } }) {
    boxes.value = data.labels.map((_, i) => {
      const box = r.getPointLabelPosition(i);
      const middle = (box.left + box.right) / 2;
      return {
        left: box.left,
        top: box.top,
        width: box.right - box.left,
        side: Math.sign(Math.round(middle - r.xCenter)),
      };
    });
  },
};
</script>
