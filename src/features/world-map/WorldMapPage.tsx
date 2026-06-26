import { GameShell } from "@shared/layouts/GameShell";

export function WorldMapPage() {
  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-emerald-950 px-16 text-center text-white">
        <section>
          <p className="text-xl font-black uppercase tracking-[0.24em] text-emerald-200">
            World Map
          </p>
          <h1 className="mt-4 text-6xl font-black">왕국 지도</h1>
        </section>
      </div>
    </GameShell>
  );
}
