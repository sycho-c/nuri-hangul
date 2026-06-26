import { OrientationHelpOverlay } from "./OrientationHelpOverlay";

export function GameShell() {
  return (
    <main className="flex min-h-dvh items-center justify-center overflow-hidden bg-slate-950 p-2 text-white">
      <section className="game-viewport relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-sky-300 via-emerald-200 to-amber-100 shadow-2xl shadow-black/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.35),transparent_22%)]" />
        <div className="relative flex h-full flex-col items-center justify-center px-10 text-center text-slate-900">
          <p className="text-lg font-bold uppercase tracking-[0.2em] text-emerald-800">
            Prototype Stage
          </p>
          <h2 className="mt-3 text-5xl font-black">한글 왕국 복구 준비 중</h2>
          <p className="mt-4 max-w-2xl text-xl font-semibold text-slate-700">
            다음 단계에서 자음, 모음, 음절, 쉬운 단어를 복구하는 게임 루프를
            이 16:9 무대 위에 얹습니다.
          </p>
        </div>
      </section>
      <OrientationHelpOverlay />
    </main>
  );
}
