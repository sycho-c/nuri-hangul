import { HashRouter, Route, Routes } from "react-router-dom";
import { BootPage } from "@features/boot/BootPage";
import { ConsonantLearningPage } from "@features/learning/ConsonantLearningPage";
import { MemoryMeadowPage } from "@features/learning/MemoryMeadowPage";
import { RegionPlaceholderPage } from "@features/learning/RegionPlaceholderPage";
import { IntroStoryPage } from "@features/story/IntroStoryPage";
import { TitlePage } from "@features/title/TitlePage";
import { WorldMapPage } from "@features/world-map/WorldMapPage";

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<BootPage />} />
        <Route path="/title" element={<TitlePage />} />
        <Route path="/story/intro" element={<IntroStoryPage />} />
        <Route path="/world" element={<WorldMapPage />} />
        <Route path="/region/memory-meadow" element={<MemoryMeadowPage />} />
        <Route path="/region/:regionId" element={<RegionPlaceholderPage />} />
        <Route
          path="/learning/consonant/:letter"
          element={<ConsonantLearningPage />}
        />
      </Routes>
    </HashRouter>
  );
}
