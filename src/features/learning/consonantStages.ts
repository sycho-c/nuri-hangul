export type ConsonantStage = {
  stageNumber: number;
  letter: string;
  label: string;
};

export const MEMORY_MEADOW_STAGES: ConsonantStage[] = [
  { stageNumber: 1, letter: "ㄱ", label: "기역" },
  { stageNumber: 2, letter: "ㄴ", label: "니은" },
  { stageNumber: 3, letter: "ㄷ", label: "디귿" },
  { stageNumber: 4, letter: "ㄹ", label: "리을" },
  { stageNumber: 5, letter: "ㅁ", label: "미음" },
];

export function getConsonantStage(letter: string | undefined) {
  return MEMORY_MEADOW_STAGES.find((stage) => stage.letter === letter);
}
