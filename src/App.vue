<script setup lang="ts">
import { provide, ref } from "vue";
import SiteHeader from "./SiteHeader.vue";
import { backdropKey, type Backdrop } from "./backdrop";

/** The colour behind the header and the question. It is the colour of the last panel that was picked. */
const backdrop = ref<Backdrop>({ background: "#fff", text: "var(--ink)" });
provide(backdropKey, backdrop);
</script>

<template>
  <div class="site" :style="{ background: backdrop.background, color: backdrop.text }">
    <SiteHeader />
    <main><RouterView /></main>
  </div>
  <footer>
    Prices are from eMAG on the day shown with each PC. This site sells nothing, and it is not connected to the shops,
    the makers of the parts or the makers of the games.
  </footer>
</template>

<style>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

footer {
  padding: 1.5rem var(--edge) 2rem;
  background: var(--ink);
  color: #fff;
  font-size: 1rem;
}
</style>
