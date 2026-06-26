import { Link } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";
import { useAppStore } from "@shared/stores/appStore";

export function TitlePage() {
  const gameStarted = useAppStore((state) => state.gameStarted);

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-300 via-emerald-200 to-amber-100 px-16 text-center text-slate-950">
        <section className="max-w-xl">
          <p className="text-lg font-black uppercase tracking-[0.24em] text-emerald-800">
            Title
          </p>
          <h1 className="mt-4 text-6xl font-black">누리의 한글 왕국</h1>
          <p className="mt-5 text-2xl font-bold text-slate-700">
            {gameStarted
              ? "모험 시작 상태가 준비되었습니다."
              : "부트 화면에서 모험을 시작해 주세요."}
          </p>
          {!gameStarted ? (
            <Link
              to="/"
              className="mt-10 inline-flex rounded-2xl bg-white px-8 py-4 text-xl font-bold text-slate-950 shadow-xl"
            >
              시작 화면으로
            </Link>
          ) : null}
        </section>
      </div>
    </GameShell>
  );
}
