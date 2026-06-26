import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import {
  getConsonantStage,
  getNextConsonantStage,
} from "@data/consonantStages";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

type AnswerState = "idle" | "correct" | "wrong";

function playSuccessSound() {
  const AudioContextClass =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioContextClass) return;

  const audioContext = new AudioContextClass();
  const gain = audioContext.createGain();
  const firstTone = audioContext.createOscillator();
  const secondTone = audioContext.createOscillator();
  const now = audioContext.currentTime;

  gain.connect(audioContext.destination);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  firstTone.type = "sine";
  firstTone.frequency.setValueAtTime(660, now);
  firstTone.frequency.setValueAtTime(880, now + 0.15);
  firstTone.connect(gain);
  firstTone.start(now);
  firstTone.stop(now + 0.32);

  secondTone.type = "triangle";
  secondTone.frequency.setValueAtTime(990, now + 0.08);
  secondTone.connect(gain);
  secondTone.start(now + 0.08);
  secondTone.stop(now + 0.42);

  window.setTimeout(() => void audioContext.close(), 520);
}

function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {["가", "나", "다", "★", "ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"].map(
        (sparkle, index) => (
          <motion.span
            key={`${sparkle}-${index}`}
            className="absolute text-[42px] font-black text-yellow-300 drop-shadow-[0_4px_8px_rgba(120,53,15,0.7)]"
            initial={{
              opacity: 0,
              scale: 0.35,
              x: 590,
              y: 345,
              rotate: -20,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.35, 1.2, 0.8],
              x: 590 + Math.cos(index * 0.8) * (140 + index * 18),
              y: 345 + Math.sin(index * 0.8) * (100 + index * 12),
              rotate: 24,
            }}
            transition={{ duration: 1.1, delay: index * 0.04 }}
          >
            {sparkle}
          </motion.span>
        ),
      )}
    </div>
  );
}

export function ConsonantLearningPage() {
  const navigate = useNavigate();
  const { letter } = useParams();
  const stage = getConsonantStage(letter);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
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
  const nextStage = getNextConsonantStage(stage.stageNumber);

  function handleAnswer(answer: string) {
    if (!stage || !unlocked || answerState === "correct") return;

    setSelectedAnswer(answer);

    if (answer === stage.letter) {
      setAnswerState("correct");
      completeMemoryMeadowStage(stage.stageNumber);
      playSuccessSound();
      return;
    }

    setAnswerState("wrong");
  }

  function handleNext() {
    if (nextStage) {
      navigate(`/learning/consonant/${encodeURIComponent(nextStage.letter)}`);
      return;
    }

    navigate("/region/memory-meadow");
  }

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-300 via-lime-200 to-sky-300 px-16 text-center text-emerald-950">
        <AnimatePresence>{answerState === "correct" ? <Sparkles /> : null}</AnimatePresence>

        <button
          type="button"
          onClick={() => navigate("/region/memory-meadow")}
          className="absolute left-8 top-7 z-10 rounded-full border-4 border-emerald-200 bg-white/90 px-7 py-3 text-[24px] font-black text-emerald-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          초원으로
        </button>

        <main className="relative z-10 flex h-full w-full items-center justify-center">
          <section className="grid w-[1060px] grid-cols-[360px_1fr] items-center gap-10 rounded-[42px] border-4 border-white bg-white/88 px-12 py-9 shadow-2xl">
            <div className="text-center">
              <p className="text-[23px] font-black text-emerald-700">
                기억의 초원 {stage.stageNumber}단계
              </p>
              <motion.div
                className="mt-5 flex h-[255px] w-full items-center justify-center rounded-[36px] border-[6px] border-dashed border-emerald-300 bg-emerald-50 text-[150px] font-black leading-none text-emerald-900"
                animate={
                  answerState === "correct"
                    ? { scale: [1, 1.08, 1], rotate: [0, -2, 2, 0] }
                    : undefined
                }
                transition={{ duration: 0.55 }}
              >
                {stage.letter}
              </motion.div>
              <h1 className="mt-4 text-[40px] font-black">{stage.label}</h1>
              <p className="mt-2 text-[25px] font-extrabold">
                사라진 글자를 찾아 주세요!
              </p>
            </div>

            <div>
              {unlocked ? (
                <>
                  <div className="grid grid-cols-3 gap-5">
                    {stage.answers.map((answer) => {
                      const selected = selectedAnswer === answer;
                      const correct = answer === stage.letter;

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
                          className={`flex h-[175px] items-center justify-center rounded-[34px] border-[6px] text-[86px] font-black shadow-xl outline-none transition focus-visible:ring-4 focus-visible:ring-white ${
                            answerState === "correct" && correct
                              ? "border-yellow-100 bg-yellow-400 text-amber-950"
                              : selected && answerState === "wrong"
                                ? "border-orange-200 bg-orange-100 text-orange-900"
                                : "border-sky-100 bg-sky-500 text-white hover:bg-sky-400"
                          }`}
                          aria-label={`${answer} 선택`}
                        >
                          {answer}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="mt-8 min-h-[126px] rounded-[30px] border-4 border-emerald-100 bg-emerald-50 px-8 py-5 text-center shadow-inner">
                    {answerState === "correct" ? (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                      >
                        <p className="text-[34px] font-black text-emerald-700">
                          글자를 되찾았어요!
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
                      <p className="pt-6 text-[30px] font-black text-emerald-800">
                        {answerState === "wrong"
                          ? "다시 한번 해볼까요?"
                          : "알맞은 글자 카드를 골라 주세요."}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <p className="rounded-[30px] bg-stone-800 px-8 py-8 text-[30px] font-black text-white">
                  앞 단계를 먼저 완료해 주세요.
                </p>
              )}
            </div>
          </section>
        </main>
      </div>
    </GameShell>
  );
}
