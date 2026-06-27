import { useParams } from "react-router-dom";
import { getStageById, VOWEL_STAGES } from "@data/learningStages";
import { ChoiceLearningPage } from "./ChoiceLearningPage";

export function VowelLearningPage() {
  const { letter } = useParams();
  const stage = getStageById(VOWEL_STAGES, letter);

  return (
    <ChoiceLearningPage
      regionId="echo-lake"
      regionTitle="울림의 호수"
      backPath="/region/echo-lake"
      stages={VOWEL_STAGES}
      stage={stage}
      nextPath={(nextStage) =>
        `/learning/vowel/${encodeURIComponent(nextStage.target)}`
      }
      completePath="/region/letter-tower"
      successText="모음을 되찾았어요!"
      accent="cyan"
    />
  );
}
