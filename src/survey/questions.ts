import type { Answers, Extra, GameId, Resolution, Room, Target, Work } from "../data/types";

export type QuestionId = "use" | "game" | "fps" | "res" | "room" | "work" | "extra";

/** A survey that may not be finished yet. */
export interface PartialAnswers {
  use?: Answers["use"];
  game?: GameId;
  fps?: Target;
  res?: Resolution;
  room?: Room;
  work?: Work;
  extra?: Extra;
}

export type AnswerValue = NonNullable<PartialAnswers[QuestionId]>;

export interface Option {
  value: AnswerValue;
  title: string;
  detail: string;
}

export interface Question {
  id: QuestionId;
  text: string;
  /** Explains what the drawings show, where that is not obvious. */
  hint?: string;
  options: Option[];
}

const questions: Record<QuestionId, Question> = {
  use: {
    id: "use",
    text: "What is this PC mostly for?",
    options: [
      { value: "games", title: "Playing games", detail: "One game or many" },
      { value: "films", title: "Films and browsing", detail: "Streaming, homework, email" },
      { value: "create", title: "Making things", detail: "Photos, music, video, 3D" },
    ],
  },
  game: {
    id: "game",
    text: "Which game matters most to you?",
    options: [
      { value: "minecraft", title: "Minecraft", detail: "Light on the hardware" },
      { value: "cs2", title: "Counter-Strike 2", detail: "Fast and competitive" },
      { value: "fortnite", title: "Fortnite", detail: "Fast and competitive" },
      { value: "apex", title: "Apex Legends", detail: "Fast and competitive" },
      { value: "rdr2", title: "Red Dead Redemption 2", detail: "A huge, detailed world" },
      { value: "cyberpunk", title: "Cyberpunk 2077", detail: "Heavy on the hardware" },
    ],
  },
  fps: {
    id: "fps",
    text: "How smooth should it feel?",
    hint: "Slow motion: this is how many pictures you get in a tenth of a second.",
    options: [
      { value: 60, title: "60 fps", detail: "Smooth. Any screen can show it" },
      { value: 144, title: "144 fps", detail: "Very smooth. Needs a 144 Hz screen" },
      { value: 240, title: "240 fps", detail: "For competitive play. Needs a 240 Hz screen" },
    ],
  },
  res: {
    id: "res",
    text: "What screen will you use?",
    hint: "The same picture, drawn with more and more pixels.",
    options: [
      { value: "1080p", title: "1080p", detail: "Most screens up to 24 inches" },
      { value: "1440p", title: "1440p", detail: "Sharper, usually 27 inches" },
      { value: "4K", title: "4K", detail: "Four times the pixels of 1080p" },
    ],
  },
  room: {
    id: "room",
    text: "Where will it live?",
    options: [
      { value: "desk", title: "On a desk", detail: "With an ordinary screen" },
      { value: "tv", title: "Under the TV", detail: "Small enough to disappear" },
    ],
  },
  work: {
    id: "work",
    text: "What do you make?",
    options: [
      { value: "photo", title: "Photos", detail: "Editing and design" },
      { value: "music", title: "Music", detail: "Beats, recording, mixing" },
      { value: "video", title: "Video", detail: "Cutting and exporting" },
      { value: "3d", title: "3D", detail: "Modelling and rendering" },
    ],
  },
  extra: {
    id: "extra",
    text: "What else do you care about?",
    options: [
      { value: "none", title: "Just the price", detail: "As cheap as it can be" },
      { value: "quiet", title: "A quiet PC", detail: "You barely hear it" },
      { value: "looks", title: "How it looks", detail: "Something worth showing" },
      { value: "small", title: "A small PC", detail: "Takes less room" },
    ],
  },
};

const paths: Record<Answers["use"], QuestionId[]> = {
  games: ["use", "game", "fps", "res", "extra"],
  films: ["use", "room", "extra"],
  create: ["use", "work", "extra"],
};

/** The questions this person gets, as far as their answers tell. */
export function questionsFor(answers: PartialAnswers): Question[] {
  const path = answers.use ? paths[answers.use] : (["use"] as const);
  return path.map((id) => {
    const question = questions[id];
    if (id !== "extra" || answers.room !== "tv") return question;
    return { ...question, options: question.options.filter((option) => option.value !== "small") };
  });
}

export function nextQuestion(answers: PartialAnswers): QuestionId | null {
  return questionsFor(answers).find(({ id }) => answers[id] === undefined)?.id ?? null;
}

export function withAnswer(answers: PartialAnswers, id: QuestionId, value: AnswerValue): PartialAnswers {
  if (id === "use") return { use: value as Answers["use"] };
  return { ...answers, [id]: value };
}

export function withoutLast(answers: PartialAnswers): PartialAnswers {
  const last = questionsFor(answers).findLast(({ id }) => answers[id] !== undefined);
  if (!last) return {};
  const rest = { ...answers };
  delete rest[last.id];
  return rest;
}

/** Call it once `nextQuestion` has nothing left to ask. */
export const isComplete = (answers: PartialAnswers): answers is Answers => nextQuestion(answers) === null;
