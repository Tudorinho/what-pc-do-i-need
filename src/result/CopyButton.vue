<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ text: string }>();
const said = ref("");
let timer = 0;

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text);
    said.value = "Copied";
  } catch {
    said.value = "Your browser did not allow copying";
  }
  clearTimeout(timer);
  timer = window.setTimeout(() => (said.value = ""), 2500);
}
</script>

<template>
  <button type="button" @click="copy">
    <span class="face"><slot /></span>
    <span class="said" role="status">{{ said }}</span>
  </button>
</template>

<style scoped>
button {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.said:not(:empty) {
  display: inline-block;
  margin-left: 0.5rem;
  font-weight: 700;
}
</style>
