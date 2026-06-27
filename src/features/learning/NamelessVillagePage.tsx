import { WORD_STAGES } from "@data/learningStages";
import { RegionStageSelectPage } from "./RegionStageSelectPage";

const NAMELESS_VILLAGE_IMAGE = `${import.meta.env.BASE_URL}assets/images/stages/nameless_village.png`;

export function NamelessVillagePage() {
  return (
    <RegionStageSelectPage
      regionId="nameless-village"
      title="이름 없는 마을"
      subtitle="받침 없는 쉬운 단어로 주민들의 이름을 찾아요."
      backgroundUrl={NAMELESS_VILLAGE_IMAGE}
      stages={WORD_STAGES}
      learningPath={(stage) => `/learning/word/${stage.id}`}
      accentClassName="bg-amber-300"
    />
  );
}
