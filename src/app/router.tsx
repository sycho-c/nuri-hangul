import { HashRouter, Route, Routes } from "react-router-dom";
import { BootPage } from "@features/boot/BootPage";

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<BootPage />} />
      </Routes>
    </HashRouter>
  );
}
