import { REVIEW_STAGES } from "@data/learningStages";
import { RegionStageSelectPage } from "./RegionStageSelectPage";

export function MonsterCastlePage() {
  return (
    <RegionStageSelectPage
      regionId="monster-castle"
      title="지우개 몬스터의 성"
      subtitle="지금까지 되찾은 글자를 복습하며 성으로 들어가요."
      stages={REVIEW_STAGES}
      learningPath={(stage) => `/learning/review/${stage.id}`}
      accentClassName="bg-rose-300"
    />
  );
}
