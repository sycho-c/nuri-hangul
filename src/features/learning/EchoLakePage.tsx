import { VOWEL_STAGES } from "@data/learningStages";
import { RegionStageSelectPage } from "./RegionStageSelectPage";

const ECHO_LAKE_IMAGE = `${import.meta.env.BASE_URL}assets/images/backgrounds/echo_lake.png`;

export function EchoLakePage() {
  return (
    <RegionStageSelectPage
      regionId="echo-lake"
      title="울림의 호수"
      subtitle="모음을 하나씩 되찾아 소리를 완성해요."
      backgroundUrl={ECHO_LAKE_IMAGE}
      stages={VOWEL_STAGES}
      learningPath={(stage) =>
        `/learning/vowel/${encodeURIComponent(stage.target)}`
      }
      accentClassName="bg-cyan-300"
    />
  );
}
