<script setup lang="ts">
import { computed, inject, nextTick, onMounted, useTemplateRef, watch, watchEffect } from "vue";
import { useRouter } from "vue-router";
import { backdropKey } from "../backdrop";
import AnswerPanel from "./AnswerPanel.vue";
import { toQuery } from "./address";
import { firstPanel, panels } from "./drawings";
import { nextQuestion, questionsFor, withAnswer, withoutLast, type Option, type PartialAnswers } from "./questions";

const props = defineProps<{ answers: PartialAnswers }>();
const router = useRouter();
const backdrop = inject(backdropKey)!;

const path = computed(() => questionsFor(props.answers));
const position = computed(() => path.value.findIndex(({ id }) => id === nextQuestion(props.answers)));
const question = computed(() => path.value[position.value]);
const previous = computed(() => ({ path: "/", query: toQuery(withoutLast(props.answers)) }));

watchEffect(() => {
  const last = path.value[position.value - 1];
  const value = last && props.answers[last.id];
  backdrop.value = value === undefined ? firstPanel : panels[value];
});

const heading = useTemplateRef("heading");
onMounted(() => {
  // Coming back from a result, not opening the site.
  if (history.state?.back || history.state?.forward) heading.value?.focus({ preventScroll: true });
});
watch(
  () => question.value?.id,
  async () => {
    await nextTick();
    heading.value?.focus({ preventScroll: true });
    scrollTo(0, 0);
  },
);

/** Grows the picked panel until it covers the screen. The next question then starts on that colour. */
async function grow(panel: Element, colour: string): Promise<HTMLElement | null> {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const { top, left, right, bottom } = panel.getBoundingClientRect();
  const cover = document.createElement("div");
  cover.style.cssText = `position:fixed;inset:0;z-index:10;background:${colour}`;
  document.body.append(cover);
  const from = `inset(${Math.max(0, top)}px ${innerWidth - right}px ${Math.max(0, innerHeight - bottom)}px ${left}px)`;
  await cover.animate([{ clipPath: from }, { clipPath: "inset(0)" }], {
    duration: 450,
    easing: "cubic-bezier(0.6, 0, 0.2, 1)",
    fill: "forwards",
  }).finished;
  return cover;
}

let busy = false;
async function pick(option: Option, event: MouseEvent) {
  // One answer at a time. The second half of a double click would answer the next question unseen.
  if (busy || event.detail > 1) return;
  busy = true;
  const from = router.currentRoute.value.fullPath;
  const target = { path: "/", query: toQuery(withAnswer(props.answers, question.value.id, option.value)) };
  let cover: HTMLElement | null = null;
  try {
    cover = await grow(event.currentTarget as Element, panels[option.value].background);
    // Someone who went elsewhere in the meantime wins over the panel.
    if (router.currentRoute.value.fullPath === from) await router.push(target);
    await nextTick();
    await cover?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }).finished;
  } finally {
    cover?.remove();
    busy = false;
  }
}
</script>

<template>
  <div v-if="question" class="question">
    <h1 ref="heading" tabindex="-1">{{ question.text }}</h1>
    <p class="steps">
      <span
        >Question {{ position + 1 }}<template v-if="answers.use"> of {{ path.length }}</template></span
      >
      <RouterLink v-if="position > 0" :to="previous">Back</RouterLink>
    </p>
  </div>
  <p v-if="question?.hint" class="hint">{{ question.hint }}</p>
  <div
    v-if="question"
    :key="question.id"
    class="panels"
    :class="{ many: question.options.length > 4 }"
    role="group"
    :aria-label="question.text"
  >
    <AnswerPanel
      v-for="option in question.options"
      :key="option.value"
      :option="option"
      @click="pick(option, $event)"
    />
  </div>
</template>

<style scoped>
.question {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding: clamp(0.625rem, 3vh, 2.25rem) var(--edge) clamp(1.125rem, 3vh, 2rem);
}

.question h1 {
  flex: 1 1 18rem;
}

.steps {
  display: flex;
  gap: 1.25rem;
  padding-bottom: 0.375rem;
}

.hint {
  padding: 0.625rem var(--edge);
  background: #fff;
  color: var(--ink);
}

.panels {
  flex: 1;
  display: flex;
  min-height: 20rem;
}

/* Six panels side by side are too narrow for their names on a tablet. */
@media (min-width: 47.5625rem) and (max-width: 68rem) {
  .many {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(16rem, 1fr);
  }
}

@media (max-width: 47.5rem) {
  .panels {
    flex-direction: column;
  }
}
</style>
