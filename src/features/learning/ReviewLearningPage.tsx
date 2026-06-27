import { useParams } from "react-router-dom";
import { getStageById, REVIEW_STAGES } from "@data/learningStages";
import { ChoiceLearningPage } from "./ChoiceLearningPage";

export function ReviewLearningPage() {
  const { id } = useParams();
  const stage = getStageById(REVIEW_STAGES, id);

  return (
    <ChoiceLearningPage
      regionId="monster-castle"
      regionTitle="지우개 몬스터의 성"
      backPath="/region/monster-castle"
      stages={REVIEW_STAGES}
      stage={stage}
      nextPath={(nextStage) => `/learning/review/${nextStage.id}`}
      completePath="/ending/festival"
      successText="몬스터의 지우개 힘이 사라졌어요!"
      accent="rose"
    />
  );
}
