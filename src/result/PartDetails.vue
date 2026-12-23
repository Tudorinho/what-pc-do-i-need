<script setup lang="ts">
import { computed } from "vue";
import type { BuildPart } from "../engine/recommend";
import { euro, lei, partName } from "../format";
import { slots } from "./slots";

const props = defineProps<{ item: BuildPart; exactTotal: number }>();
const name = computed(() => partName(props.item.part.name));
const share = computed(() => Math.round((props.item.part.price.lei / props.exactTotal) * 100));
</script>

<template>
  <section id="open-part" aria-live="polite">
    <h2>{{ name.short }}</h2>
    <p>
      {{ slots[item.part.slot].name }}<template v-if="name.maker">: {{ name.maker }}</template
      >. {{ lei(item.part.price.lei) }}, {{ share }}% of the PC.
    </p>
    <p class="reason">{{ item.reason }}</p>
    <p class="shops">
      <a class="shop" :href="item.part.price.url" target="_blank" rel="noopener">See it on eMAG</a>
      <a v-if="item.part.price.euro" :href="item.part.price.euro.url" target="_blank" rel="noopener">
        {{ euro(item.part.price.euro.amount) }} on Alternate, in Germany
      </a>
    </p>
  </section>
</template>

<style scoped>
section {
  display: grid;
  gap: 0.75rem;
}

p {
  max-width: 50ch;
}

.reason {
  font-size: 1.3125rem;
}

.shops {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 0.5rem;
}

.shop {
  padding: 0.75rem 1.25rem;
  background: var(--ink);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}

.shop:hover {
  background: var(--violet);
}

.shop:focus-visible {
  outline-color: var(--ink);
}
</style>
