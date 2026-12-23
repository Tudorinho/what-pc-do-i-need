<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, useTemplateRef, watch, watchEffect } from "vue";
import { backdropKey } from "../backdrop";
import type { Answers, Slot } from "../data/types";
import { recommend } from "../engine/recommend";
import { day, lei } from "../format";
import { setTitle } from "../router";
import { toQuery } from "../survey/address";
import { withoutLast } from "../survey/questions";
import ClaimEvidence from "./ClaimEvidence.vue";
import ClaimLabel from "./ClaimLabel.vue";
import CopyButton from "./CopyButton.vue";
import MoneyBand from "./MoneyBand.vue";
import PartDetails from "./PartDetails.vue";
import { partsAsText } from "./share";

const props = defineProps<{ answers: Answers }>();

const build = computed(() => recommend(props.answers));
const parts = computed(() => build.value.parts.map(({ part }) => part));
const exactTotal = computed(() => parts.value.reduce((sum, part) => sum + part.price.lei, 0));

const dearest = () => parts.value.reduce((a, b) => (b.price.lei > a.price.lei ? b : a)).slot;
const open = ref<Slot>(dearest());
watch(build, () => (open.value = dearest()));
const openItem = computed(() => build.value.parts.find(({ part }) => part.slot === open.value) ?? build.value.parts[0]);

/** On a phone the details are below the list, so bring them into view when a part is picked. */
async function show(slot: Slot) {
  open.value = slot;
  await nextTick();
  document.getElementById("open-part")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

const back = computed(() => ({ path: "/", query: toQuery(withoutLast(props.answers)) }));
const address = computed(() => {
  const url = new URL(import.meta.env.BASE_URL, location.origin);
  url.search = new URLSearchParams(toQuery(props.answers)).toString();
  return url.href;
});

inject(backdropKey)!.value = { background: "#fff", text: "var(--ink)" };
watchEffect(() => setTitle(build.value.title));

const heading = useTemplateRef("heading");
onMounted(() => {
  // Only after a survey. Someone who opened a link starts at the top of the page as usual.
  if (history.state?.back) heading.value?.focus({ preventScroll: true });
});
</script>

<template>
  <article>
    <h1 ref="heading" tabindex="-1">{{ build.title }}</h1>
    <p v-if="build.missed" class="missed">{{ build.missed }}</p>
    <p class="total">
      <span
        >About <strong>{{ lei(build.total) }}</strong></span
      >
      <ClaimLabel v-if="build.label" :label="build.label" />
    </p>
    <p class="guide">This is where the money goes. Pick a part to see why it is there.</p>

    <MoneyBand :open="open" :parts="parts" @pick="show" />

    <div class="columns">
      <PartDetails :item="openItem" :exact-total="exactTotal" />
      <div class="notes">
        <p v-if="build.screen">{{ build.screen }}</p>
        <p v-if="build.also">{{ build.also }}</p>
        <p>
          {{ build.upgrade.text }}
          <template v-if="build.upgrade.lei">
            That costs about <strong>{{ lei(build.upgrade.lei) }}</strong> more.</template
          >
        </p>
        <p>
          The total has no screen, Windows, keyboard or mouse in it. Prices are from eMAG on
          {{ day(build.oldestPrice) }}.
        </p>
      </div>
    </div>

    <section v-if="build.evidence.length" class="why">
      <h2>Why we think it’s fast enough</h2>
      <div class="claims">
        <ClaimEvidence v-for="claim in build.evidence" :key="claim.about" v-bind="claim" />
      </div>
    </section>

    <div class="actions">
      <CopyButton :text="partsAsText(build)">Copy the parts list</CopyButton>
      <CopyButton :text="address">Copy the link</CopyButton>
      <RouterLink :to="back">Change the last answer</RouterLink>
      <RouterLink to="/">Start again</RouterLink>
    </div>
  </article>
</template>

<style scoped>
article {
  padding: clamp(0.75rem, 3vh, 2.25rem) var(--edge) 4rem;
}

h1 {
  max-width: 22ch;
  font-size: clamp(2.375rem, 5vw, 4.5rem);
}

.missed {
  max-width: 60ch;
  margin-top: 1.25rem;
  padding: 1rem 1.25rem;
  background: var(--sun);
  font-size: 1.25rem;
}

.total {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-top: 1.25rem;
  font-size: 1.75rem;
  line-height: 1.1;
}

.guide {
  margin: 0.5rem 0 1.5rem;
}

.columns {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 2.5rem clamp(2rem, 6vw, 6rem);
  margin-top: 2rem;
}

.notes {
  display: grid;
  align-content: start;
  gap: 0.875rem;
  max-width: 50ch;
}

.why {
  margin-top: 3.5rem;
}

.claims {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 2rem clamp(2rem, 6vw, 6rem);
  margin-top: 1.5rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  margin-top: 3.5rem;
}

@media (max-width: 47.5rem) {
  .columns,
  .claims {
    grid-template-columns: 1fr;
  }
}
</style>
