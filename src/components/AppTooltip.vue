<template>
  <TooltipRoot>
    <TooltipTrigger as-child>
      <slot></slot>
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        :side-offset="6"
        class="z-50 rounded-md bg-fg-strong px-2 py-1 text-xs font-medium text-surface shadow-md"
      >
        {{ label }}
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>

<script setup>
import { TooltipContent, TooltipPortal, TooltipRoot, TooltipTrigger } from "reka-ui";

defineProps({ label: { type: String, required: true } });
</script>
