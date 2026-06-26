import { useEffect, type PropsWithChildren } from "react";
import { GameViewport } from "@shared/layouts/GameViewport";

export function GameShell({ children }: PropsWithChildren) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPosition = document.body.style.position;
    const previousWidth = document.body.style.width;

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.position = previousPosition;
      document.body.style.width = previousWidth;
    };
  }, []);

  return (
    <main className="min-h-dvh overflow-hidden bg-gradient-to-br from-slate-950 via-sky-950 to-emerald-950 text-white">
      <div className="flex min-h-dvh items-center justify-center px-[max(0.5rem,env(safe-area-inset-left))] py-[max(0.5rem,env(safe-area-inset-top))]">
        <GameViewport>{children}</GameViewport>
      </div>
    </main>
  );
}
