<script setup lang="ts">
import { computed } from "vue";
import FrameRateDemo from "./FrameRateDemo.vue";
import { panels } from "./drawings";
import type { Option } from "./questions";

const props = defineProps<{ option: Option }>();
const look = computed(() => panels[props.option.value]);
</script>

<template>
  <button type="button" class="panel" :style="{ '--panel': look.background, '--text': look.text }">
    <FrameRateDemo v-if="typeof option.value === 'number'" class="drawing" :fps="option.value" />
    <!-- eslint-disable-next-line vue/no-v-html -- our own drawings, no outside input -->
    <svg
      v-else
      class="drawing"
      viewBox="0 0 400 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      v-html="look.drawing"
    />
    <span class="words">
      <span class="title">{{ option.title }}</span>
      <span class="detail">{{ option.detail }}</span>
    </span>
  </button>
</template>

<style scoped>
.panel {
  position: relative;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: var(--panel);
  color: var(--text);
  transition: flex-grow 0.45s var(--ease);
}

.panel:hover,
.panel:focus-visible {
  flex-grow: 1.45;
}

.panel:focus-visible {
  outline: 5px solid var(--text);
  outline-offset: -9px;
}

/* No height of its own, or the drawing would push the words off the screen. */
.drawing {
  flex: 1 1 0;
  width: 100%;
  height: 0;
  min-height: 0;
}

.words {
  position: relative;
  min-height: 9rem;
  padding: 1.25rem 1.25rem 1.75rem;
  background: var(--panel);
}

.title {
  display: block;
  font-size: clamp(1.5rem, 2.3vw, 2.25rem);
  font-weight: 900;
  line-height: 1;
}

.detail {
  display: block;
  margin-top: 0.5rem;
  font-size: 1rem;
  line-height: 1.3;
}

@media (max-width: 47.5rem) {
  .panel {
    flex-direction: row-reverse;
    min-height: 6.75rem;
  }

  .panel:hover,
  .panel:focus-visible {
    flex-grow: 1;
  }

  .drawing {
    flex: 0 0 38%;
    width: 38%;
    height: auto;
  }

  .words {
    flex: 1;
    align-self: center;
    min-height: 0;
    padding-block: 1rem;
  }

  .title {
    font-size: 1.375rem;
  }
}
</style>
