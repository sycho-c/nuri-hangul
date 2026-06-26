import { Link } from "react-router-dom";
import { useAppStore } from "@shared/stores/appStore";

export function TitlePage() {
  const gameStarted = useAppStore((state) => state.gameStarted);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-950 px-6 text-center text-white">
      <section className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
          Title
        </p>
        <h1 className="mt-4 text-4xl font-black">누리의 한글 왕국</h1>
        <p className="mt-4 text-lg text-slate-300">
          {gameStarted
            ? "모험 시작 상태가 준비되었습니다."
            : "부트 화면에서 모험을 시작해 주세요."}
        </p>
        {!gameStarted ? (
          <Link
            to="/"
            className="mt-8 inline-flex rounded-2xl bg-white px-6 py-3 font-bold text-slate-950"
          >
            시작 화면으로
          </Link>
        ) : null}
      </section>
    </main>
  );
}
