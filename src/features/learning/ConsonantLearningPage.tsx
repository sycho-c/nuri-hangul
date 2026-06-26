import { useNavigate, useParams } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";
import { getConsonantStage } from "./consonantStages";

export function ConsonantLearningPage() {
  const navigate = useNavigate();
  const { letter } = useParams();
  const stage = getConsonantStage(letter);
  const completedStages = useProgressStore(
    (state) => state.regions["memory-meadow"].completedStages,
  );
  const completeMemoryMeadowStage = useProgressStore(
    (state) => state.completeMemoryMeadowStage,
  );

  if (!stage) {
    return (
      <GameShell>
        <div className="flex h-full w-full items-center justify-center bg-slate-900 px-16 text-center text-white">
          <section>
            <h1 className="text-[52px] font-black">아직 준비 중이에요</h1>
            <button
              type="button"
              onClick={() => navigate("/region/memory-meadow")}
              className="mt-8 rounded-full bg-amber-400 px-10 py-4 text-[24px] font-black text-amber-950"
            >
              기억의 초원으로
            </button>
          </section>
        </div>
      </GameShell>
    );
  }

  const unlocked = stage.stageNumber <= completedStages + 1;

  function handleComplete() {
    if (!stage || !unlocked) return;

    completeMemoryMeadowStage(stage.stageNumber);
    navigate("/region/memory-meadow");
  }

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-300 via-lime-200 to-sky-300 px-16 text-center text-emerald-950">
        <button
          type="button"
          onClick={() => navigate("/region/memory-meadow")}
          className="absolute left-8 top-7 rounded-full border-4 border-emerald-200 bg-white/90 px-7 py-3 text-[24px] font-black text-emerald-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          초원으로
        </button>

        <section className="w-[720px] rounded-[36px] border-4 border-white bg-white/88 px-12 py-10 shadow-2xl">
          <p className="text-[24px] font-black text-emerald-700">
            기억의 초원 {stage.stageNumber}단계
          </p>
          <h1 className="mt-2 text-[150px] font-black leading-none">
            {stage.letter}
          </h1>
          <p className="mt-4 text-[36px] font-black">{stage.label}</p>
          <p className="mt-3 text-[24px] font-extrabold">
            소리를 듣고 글자 모양을 따라 찾는 게임이 들어갈 자리예요.
          </p>

          {unlocked ? (
            <button
              type="button"
              onClick={handleComplete}
              className="mt-9 rounded-full bg-emerald-500 px-12 py-5 text-[28px] font-black text-white shadow-xl transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-100"
            >
              단계 완료하기
            </button>
          ) : (
            <p className="mt-8 rounded-[24px] bg-stone-800 px-8 py-5 text-[26px] font-black text-white">
              앞 단계를 먼저 완료해 주세요.
            </p>
          )}
        </section>
      </div>
    </GameShell>
  );
}
