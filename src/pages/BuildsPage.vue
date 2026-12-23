<script setup lang="ts">
import { inject } from "vue";
import { backdropKey } from "../backdrop";
import { presets } from "../data/presets";
import type { Slot } from "../data/types";
import { recommend } from "../engine/recommend";
import { lei } from "../format";
import ClaimLabel from "../result/ClaimLabel.vue";
import { slots } from "../result/slots";
import { toQuery } from "../survey/address";

inject(backdropKey)!.value = { background: "#fff", text: "var(--ink)" };

const builds = presets
  .map(({ title, answers }) => ({ title, build: recommend(answers), to: { path: "/", query: toQuery(answers) } }))
  .sort((a, b) => a.build.total - b.build.total);
const dearest = Math.max(...builds.map(({ build }) => build.total));
const key = Object.keys(slots) as Slot[];
</script>

<template>
  <div class="page">
    <h1>Eight PCs, side by side</h1>
    <p class="intro">
      The longer the band, the dearer the PC. The colours show where the money goes. Open one to see its parts and why
      they are there.
    </p>
    <ul class="key" aria-label="What the colours mean">
      <li v-for="slot in key" :key="slot" :style="{ '--block': slots[slot].background }">{{ slots[slot].name }}</li>
    </ul>
    <ul class="builds">
      <li v-for="{ title, build, to } in builds" :key="title">
        <RouterLink :to="to">
          <span class="title">{{ title }}</span>
          <span class="price">About {{ lei(build.total) }} <ClaimLabel v-if="build.label" :label="build.label" /></span>
          <span class="band" aria-hidden="true" :style="{ width: `${(build.total / dearest) * 100}%` }">
            <span
              v-for="{ part } in build.parts"
              :key="part.slot"
              :style="{ flexGrow: part.price.lei, background: slots[part.slot].background }"
            />
          </span>
        </RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.page {
  padding: clamp(0.75rem, 3vh, 2.25rem) var(--edge) 4rem;
}

.intro {
  max-width: 56ch;
  margin-top: 1.25rem;
  font-size: 1.25rem;
}

ul {
  padding: 0;
  list-style: none;
}

.key {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.375rem;
  margin-top: 1.5rem;
  font-size: 1rem;
}

.key li::before {
  content: "";
  display: inline-block;
  width: 0.875rem;
  height: 0.875rem;
  margin-right: 0.4375rem;
  background: var(--block);
  vertical-align: -0.0625rem;
}

.builds {
  margin-top: 2rem;
}

.builds a {
  display: grid;
  grid-template: "title band" auto "price band" auto / minmax(16rem, 1fr) 3fr;
  align-items: center;
  column-gap: 2rem;
  padding-block: 0.875rem;
  text-decoration: none;
}

.title {
  grid-area: title;
  align-self: end;
  font-size: 1.625rem;
  font-weight: 900;
  line-height: 1.05;
}

.price {
  grid-area: price;
  align-self: start;
  margin-top: 0.375rem;
}

.price .label {
  margin-left: 0.375rem;
}

.band {
  grid-area: band;
  display: flex;
  height: 5.25rem;
  transform-origin: left;
  transition: height 0.25s var(--ease);
}

.band span {
  flex-basis: 0;
}

.builds a:hover .title {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.builds a:hover .band {
  height: 6.25rem;
}

/* The row keeps its height while the band grows. */
.builds li {
  min-height: 8rem;
}

@media (max-width: 47.5rem) {
  .builds a {
    grid-template: "title" auto "price" auto "band" auto / 1fr;
    row-gap: 0.25rem;
  }

  .band,
  .builds a:hover .band {
    height: 3.5rem;
    margin-top: 0.5rem;
  }
}
</style>
