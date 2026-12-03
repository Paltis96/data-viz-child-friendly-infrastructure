<template>
  <SelectRoot v-model="model">
    <SelectTrigger
      :aria-label="label"
      class="inline-flex w-full cursor-pointer items-center justify-between gap-x-1.5 rounded-md bg-surface px-3 py-2 text-sm font-semibold text-fg-strong shadow-xs inset-ring inset-ring-neutral/30 hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span class="flex items-center gap-2">
        <component :is="selected.icon" v-if="selected.icon" class="size-4 shrink-0 text-accent" aria-hidden="true" />
        <SelectValue />
      </span>
      <LucideChevronDown class="-mr-1 size-5 text-fg-subtle" />
    </SelectTrigger>
    <!-- kept in place so the list takes its colours from where the select sits -->
    <SelectPortal disabled>
      <SelectContent
        position="popper"
        :side-offset="4"
        class="z-50 w-(--reka-select-trigger-width) rounded-md bg-surface py-1 text-sm shadow-lg outline-1 outline-overlay/5"
      >
        <SelectViewport>
          <SelectItem
            v-for="item in items"
            :key="item.key"
            :value="item.key"
            class="group relative cursor-default py-2 pr-9 pl-3 text-fg-strong outline-none select-none data-highlighted:bg-accent data-highlighted:text-on-accent data-[state=checked]:font-semibold"
          >
            <SelectItemText>
              <span class="flex items-center gap-2">
                <component
                  :is="item.icon"
                  v-if="item.icon"
                  class="size-4 shrink-0 text-fg-muted group-data-[state=checked]:text-accent group-data-highlighted:text-on-accent group-data-highlighted:group-data-[state=checked]:text-on-accent"
                  aria-hidden="true"
                />
                {{ item.label }}
              </span>
            </SelectItemText>
            <SelectItemIndicator
              class="absolute inset-y-0 right-0 flex items-center pr-3 text-accent group-data-highlighted:text-on-accent"
            >
              <LucideCheck class="size-5" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<script setup>
import { computed } from "vue";
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from "reka-ui";
import LucideChevronDown from "./icons/LucideChevronDown.vue";
import LucideCheck from "./icons/LucideCheck.vue";

const props = defineProps({
  items: { type: Array, required: true },
  label: { type: String, required: true },
});
const model = defineModel({ type: String, required: true });
const selected = computed(() => props.items.find((item) => item.key === model.value));
</script>
