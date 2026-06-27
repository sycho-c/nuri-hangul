import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChoiceStage } from "@data/learningStages";
import { RegionId, useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

type RegionStageSelectPageProps = {
  regionId: RegionId;
  title: string;
  subtitle: string;
  backgroundUrl?: string;
  stages: ChoiceStage[];
  learningPath: (stage: ChoiceStage) => string;
  accentClassName: string;
};

const POSITIONS = [
  { x: 160, y: 395 },
  { x: 360, y: 300 },
  { x: 575, y: 382 },
  { x: 795, y: 285 },
  { x: 990, y: 385 },
];

export function RegionStageSelectPage({
  regionId,
  title,
  subtitle,
  backgroundUrl,
  stages,
  learningPath,
  accentClassName,
}: RegionStageSelectPageProps) {
  const navigate = useNavigate();
  const region = useProgressStore((state) => state.regions[regionId]);

  return (
    <GameShell>
      <div
        className={`relative h-full w-full overflow-hidden ${accentClassName}`}
      >
        {backgroundUrl ? (
          <img
            src={backgroundUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-emerald-200 to-amber-100" />
        )}
        <div className="absolute inset-0 bg-slate-950/10" />

        <button
          type="button"
          onClick={() => navigate("/world")}
          className="absolute left-8 top-7 z-10 rounded-full border-4 border-amber-200 bg-amber-50/95 px-7 py-3 text-[24px] font-black text-amber-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          지도로
        </button>

        <section className="absolute left-1/2 top-8 z-10 w-[600px] -translate-x-1/2 rounded-[28px] border-4 border-white/80 bg-white/88 px-8 py-4 text-center text-slate-950 shadow-2xl">
          <p className="text-[20px] font-black tracking-[0.12em] text-emerald-700">
            Free Demo Mode
          </p>
          <h1 className="text-[48px] font-black leading-tight">{title}</h1>
          <p className="text-[22px] font-extrabold">{subtitle}</p>
        </section>

        <div className="absolute left-0 top-0 h-full w-full">
          {stages.map((stage, index) => {
            const completed = stage.stageNumber <= region.completedStages;
            const next = stage.stageNumber === region.completedStages + 1;
            const playable = completed || next;
            const position = POSITIONS[index] ?? POSITIONS[0];

            return (
              <motion.button
                key={stage.id}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.08, type: "spring", bounce: 0.35 }}
                whileHover={playable ? { y: -6, scale: 1.05 } : undefined}
                whileTap={playable ? { scale: 0.92 } : undefined}
                onClick={() => {
                  if (playable) navigate(learningPath(stage));
                }}
                className={`absolute flex h-[140px] w-[140px] flex-col items-center justify-center rounded-full border-[6px] text-center shadow-2xl outline-none transition focus-visible:ring-4 focus-visible:ring-white ${
                  completed
                    ? "border-yellow-100 bg-yellow-400 text-amber-950"
                    : next
                      ? "border-white bg-sky-500 text-white"
                      : "border-emerald-100 bg-emerald-500 text-white"
                }`}
                style={{ left: position.x, top: position.y }}
                aria-label={`${stage.target} ${stage.label}, ${
                  completed ? "완료" : next ? "다음 단계" : "준비됨"
                }`}
              >
                <span className="text-[54px] font-black leading-none">
                  {stage.target}
                </span>
                <span className="mt-2 text-[20px] font-black">
                  {completed ? "완료" : next ? "시작" : "준비됨"}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-5 rounded-[24px] border-4 border-amber-200 bg-amber-50/95 px-8 py-4 text-[22px] font-black text-amber-950 shadow-xl">
          <span>
            진행도 {region.completedStages}/{region.totalStages}
          </span>
          {region.status === "completed" ? (
            <span className="rounded-full bg-yellow-400 px-4 py-1">
              지역 완료
            </span>
          ) : null}
        </div>
      </div>
    </GameShell>
  );
}
