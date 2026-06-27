import { SYLLABLE_STAGES } from "@data/learningStages";
import { RegionStageSelectPage } from "./RegionStageSelectPage";

export function LetterTowerPage() {
  return (
    <RegionStageSelectPage
      regionId="letter-tower"
      title="글자 조각의 탑"
      subtitle="자음과 모음을 합쳐 글자를 만들어요."
      stages={SYLLABLE_STAGES}
      learningPath={(stage) => `/learning/syllable/${stage.id}`}
      accentClassName="bg-violet-300"
    />
  );
}
