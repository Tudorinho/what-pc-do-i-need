<script setup lang="ts">
import type { Basis } from "../data/types";
import ClaimLabel from "./ClaimLabel.vue";

defineProps<{ about: string; basis: Basis }>();
</script>

<template>
  <div class="claim">
    <h3>{{ about }} <ClaimLabel :label="basis.label" /></h3>
    <template v-if="basis.label === 'Measured'">
      <p>
        {{ Math.round(basis.fps) }} fps on average at {{ basis.resolution }}. Settings: {{ basis.settings }}. Tested
        together with a {{ basis.bench }}. {{ basis.note }}
      </p>
      <p>
        <a :href="basis.source.url" target="_blank" rel="noopener">{{ basis.source.title }}</a>
      </p>
    </template>
    <template v-else>
      <p>{{ basis.why }}</p>
      <p v-for="source in basis.sources" :key="source.url">
        <a :href="source.url" target="_blank" rel="noopener">{{ source.title }}</a>
      </p>
    </template>
  </div>
</template>

<style scoped>
.claim {
  display: grid;
  align-content: start;
  gap: 0.375rem;
  max-width: 50ch;
}

h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  font-size: 1.3125rem;
  font-weight: 900;
}
</style>
