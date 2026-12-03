<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-overlay/50" />
      <DialogContent
        :aria-describedby="undefined"
        class="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-lg bg-surface p-6 shadow-lg md:w-xl"
      >
        <DialogTitle class="text-xl font-bold sm:text-2xl text-fg-strong">
          {{ title }}
        </DialogTitle>

        <div class="mt-4 w-full h-112.5 overflow-y-scroll">
          <slot> </slot>
        </div>

        <footer class="mt-6 flex justify-end gap-2">
          <slot name="footer"></slot>
        </footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
<script setup>
import { DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from "reka-ui";

defineProps(["title"]);
const open = defineModel("open", { type: Boolean, default: false });
</script>
