import { useParams } from "react-router-dom";
import { getStageById, SYLLABLE_STAGES } from "@data/learningStages";
import { ChoiceLearningPage } from "./ChoiceLearningPage";

export function SyllableLearningPage() {
  const { id } = useParams();
  const stage = getStageById(SYLLABLE_STAGES, id);

  return (
    <ChoiceLearningPage
      regionId="letter-tower"
      regionTitle="글자 조각의 탑"
      backPath="/region/letter-tower"
      stages={SYLLABLE_STAGES}
      stage={stage}
      nextPath={(nextStage) => `/learning/syllable/${nextStage.id}`}
      completePath="/region/nameless-village"
      successText="글자 조각을 맞췄어요!"
      accent="violet"
    />
  );
}
