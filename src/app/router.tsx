import { HashRouter, Route, Routes } from "react-router-dom";
import { BootPage } from "@features/boot/BootPage";
import { FestivalEndingPage } from "@features/ending/FestivalEndingPage";
import { ConsonantLearningPage } from "@features/learning/ConsonantLearningPage";
import { EchoLakePage } from "@features/learning/EchoLakePage";
import { LetterTowerPage } from "@features/learning/LetterTowerPage";
import { MemoryMeadowPage } from "@features/learning/MemoryMeadowPage";
import { MonsterCastlePage } from "@features/learning/MonsterCastlePage";
import { NamelessVillagePage } from "@features/learning/NamelessVillagePage";
import { RegionPlaceholderPage } from "@features/learning/RegionPlaceholderPage";
import { ReviewLearningPage } from "@features/learning/ReviewLearningPage";
import { SyllableLearningPage } from "@features/learning/SyllableLearningPage";
import { VowelLearningPage } from "@features/learning/VowelLearningPage";
import { WordLearningPage } from "@features/learning/WordLearningPage";
import { SettingsPage } from "@features/settings/SettingsPage";
import { IntroStoryPage } from "@features/story/IntroStoryPage";
import { TitlePage } from "@features/title/TitlePage";
import { WorldMapPage } from "@features/world-map/WorldMapPage";

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<BootPage />} />
        <Route path="/boot" element={<BootPage />} />
        <Route path="/title" element={<TitlePage />} />
        <Route path="/story/intro" element={<IntroStoryPage />} />
        <Route path="/world" element={<WorldMapPage />} />
        <Route path="/region/memory-meadow" element={<MemoryMeadowPage />} />
        <Route path="/region/echo-lake" element={<EchoLakePage />} />
        <Route path="/region/letter-tower" element={<LetterTowerPage />} />
        <Route
          path="/region/nameless-village"
          element={<NamelessVillagePage />}
        />
        <Route path="/region/monster-castle" element={<MonsterCastlePage />} />
        <Route path="/region/:regionId" element={<RegionPlaceholderPage />} />
        <Route
          path="/learning/consonant/:letter"
          element={<ConsonantLearningPage />}
        />
        <Route path="/learning/vowel/:letter" element={<VowelLearningPage />} />
        <Route path="/learning/syllable/:id" element={<SyllableLearningPage />} />
        <Route path="/learning/word/:id" element={<WordLearningPage />} />
        <Route path="/learning/review/:id" element={<ReviewLearningPage />} />
        <Route path="/ending/festival" element={<FestivalEndingPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </HashRouter>
  );
}
