<template>
  <AccordionRoot type="single" collapsible class="w-full">
    <AccordionItem v-for="(item, idx) in data" :key="idx" :value="String(idx)" class="pb-4 px-2">
      <AccordionHeader as="h2">
        <AccordionTrigger
          class="group flex w-full cursor-pointer items-center justify-between gap-1.5 bg-surface-raised px-4 py-2 text-left font-medium text-fg-strong md:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {{ item.title }}
          <IconPlusCircle class="block size-5 shrink-0 group-data-[state=open]:hidden" />
          <IconMinusCircle class="hidden size-5 shrink-0 group-data-[state=open]:block" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="answer overflow-hidden">
        <p v-for="(descr, didx) in item.descr" :key="didx" class="px-4 pt-4 text-sm text-fg">
          {{ descr }}
        </p>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>

<script setup>
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from "reka-ui";
import IconPlusCircle from "./icons/IconPlusCircle.vue";
import IconMinusCircle from "./icons/IconMinusCircle.vue";
defineProps(["data"]);
</script>

<style scoped>
.answer[data-state="open"] {
  animation: open 200ms ease-out;
}
.answer[data-state="closed"] {
  animation: close 200ms ease-out;
}
@keyframes open {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}
@keyframes close {
  from {
    height: var(--reka-accordion-content-height);
  }
  to {
    height: 0;
  }
}
</style>
