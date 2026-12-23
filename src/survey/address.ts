import { questionsFor, withAnswer, type PartialAnswers } from "./questions";

/** Reads answers until the first one that is missing or unknown, so an old or edited link still opens the survey. */
export function parseAnswers(query: Record<string, unknown>): PartialAnswers {
  let answers: PartialAnswers = {};
  for (;;) {
    const question = questionsFor(answers).find(({ id }) => answers[id] === undefined);
    const option = question?.options.find(({ value }) => String(value) === query[question.id]);
    if (!question || !option) return answers;
    answers = withAnswer(answers, question.id, option.value);
  }
}

export function toQuery(answers: PartialAnswers): Record<string, string> {
  return Object.fromEntries(
    questionsFor(answers).flatMap(({ id }) => (answers[id] === undefined ? [] : [[id, String(answers[id])]])),
  );
}
