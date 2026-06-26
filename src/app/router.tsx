import { HashRouter, Route, Routes } from "react-router-dom";
import { BootPage } from "@features/boot/BootPage";
import { TitlePage } from "@features/title/TitlePage";

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<BootPage />} />
        <Route path="/title" element={<TitlePage />} />
      </Routes>
    </HashRouter>
  );
}
