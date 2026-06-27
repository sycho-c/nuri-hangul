import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

export function SettingsPage() {
  const navigate = useNavigate();
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const [resetDone, setResetDone] = useState(false);

  function handleReset() {
    resetProgress();
    setResetDone(true);
  }

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-200 via-sky-200 to-emerald-200 px-16 text-center text-slate-950">
        <section className="w-[700px] rounded-[36px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <p className="text-[22px] font-black text-emerald-700">
            Free Demo Mode
          </p>
          <h1 className="mt-3 text-[54px] font-black">설정</h1>
          <p className="mt-4 text-[26px] font-extrabold leading-snug">
            GitHub Pages 데모에서는 모든 MVP 콘텐츠를 무료로 플레이할 수
            있어요.
          </p>

          <button
            type="button"
            onClick={handleReset}
            className="mt-8 rounded-full bg-rose-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-rose-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            진행 상태 초기화
          </button>

          {resetDone ? (
            <p className="mt-5 text-[23px] font-black text-emerald-700">
              진행 상태를 초기화했어요. 무료 데모 모드는 그대로 유지됩니다.
            </p>
          ) : null}

          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-8 rounded-full bg-sky-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-sky-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            지도로 돌아가기
          </button>
        </section>
      </div>
    </GameShell>
  );
}
