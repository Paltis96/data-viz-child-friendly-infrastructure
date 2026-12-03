<template>
  <button
    class="transition-all inline-flex gap-2 items-center rounded  text-sm font-medium"
    :class="
      [colorClass[variant]],
      block ? 'w-full justify-center' : '',
      rounded ? 'rounded-full' : 'rounded-md',
      small ? 'px-2.5 py-2.5' : 'px-3.5 py-2.5'
    "
  >
    <slot></slot>
    {{ label }}
  </button>
</template>

<script setup>
import { defineProps } from "vue";

const props = defineProps({
  label: { type: String, required: false },
  variant: { type: String, default: "main", required: false },
  block: { type: Boolean, required: false },
  rounded: { type: Boolean, required: false },
  small: { type: Boolean, required: false },
});

const colorClass = {
  neutral: "bg-neutral/20 hover:bg-neutral/40 text-fg-strong",
  main: "bg-accent hover:bg-accent-hover text-on-accent",
};
</script>
