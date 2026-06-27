import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ChoiceStage,
  getNextStage,
} from "@data/learningStages";
import { RegionId, useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

type ChoiceLearningPageProps = {
  regionId: RegionId;
  regionTitle: string;
  backPath: string;
  stages: ChoiceStage[];
  stage: ChoiceStage | undefined;
  nextPath: (stage: ChoiceStage) => string;
  completePath: string;
  successText: string;
  accent: "emerald" | "cyan" | "violet" | "amber" | "rose";
};

const ACCENTS = {
  emerald: {
    bg: "from-emerald-300 via-lime-200 to-sky-300",
    card: "border-emerald-300 bg-emerald-50 text-emerald-900",
    button: "border-sky-100 bg-sky-500 hover:bg-sky-400",
    text: "text-emerald-700",
  },
  cyan: {
    bg: "from-cyan-300 via-sky-200 to-emerald-200",
    card: "border-cyan-300 bg-cyan-50 text-cyan-900",
    button: "border-cyan-100 bg-cyan-500 hover:bg-cyan-400",
    text: "text-cyan-700",
  },
  violet: {
    bg: "from-violet-300 via-sky-200 to-amber-100",
    card: "border-violet-300 bg-violet-50 text-violet-950",
    button: "border-violet-100 bg-violet-500 hover:bg-violet-400",
    text: "text-violet-700",
  },
  amber: {
    bg: "from-amber-300 via-yellow-100 to-emerald-200",
    card: "border-amber-300 bg-amber-50 text-amber-950",
    button: "border-amber-100 bg-amber-500 hover:bg-amber-400",
    text: "text-amber-700",
  },
  rose: {
    bg: "from-rose-300 via-violet-200 to-sky-200",
    card: "border-rose-300 bg-rose-50 text-rose-950",
    button: "border-rose-100 bg-rose-500 hover:bg-rose-400",
    text: "text-rose-700",
  },
};

type AnswerState = "idle" | "correct" | "wrong";

function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {["★", "가", "나", "다", "ㅏ", "한글"].map((sparkle, index) => (
        <motion.span
          key={`${sparkle}-${index}`}
          className="absolute text-[40px] font-black text-yellow-300 drop-shadow-[0_4px_8px_rgba(120,53,15,0.55)]"
          initial={{ opacity: 0, scale: 0.3, x: 600, y: 345 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.3, 1.18, 0.8],
            x: 600 + Math.cos(index * 1.1) * (130 + index * 24),
            y: 345 + Math.sin(index * 1.1) * (95 + index * 14),
          }}
          transition={{ duration: 1.1, delay: index * 0.05 }}
        >
          {sparkle}
        </motion.span>
      ))}
    </div>
  );
}

export function ChoiceLearningPage({
  regionId,
  regionTitle,
  backPath,
  stages,
  stage,
  nextPath,
  completePath,
  successText,
  accent,
}: ChoiceLearningPageProps) {
  const navigate = useNavigate();
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const completeRegionStage = useProgressStore(
    (state) => state.completeRegionStage,
  );
  const accentClasses = ACCENTS[accent];

  if (!stage) {
    return (
      <GameShell>
        <div className="flex h-full w-full items-center justify-center bg-slate-900 px-16 text-center text-white">
          <section>
            <h1 className="text-[52px] font-black">아직 준비 중이에요</h1>
            <button
              type="button"
              onClick={() => navigate(backPath)}
              className="mt-8 rounded-full bg-amber-400 px-10 py-4 text-[24px] font-black text-amber-950"
            >
              돌아가기
            </button>
          </section>
        </div>
      </GameShell>
    );
  }

  const nextStage = getNextStage(stages, stage.stageNumber);

  function handleAnswer(answer: string) {
    if (!stage || answerState === "correct") return;

    setSelectedAnswer(answer);

    if (answer === stage.target) {
      setAnswerState("correct");
      completeRegionStage(regionId, stage.stageNumber);
      return;
    }

    setAnswerState("wrong");
  }

  function handleNext() {
    if (nextStage) {
      navigate(nextPath(nextStage));
      return;
    }

    navigate(completePath);
  }

  return (
    <GameShell>
      <div
        className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${accentClasses.bg} px-16 text-center text-slate-950`}
      >
        <AnimatePresence>
          {answerState === "correct" ? <Sparkles /> : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => navigate(backPath)}
          className="absolute left-8 top-7 z-10 rounded-full border-4 border-white bg-white/90 px-7 py-3 text-[24px] font-black text-slate-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          지역으로
        </button>

        <main className="relative z-10 flex h-full w-full items-center justify-center">
          <section className="grid w-[1060px] grid-cols-[360px_1fr] items-center gap-10 rounded-[42px] border-4 border-white bg-white/88 px-12 py-9 shadow-2xl">
            <div className="text-center">
              <p className={`text-[23px] font-black ${accentClasses.text}`}>
                {regionTitle} {stage.stageNumber}단계
              </p>
              <motion.div
                className={`mt-5 flex h-[255px] w-full items-center justify-center rounded-[36px] border-[6px] border-dashed text-[112px] font-black leading-none ${accentClasses.card}`}
                animate={
                  answerState === "correct"
                    ? { scale: [1, 1.08, 1], rotate: [0, -2, 2, 0] }
                    : undefined
                }
                transition={{ duration: 0.55 }}
              >
                {stage.target}
              </motion.div>
              <h1 className="mt-4 text-[38px] font-black">{stage.label}</h1>
              <p className="mt-2 text-[25px] font-extrabold">{stage.prompt}</p>
            </div>

            <div>
              <div className="grid grid-cols-3 gap-5">
                {stage.answers.map((answer) => {
                  const selected = selectedAnswer === answer;
                  const correct = answer === stage.target;

                  return (
                    <motion.button
                      key={answer}
                      type="button"
                      onClick={() => handleAnswer(answer)}
                      disabled={answerState === "correct"}
                      whileHover={
                        answerState === "correct"
                          ? undefined
                          : { y: -6, scale: 1.04 }
                      }
                      whileTap={
                        answerState === "correct" ? undefined : { scale: 0.94 }
                      }
                      animate={
                        selected && answerState === "wrong"
                          ? { x: [0, -8, 8, -5, 5, 0] }
                          : undefined
                      }
                      className={`flex h-[175px] items-center justify-center rounded-[34px] border-[6px] text-[64px] font-black text-white shadow-xl outline-none transition focus-visible:ring-4 focus-visible:ring-white ${
                        answerState === "correct" && correct
                          ? "border-yellow-100 bg-yellow-400 text-amber-950"
                          : selected && answerState === "wrong"
                            ? "border-orange-200 bg-orange-100 text-orange-900"
                            : accentClasses.button
                      }`}
                    >
                      {answer}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-8 min-h-[126px] rounded-[30px] border-4 border-white bg-white/70 px-8 py-5 text-center shadow-inner">
                {answerState === "correct" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                  >
                    <p className={`text-[34px] font-black ${accentClasses.text}`}>
                      {successText}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="mt-4 rounded-full bg-amber-400 px-10 py-3 text-[24px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
                    >
                      다음으로
                    </button>
                  </motion.div>
                ) : (
                  <p className="pt-6 text-[30px] font-black text-slate-800">
                    {answerState === "wrong"
                      ? "다시 한번 해볼까요?"
                      : "알맞은 카드를 골라 주세요."}
                  </p>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </GameShell>
  );
}
