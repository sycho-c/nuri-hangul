import { HashRouter, Route, Routes } from "react-router-dom";
import { BootPage } from "@features/boot/BootPage";
import { ConsonantLearningPage } from "@features/learning/ConsonantLearningPage";
import { EchoLakePage } from "@features/learning/EchoLakePage";
import { MemoryMeadowPage } from "@features/learning/MemoryMeadowPage";
import { RegionPlaceholderPage } from "@features/learning/RegionPlaceholderPage";
import { ParentGatePage } from "@features/parent-gate/ParentGatePage";
import { PurchasePage } from "@features/purchase/PurchasePage";
import { UnlockSuccessPage } from "@features/purchase/UnlockSuccessPage";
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
        <Route path="/region/echo-lake" element={<EchoLakePage />} />
        <Route path="/region/:regionId" element={<RegionPlaceholderPage />} />
        <Route
          path="/learning/consonant/:letter"
          element={<ConsonantLearningPage />}
        />
        <Route path="/parent-gate" element={<ParentGatePage />} />
        <Route path="/purchase" element={<PurchasePage />} />
        <Route path="/unlock-success" element={<UnlockSuccessPage />} />
      </Routes>
    </HashRouter>
  );
}
