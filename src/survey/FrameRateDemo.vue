<script setup lang="ts">
import { computed } from "vue";

/**
 * The same movement at different frame rates, slowed down. Each dot is one picture out of a tenth of a second, and the
 * ball jumps from one to the next.
 */
const props = defineProps<{ fps: number }>();

const START = 70;
const TRAVEL = 260;
const pictures = computed(() => Math.round(props.fps / 10));
const dots = computed(() =>
  Array.from({ length: pictures.value }, (_, i) => START + (i * TRAVEL) / (pictures.value - 1)),
);
</script>

<template>
  <svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle v-for="x in dots" :key="x" class="dot" :cx="x" cy="150" r="13" />
    <circle
      class="ball"
      :cx="START"
      cy="250"
      r="34"
      :style="{ '--travel': `${TRAVEL}px`, animationTimingFunction: `steps(${pictures}, jump-none)` }"
    />
  </svg>
</template>

<style scoped>
.dot {
  fill: #fff;
  opacity: 0.45;
}

.ball {
  fill: var(--sun);
  animation: cross 2.4s infinite;
}

@keyframes cross {
  to {
    transform: translateX(var(--travel));
  }
}

@media (prefers-reduced-motion: reduce) {
  .ball {
    animation: none;
  }
}
</style>
