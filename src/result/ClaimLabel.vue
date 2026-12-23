<script setup lang="ts">
import type { Basis } from "../data/types";

defineProps<{ label: Basis["label"] }>();
</script>

<template>
  <span class="label" :class="{ measured: label === 'Measured' }">{{ label }}</span>
</template>

<style scoped>
/* Solid when somebody measured it, dashed when it is our own reasoning. */
.label {
  padding: 0.1875rem 0.625rem 0.25rem;
  border: 2px dashed currentColor;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0;
}

.measured {
  border-style: solid;
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}
</style>
