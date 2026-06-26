import { Route, Routes } from "react-router-dom";
import { LandingPage } from "../features/entry/LandingPage";
import { GameShell } from "../features/game/GameShell";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/play" element={<GameShell />} />
    </Routes>
  );
}
