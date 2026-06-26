export type ConsonantStage = {
  stageNumber: number;
  letter: string;
  label: string;
  answers: string[];
};

export const CONSONANT_STAGES: ConsonantStage[] = [
  {
    stageNumber: 1,
    letter: "ㄱ",
    label: "기역",
    answers: ["ㄱ", "ㄴ", "ㄷ"],
  },
  {
    stageNumber: 2,
    letter: "ㄴ",
    label: "니은",
    answers: ["ㄷ", "ㄴ", "ㄹ"],
  },
  {
    stageNumber: 3,
    letter: "ㄷ",
    label: "디귿",
    answers: ["ㄹ", "ㅁ", "ㄷ"],
  },
  {
    stageNumber: 4,
    letter: "ㄹ",
    label: "리을",
    answers: ["ㄹ", "ㄱ", "ㅁ"],
  },
  {
    stageNumber: 5,
    letter: "ㅁ",
    label: "미음",
    answers: ["ㄴ", "ㅁ", "ㄱ"],
  },
];

export function getConsonantStage(letter: string | undefined) {
  return CONSONANT_STAGES.find((stage) => stage.letter === letter);
}

export function getNextConsonantStage(stageNumber: number) {
  return CONSONANT_STAGES.find((stage) => stage.stageNumber === stageNumber + 1);
}
