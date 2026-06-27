import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CONSONANT_STAGES } from "@data/consonantStages";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

const MEMORY_MEADOW_IMAGE = `${import.meta.env.BASE_URL}assets/images/backgrounds/memory_meadow.png`;

const STAGE_POSITIONS = [
  { x: 160, y: 395 },
  { x: 360, y: 300 },
  { x: 575, y: 382 },
  { x: 795, y: 285 },
  { x: 990, y: 385 },
];

export function MemoryMeadowPage() {
  const navigate = useNavigate();
  const memoryMeadow = useProgressStore(
    (state) => state.regions["memory-meadow"],
  );

  function handleStageClick(stageNumber: number, letter: string) {
    const unlocked = stageNumber <= memoryMeadow.completedStages + 1;

    if (!unlocked) return;

    navigate(`/learning/consonant/${encodeURIComponent(letter)}`);
  }

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-emerald-200">
        <img
          src={MEMORY_MEADOW_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        <button
          type="button"
          onClick={() => navigate("/world")}
          className="absolute left-8 top-7 rounded-full border-4 border-amber-200 bg-amber-50/95 px-7 py-3 text-[24px] font-black text-amber-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          지도로
        </button>

        <section className="absolute left-1/2 top-8 w-[560px] -translate-x-1/2 rounded-[28px] border-4 border-emerald-100 bg-emerald-700/92 px-8 py-4 text-center text-white shadow-2xl">
          <p className="text-[20px] font-black tracking-[0.12em] text-emerald-100">
            자유 자음 학습 지역
          </p>
          <h1 className="text-[48px] font-black leading-tight">기억의 초원</h1>
          <p className="text-[22px] font-extrabold">
            자음을 하나씩 되찾아 다음 길을 열어요.
          </p>
        </section>

        <div className="absolute left-0 top-0 h-full w-full">
          {CONSONANT_STAGES.map((stage, index) => {
            const completed = stage.stageNumber <= memoryMeadow.completedStages;
            const unlocked =
              completed || stage.stageNumber === memoryMeadow.completedStages + 1;
            const position = STAGE_POSITIONS[index];

            return (
              <motion.button
                key={stage.letter}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.08, type: "spring", bounce: 0.35 }}
                whileHover={unlocked ? { y: -6, scale: 1.05 } : undefined}
                whileTap={unlocked ? { scale: 0.92 } : undefined}
                onClick={() =>
                  handleStageClick(stage.stageNumber, stage.letter)
                }
                className={`absolute flex h-[140px] w-[140px] flex-col items-center justify-center rounded-full border-[6px] text-center shadow-2xl outline-none transition focus-visible:ring-4 focus-visible:ring-white ${
                  completed
                    ? "border-yellow-100 bg-yellow-400 text-amber-950"
                    : unlocked
                      ? "border-white bg-sky-500 text-white"
                      : "border-stone-300 bg-stone-700/95 text-stone-100"
                }`}
                style={{ left: position.x, top: position.y }}
                aria-label={`${stage.letter} ${stage.label}, ${
                  completed ? "완료" : unlocked ? "진행 가능" : "다음 순서"
                }`}
              >
                <span className="text-[58px] font-black leading-none">
                  {stage.letter}
                </span>
                <span className="mt-2 text-[20px] font-black">
                  {completed ? "완료" : unlocked ? "시작" : "다음 순서"}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-5 rounded-[24px] border-4 border-amber-200 bg-amber-50/95 px-8 py-4 text-[22px] font-black text-amber-950 shadow-xl">
          <span>
            진행도 {memoryMeadow.completedStages}/{memoryMeadow.totalStages}
          </span>
          {memoryMeadow.status === "completed" ? (
            <span className="rounded-full bg-yellow-400 px-4 py-1">
              초원 완료
            </span>
          ) : null}
        </div>
      </div>
    </GameShell>
  );
}
