import { AppProviders } from "@app/providers/AppProviders";
import { AppRouter } from "@app/router";
import { OrientationHelpOverlay } from "@features/boot/OrientationHelpOverlay";

export function App() {
  return (
    <AppProviders>
      <div id="game-root" className="min-h-dvh bg-slate-950">
        <AppRouter />
        <OrientationHelpOverlay />
      </div>
    </AppProviders>
  );
}
