<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useRoute, useRouter } from "vue-router";
import { parseAnswers, toQuery } from "../survey/address";
import { isComplete } from "../survey/questions";
import SurveyPanels from "../survey/SurveyPanels.vue";

const route = useRoute();
const router = useRouter();
const answers = computed(() => parseAnswers(route.query));
const finished = computed(() => (isComplete(answers.value) ? answers.value : null));

// An address with something we cannot read is replaced by the part we can.
watchEffect(() => {
  const clean = toQuery(answers.value);
  const same = Object.keys(route.query).length === Object.keys(clean).length;
  if (route.path === "/" && !same) router.replace({ path: "/", query: clean });
});
</script>

<template>
  <h1 v-if="finished">Your PC</h1>
  <SurveyPanels v-else :answers="answers" />
</template>
