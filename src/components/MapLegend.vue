<template>
  <AppMapCard>
    <div class="flex justify-end items-center gap-2">
      <div class="w-full text-left text-base text-fg-strong"><slot name="title">{{ title }}</slot></div>
      <slot></slot>
    </div>

    <div class="flex flex-col w-full gap-2 mt-4">
      <SliderRoot
        v-model="range"
        :min="min"
        :max="max"
        :step="step"
        :min-steps-between-thumbs="1"
        thumb-alignment="overflow"
        class="relative flex h-3 w-full touch-none items-center select-none"
      >
        <SliderTrack
          class="relative h-3 grow overflow-hidden rounded-full"
          :style="{ background: gradient }"
        >
          <div
            v-for="stop in innerStops"
            :key="stop.value"
            class="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-surface"
            :style="{ left: percent(stop.value) }"
          ></div>
          <div class="absolute inset-y-0 left-0 bg-surface/70" :style="{ width: percent(range[0]) }"></div>
          <div class="absolute inset-y-0 right-0 bg-surface/70" :style="{ left: percent(range[1]) }"></div>
        </SliderTrack>
        <SliderThumb aria-label="Мінімум" :class="thumb" />
        <SliderThumb aria-label="Максимум" :class="thumb" />
      </SliderRoot>

      <div class="relative h-5 text-sm text-fg-muted">
        <span
          v-for="stop in innerStops"
          :key="stop.value"
          class="absolute -translate-x-1/2 whitespace-nowrap"
          :style="{ left: percent(stop.value) }"
        >
          {{ stop.value.toLocaleString("uk-UA") }}
        </span>
      </div>
    </div>
  </AppMapCard>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { watchDebounced } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import AppMapCard from "./MapCard.vue";

const props = defineProps({
  title: { type: String, required: false },
  layer: { type: Object, required: true },
  step: { type: Number, required: true },
});
const emit = defineEmits(["filter"]);

// fill-color is ["interpolate", ["linear"], input, value, colour, value, colour, ...]
const input = computed(() => props.layer.paint["fill-color"][2]);
const stops = computed(() => {
  const pairs = props.layer.paint["fill-color"].slice(3);
  const list = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const color = pairs[i + 1];
    list.push({ value: pairs[i], color: Array.isArray(color) ? color[1] : color });
  }
  return list;
});
const min = computed(() => stops.value[0].value);
const max = computed(() => stops.value.at(-1).value);
const innerStops = computed(() => stops.value.slice(1, -1));

const percent = (value) => `${((value - min.value) / (max.value - min.value)) * 100}%`;

const gradient = computed(
  () => `linear-gradient(90deg, ${stops.value.map((s) => `${s.color} ${percent(s.value)}`).join(", ")})`
);

const range = ref([min.value, max.value]);

// the ::after is an invisible 32px grab area around the 16px dot
const thumb =
  "block size-4 cursor-pointer rounded-full border-2 border-accent bg-surface shadow-md outline-none " +
  "focus-visible:ring-4 focus-visible:ring-accent/30 after:absolute after:-inset-2 after:rounded-full after:content-['']";

const filter = computed(() => [
  "all",
  [">=", input.value, range.value[0]],
  ["<=", input.value, range.value[1]],
]);

watchDebounced(filter, (value) => emit("filter", value), { debounce: 300 });
// another attribute: the range stays and applies to it straight away
watch(
  () => props.layer,
  () => emit("filter", filter.value)
);
</script>
