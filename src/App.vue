<template>
  <TooltipProvider :delay-duration="300">
    <AppPreloader v-if="!loaded || failed" :failed="failed" />
    <AppModal v-model:open="showModal" title="Питання та відповіді">
      <template #default>
       <FAQ :data="q" />
      </template>
      <template #footer>
        <DialogClose as-child>
          <AppButton label="Закрити"> </AppButton>
        </DialogClose>
      </template>
    </AppModal>
    <div
      class="absolute z-10 bottom-0 md:bottom-5 md:left-5 flex flex-col md:gap-2 max-sm:w-full"
      :style="{ '--ui-accent': active.accent }"
    >
      <MapInfo
        :data="mapInfo"
        :color="active.accent"
        :active="attribute"
        @close="map.clearSelection()"
        @select="(key) => (attribute = key ?? gradients[0].key)"
      />
      <MapLegend :layer="activeFill" :step="5" @filter="(e) => (scoreFilter = e)">
        <template #title>
          <AppSelect v-model="attribute" :items="gradients" label="Показник" />
        </template>
        <AppTooltip label="Питання та відповіді">
          <AppButton
            rounded
            small
            variant="neutral"
            aria-label="Питання та відповіді"
            @click="showModal = true"
          >
            <LucideMessageCircleQuestion />
          </AppButton>
        </AppTooltip>
      </MapLegend>
    </div>
    <AppMap
      ref="map"
      @click-feature="(e) => (mapInfo = e)"
      @loaded="loaded = true"
      @failed="failed = true"
      :filter="scoreFilter"
      :color="activeFill.paint['fill-color']"
    />
  </TooltipProvider>
</template>

<script setup>
import { computed, ref } from "vue";
import { DialogClose, TooltipProvider } from "reka-ui";

import AppMap from "./components/AppMap.vue";
import MapLegend from "./components/MapLegend.vue";
import MapInfo from "./components/MapInfo.vue";
import AppModal from "./components/AppModal.vue";
import AppButton from "./components/AppButton.vue";
import AppSelect from "./components/AppSelect.vue";
import AppTooltip from "./components/AppTooltip.vue";
import LucideMessageCircleQuestion from "./components/icons/LucideMessageCircleQuestion.vue";
import AppPreloader from "./components/AppPreloader.vue";
import FAQ from "./components/FAQ.vue";
import faq from "./data/faq.json";
import { gridFill, gradients } from "./data/grid-style";
const attribute = ref(gradients[0].key);
const active = computed(() => gradients.find((gradient) => gradient.key === attribute.value));
const activeFill = computed(() => ({
  ...gridFill,
  paint: { ...gridFill.paint, "fill-color": active.value.color },
}));
const map = ref(null);
const mapInfo = ref(null);
const scoreFilter = ref(null);
const showModal = ref(false);
const loaded = ref(false);
const failed = ref(false);
const q = faq;
</script>
