<script setup lang="ts">
import { inject } from "vue";
import { backdropKey } from "../backdrop";
import { gameIds, games } from "../data/games";
import { sourcesFor } from "../data/judgements";
import { profiles } from "../data/profiles";
import { day } from "../format";
import ClaimLabel from "../result/ClaimLabel.vue";

inject(backdropKey)!.value = { background: "#fff", text: "var(--ink)" };

const facts = [
  {
    question: "Why does 240 fps need a better processor?",
    answer:
      "The processor prepares every frame before the graphics card draws it. At 60 fps it has about 17 milliseconds for each one. At 240 fps it has about 4.",
    background: "#ffc629",
    text: "#1d1246",
  },
  {
    question: "Do I need a graphics card at all?",
    answer:
      "Not for films, browsing or light games. Some processors have graphics built in that are good enough for those.",
    background: "#ff6652",
    text: "#1d1246",
  },
  {
    question: "Will I see 240 fps on my screen?",
    answer: "Only if the screen refreshes 240 times a second. A 60 Hz screen shows 60, whatever the PC does.",
    background: "#8ad4ff",
    text: "#1d1246",
  },
  {
    question: "Can I build it myself?",
    answer:
      "Yes, with a screwdriver, a free afternoon and the manuals. The parts on every list here fit together. Many shops also build a PC from parts you buy there, for a fee.",
    background: "#58b947",
    text: "#1d1246",
  },
  {
    question: "Are the prices right?",
    answer:
      "They were right on the day shown with each PC. Prices change every day, so open the link before you decide, and compare a few shops.",
    background: "#6a43e0",
    text: "#fff",
  },
  {
    question: "Why this part and not a similar one?",
    answer:
      "We take the cheapest part on a short list that does the job. The list has one or two of each kind, so a similar part on sale can be just as good.",
    background: "#1d1246",
    text: "#fff",
  },
];

const readOn = day(sourcesFor("cyberpunk")[0].source.read);
</script>

<template>
  <div class="page">
    <h1>Good to know</h1>
    <div class="facts">
      <section v-for="fact in facts" :key="fact.question" :style="{ background: fact.background, color: fact.text }">
        <h2>{{ fact.question }}</h2>
        <p>{{ fact.answer }}</p>
      </section>
    </div>

    <section class="labels">
      <h2>How sure we are</h2>
      <div class="pair">
        <p>
          <ClaimLabel label="Measured" /> Somebody ran this part in this game and published the result, with the
          hardware and the settings. We show their number and link to it.
        </p>
        <p>
          <ClaimLabel label="Estimate" /> We found no such test, so we worked it out from others. We say how, and we
          show no number of our own. When we are not sure, we pick the stronger part.
        </p>
      </div>
      <p>
        We never count upscaling or generated frames, which many games use to look faster. Your own result will change
        with the settings, the map and the match.
      </p>
    </section>

    <section class="sources">
      <h2>Where it comes from</h2>
      <p>Every page behind our claims, last read on {{ readOn }}.</p>
      <div class="lists">
        <div v-for="game in gameIds" :key="game">
          <h3>{{ games[game].name }}</h3>
          <p>{{ games[game].settings }}.</p>
          <ul>
            <li v-for="{ source, label } in sourcesFor(game)" :key="source.url">
              <a :href="source.url" target="_blank" rel="noopener">{{ source.title }}</a> ({{ label.toLowerCase() }})
            </li>
          </ul>
        </div>
        <div>
          <h3>Photos, music, video and 3D</h3>
          <p>What the programs themselves ask for.</p>
          <ul>
            <li v-for="profile in profiles" :key="profile.name">
              <a :href="profile.basis.sources[0].url" target="_blank" rel="noopener">{{
                profile.basis.sources[0].title
              }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  padding-top: clamp(0.75rem, 3vh, 2.25rem);
}

h1,
.labels,
.sources {
  margin-inline: var(--edge);
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 2rem;
}

.facts section {
  padding: 1.75rem var(--edge) 3rem;
}

.facts h2 {
  font-size: 1.875rem;
}

.facts p {
  margin-top: 0.875rem;
}

.labels,
.sources {
  display: grid;
  gap: 1.25rem;
  margin-block: 4rem;
}

.labels > p,
.sources > p {
  max-width: 64ch;
}

.pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem clamp(2rem, 6vw, 6rem);
  font-size: 1.25rem;
}

.pair p {
  max-width: 50ch;
}

.pair .label {
  margin-right: 0.375rem;
}

.lists {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
  gap: 2.25rem clamp(1.5rem, 4vw, 4rem);
}

h3 {
  font-size: 1.375rem;
  font-weight: 900;
}

ul {
  margin-top: 0.5rem;
  padding: 0;
  list-style: none;
}

li {
  margin-top: 0.375rem;
}

@media (max-width: 60rem) {
  .facts {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 40rem) {
  .facts,
  .pair {
    grid-template-columns: 1fr;
  }
}
</style>
