import { useParams } from "react-router-dom";
import { getStageById, WORD_STAGES } from "@data/learningStages";
import { ChoiceLearningPage } from "./ChoiceLearningPage";

export function WordLearningPage() {
  const { id } = useParams();
  const stage = getStageById(WORD_STAGES, id);

  return (
    <ChoiceLearningPage
      regionId="nameless-village"
      regionTitle="이름 없는 마을"
      backPath="/region/nameless-village"
      stages={WORD_STAGES}
      stage={stage}
      nextPath={(nextStage) => `/learning/word/${nextStage.id}`}
      completePath="/region/monster-castle"
      successText="단어를 되찾았어요!"
      accent="amber"
    />
  );
}
