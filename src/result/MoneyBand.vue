<script setup lang="ts">
import type { AnyPart, Slot } from "../data/types";
import { lei } from "../format";
import { slots } from "./slots";

defineProps<{ parts: AnyPart[]; open: Slot }>();
defineEmits<{ pick: [slot: Slot] }>();
</script>

<template>
  <!-- One block per part, as wide as its share of the price. -->
  <div class="band" role="group" aria-label="Where the money goes">
    <button
      v-for="(part, i) in parts"
      :key="part.slot"
      type="button"
      class="block"
      :aria-expanded="open === part.slot"
      aria-controls="open-part"
      :style="{
        '--share': part.price.lei,
        '--block': slots[part.slot].background,
        '--text': slots[part.slot].text,
        animationDelay: `${i * 60}ms`,
      }"
      @click="$emit('pick', part.slot)"
    >
      <span class="name">{{ slots[part.slot].name }}</span>
      <span class="price">{{ lei(part.price.lei) }}</span>
    </button>
  </div>
</template>

<style scoped>
.band {
  display: flex;
  height: clamp(13rem, 36vh, 21rem);
}

.block {
  position: relative;
  flex: var(--share) 1 0;
  min-width: 2.875rem;
  overflow: hidden;
  background: var(--block);
  color: var(--text);
  transform-origin: bottom;
  transition: margin-top 0.25s var(--ease);
  animation: rise 0.7s var(--ease) backwards;
}

@keyframes rise {
  from {
    transform: scaleY(0);
  }
}

.name {
  position: absolute;
  bottom: 0.875rem;
  left: 0.75rem;
  font-size: clamp(1.0625rem, 1.7vw, 1.5rem);
  font-weight: 900;
  line-height: 1;
  white-space: nowrap;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.price {
  position: absolute;
  top: 0.875rem;
  right: 0.75rem;
  left: 0.875rem;
  overflow: hidden;
  font-size: 1rem;
  white-space: nowrap;
}

/* The open block stands taller than the rest. */
.block[aria-expanded="false"] {
  margin-top: 1.25rem;
}

.block:hover .name {
  text-decoration: underline;
}

.block:focus-visible {
  outline: 4px solid var(--text);
  outline-offset: -8px;
}

/* A block can be narrower than its price. */
.block {
  container-type: inline-size;
}

@container (max-width: 5.5rem) {
  .price {
    display: none;
  }
}

/* On a phone the blocks turn into rows, tall enough to tap, and the bar in each shows its share. */
@media (max-width: 47.5rem) {
  .band {
    flex-direction: column;
    height: auto;
    margin-inline: calc(var(--edge) * -1);
  }

  .block {
    flex: none;
    min-height: calc(3rem + var(--share) * 0.0055px);
    animation: none;
    container-type: normal;
  }

  .name {
    top: 0.875rem;
    bottom: auto;
    left: var(--edge);
    writing-mode: initial;
    transform: none;
  }

  .price {
    display: block;
    top: 0.875rem;
    right: var(--edge);
    left: auto;
  }

  .block[aria-expanded="false"] {
    margin-top: 0;
  }

  .block[aria-expanded="true"] {
    box-shadow: inset 0.5rem 0 currentColor;
  }
}
</style>
