import { GameShell } from "@shared/layouts/GameShell";

export function IntroStoryPage() {
  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-slate-900 px-16 text-center text-white">
        <section>
          <p className="text-xl font-black uppercase tracking-[0.24em] text-sky-200">
            Story
          </p>
          <h1 className="mt-4 text-6xl font-black">이야기 시작</h1>
        </section>
      </div>
    </GameShell>
  );
}
