export type ChoiceStage = {
  stageNumber: number;
  id: string;
  target: string;
  label: string;
  prompt: string;
  answers: string[];
};

export const VOWEL_STAGES: ChoiceStage[] = [
  {
    stageNumber: 1,
    id: "a",
    target: "ㅏ",
    label: "아",
    prompt: "호수에 비친 모음을 찾아 주세요!",
    answers: ["ㅓ", "ㅏ", "ㅗ"],
  },
  {
    stageNumber: 2,
    id: "ya",
    target: "ㅑ",
    label: "야",
    prompt: "누리가 부르는 모음을 찾아 주세요!",
    answers: ["ㅑ", "ㅏ", "ㅕ"],
  },
  {
    stageNumber: 3,
    id: "eo",
    target: "ㅓ",
    label: "어",
    prompt: "물결 사이에서 맞는 모음을 찾아요!",
    answers: ["ㅗ", "ㅓ", "ㅏ"],
  },
  {
    stageNumber: 4,
    id: "yeo",
    target: "ㅕ",
    label: "여",
    prompt: "반짝이는 모음 조각을 골라 주세요!",
    answers: ["ㅕ", "ㅑ", "ㅓ"],
  },
  {
    stageNumber: 5,
    id: "o",
    target: "ㅗ",
    label: "오",
    prompt: "마지막 호수 모음을 되찾아요!",
    answers: ["ㅜ", "ㅗ", "ㅓ"],
  },
];

export const SYLLABLE_STAGES: ChoiceStage[] = [
  {
    stageNumber: 1,
    id: "ga",
    target: "가",
    label: "ㄱ + ㅏ",
    prompt: "ㄱ과 ㅏ가 만나면 어떤 글자가 될까요?",
    answers: ["가", "나", "다"],
  },
  {
    stageNumber: 2,
    id: "na",
    target: "나",
    label: "ㄴ + ㅏ",
    prompt: "ㄴ과 ㅏ를 합쳐 보세요.",
    answers: ["다", "나", "라"],
  },
  {
    stageNumber: 3,
    id: "da",
    target: "다",
    label: "ㄷ + ㅏ",
    prompt: "글자 조각을 맞춰 새 글자를 만들어요.",
    answers: ["라", "마", "다"],
  },
  {
    stageNumber: 4,
    id: "ra",
    target: "라",
    label: "ㄹ + ㅏ",
    prompt: "탑의 조각을 이어 붙여요.",
    answers: ["라", "가", "마"],
  },
  {
    stageNumber: 5,
    id: "ma",
    target: "마",
    label: "ㅁ + ㅏ",
    prompt: "마지막 글자 조각을 완성해요.",
    answers: ["나", "마", "가"],
  },
];

export const WORD_STAGES: ChoiceStage[] = [
  {
    stageNumber: 1,
    id: "tree",
    target: "나무",
    label: "나_",
    prompt: "사라진 단어를 완성해 주세요.",
    answers: ["나무", "나비", "나라"],
  },
  {
    stageNumber: 2,
    id: "butterfly",
    target: "나비",
    label: "나_",
    prompt: "주민의 이름표에 맞는 단어를 찾아요.",
    answers: ["나무", "나비", "노래"],
  },
  {
    stageNumber: 3,
    id: "bridge",
    target: "다리",
    label: "다_",
    prompt: "마을 길을 이어 줄 단어는 무엇일까요?",
    answers: ["다리", "마루", "머리"],
  },
  {
    stageNumber: 4,
    id: "head",
    target: "머리",
    label: "머_",
    prompt: "주민의 잃어버린 말을 찾아 주세요.",
    answers: ["마리", "머리", "모래"],
  },
  {
    stageNumber: 5,
    id: "song",
    target: "노래",
    label: "노_",
    prompt: "축제를 부르는 단어를 완성해요.",
    answers: ["나라", "나무", "노래"],
  },
];

export const REVIEW_STAGES: ChoiceStage[] = [
  {
    stageNumber: 1,
    id: "review-g",
    target: "ㄱ",
    label: "자음 복습",
    prompt: "지우개 몬스터가 지운 자음을 찾아요.",
    answers: ["ㄱ", "ㄴ", "ㄷ"],
  },
  {
    stageNumber: 2,
    id: "review-a",
    target: "ㅏ",
    label: "모음 복습",
    prompt: "사라진 모음을 되찾아요.",
    answers: ["ㅓ", "ㅏ", "ㅗ"],
  },
  {
    stageNumber: 3,
    id: "review-ga",
    target: "가",
    label: "글자 복습",
    prompt: "ㄱ과 ㅏ가 만든 글자를 골라요.",
    answers: ["가", "나", "마"],
  },
  {
    stageNumber: 4,
    id: "review-tree",
    target: "나무",
    label: "단어 복습",
    prompt: "그림 없는 단어도 읽어 볼까요?",
    answers: ["나무", "나비", "노래"],
  },
  {
    stageNumber: 5,
    id: "review-song",
    target: "노래",
    label: "마지막 복습",
    prompt: "축제에서 부를 단어를 찾아요.",
    answers: ["나라", "노래", "다리"],
  },
];

export function getStageById(stages: ChoiceStage[], id: string | undefined) {
  return stages.find((stage) => stage.id === id || stage.target === id);
}

export function getNextStage(stages: ChoiceStage[], stageNumber: number) {
  return stages.find((stage) => stage.stageNumber === stageNumber + 1);
}
