import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

const ECHO_LAKE_IMAGE = `${import.meta.env.BASE_URL}assets/images/backgrounds/echo_lake.png`;
const VOWEL_TEASER = {
  stageNumber: 1,
  vowel: "ㅏ",
  label: "아",
  answers: ["ㅓ", "ㅏ", "ㅗ"],
};

type AnswerState = "idle" | "wrong" | "solved";

function RippleSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {["ㅏ", "아", "★", "물결", "ㅏ", "아"].map((sparkle, index) => (
        <motion.span
          key={`${sparkle}-${index}`}
          className="absolute text-[38px] font-black text-cyan-100 drop-shadow-[0_4px_8px_rgba(14,116,144,0.75)]"
          initial={{ opacity: 0, scale: 0.3, x: 610, y: 330 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.3, 1.15, 0.85],
            x: 610 + Math.cos(index * 1.05) * (130 + index * 22),
            y: 330 + Math.sin(index * 1.05) * (90 + index * 14),
          }}
          transition={{ duration: 1.1, delay: index * 0.06 }}
        >
          {sparkle}
        </motion.span>
      ))}
    </div>
  );
}

export function EchoLakePage() {
  const navigate = useNavigate();
  const echoLake = useProgressStore((state) => state.regions["echo-lake"]);
  const completeEchoLakeTeaser = useProgressStore(
    (state) => state.completeEchoLakeTeaser,
  );
  const [answerState, setAnswerState] = useState<AnswerState>(
    echoLake.completedStages >= 1 ? "solved" : "idle",
  );
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const teaserPlayable =
    echoLake.teaserAvailable || echoLake.completedStages >= 1;

  function handleAnswer(answer: string) {
    if (!teaserPlayable || answerState === "solved") return;

    setSelectedAnswer(answer);

    if (answer === VOWEL_TEASER.vowel) {
      setAnswerState("solved");
      completeEchoLakeTeaser();
      return;
    }

    setAnswerState("wrong");
  }

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-sky-300">
        <img
          src={ECHO_LAKE_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-sky-950/10" />

        <AnimatePresence>
          {answerState === "solved" ? <RippleSparkles /> : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => navigate("/world")}
          className="absolute left-8 top-7 z-10 rounded-full border-4 border-sky-100 bg-white/90 px-7 py-3 text-[24px] font-black text-sky-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          지도로
        </button>

        <main className="relative z-10 flex h-full w-full items-center justify-center px-14">
          {teaserPlayable ? (
            <section className="grid w-[1020px] grid-cols-[330px_1fr] items-center gap-10 rounded-[42px] border-4 border-cyan-100 bg-white/88 px-12 py-9 text-center text-sky-950 shadow-2xl">
              <div>
                <p className="text-[23px] font-black text-cyan-700">
                  울림의 호수 맛보기
                </p>
                <motion.div
                  className="mt-5 flex h-[250px] items-center justify-center rounded-[36px] border-[6px] border-dashed border-cyan-300 bg-cyan-50 text-[150px] font-black leading-none text-cyan-900"
                  animate={
                    answerState === "solved"
                      ? { scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }
                      : undefined
                  }
                  transition={{ duration: 0.55 }}
                >
                  {VOWEL_TEASER.vowel}
                </motion.div>
                <h1 className="mt-4 text-[40px] font-black">
                  {VOWEL_TEASER.label}
                </h1>
                <p className="mt-2 text-[25px] font-extrabold">
                  호수에 비친 모음을 찾아 주세요!
                </p>
              </div>

              <div>
                <div className="grid grid-cols-3 gap-5">
                  {VOWEL_TEASER.answers.map((answer) => {
                    const selected = selectedAnswer === answer;
                    const correct = answer === VOWEL_TEASER.vowel;

                    return (
                      <motion.button
                        key={answer}
                        type="button"
                        onClick={() => handleAnswer(answer)}
                        disabled={answerState === "solved"}
                        whileHover={
                          answerState === "solved"
                            ? undefined
                            : { y: -6, scale: 1.04 }
                        }
                        whileTap={
                          answerState === "solved" ? undefined : { scale: 0.94 }
                        }
                        animate={
                          selected && answerState === "wrong"
                            ? { x: [0, -8, 8, -5, 5, 0] }
                            : undefined
                        }
                        className={`flex h-[175px] items-center justify-center rounded-[34px] border-[6px] text-[86px] font-black shadow-xl outline-none transition focus-visible:ring-4 focus-visible:ring-white ${
                          answerState === "solved" && correct
                            ? "border-yellow-100 bg-yellow-400 text-amber-950"
                            : selected && answerState === "wrong"
                              ? "border-orange-200 bg-orange-100 text-orange-900"
                              : "border-cyan-100 bg-cyan-500 text-white hover:bg-cyan-400"
                        }`}
                      >
                        {answer}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-8 min-h-[116px] rounded-[30px] border-4 border-cyan-100 bg-cyan-50 px-8 py-5 text-center shadow-inner">
                  <p className="pt-5 text-[30px] font-black text-cyan-800">
                    {answerState === "wrong"
                      ? "다시 한번 해볼까요?"
                      : answerState === "solved"
                        ? "모음을 찾았어요!"
                        : "알맞은 모음 카드를 골라 주세요."}
                  </p>
                </div>
              </div>
            </section>
          ) : (
            <section className="w-[620px] rounded-[36px] border-4 border-white bg-white/90 px-12 py-10 text-center text-sky-950 shadow-2xl">
              <h1 className="text-[50px] font-black">아직 물길이 닫혀 있어요</h1>
              <p className="mt-4 text-[26px] font-extrabold">
                기억의 초원을 먼저 모두 완료하면 울림의 호수가 열려요.
              </p>
              <button
                type="button"
                onClick={() => navigate("/world")}
                className="mt-8 rounded-full bg-cyan-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                지도로 돌아가기
              </button>
            </section>
          )}
        </main>

        <AnimatePresence>
          {answerState === "solved" ? (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center bg-sky-950/55 px-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.65 }}
            >
              <motion.div
                className="w-[580px] rounded-[34px] border-4 border-cyan-100 bg-white p-8 text-center text-sky-950 shadow-2xl"
                initial={{ scale: 0.82, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.65, type: "spring", bounce: 0.25 }}
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-[44px] font-black text-white shadow-inner">
                  ㅏ
                </div>
                <h2 className="mt-5 text-[38px] font-black">
                  모음 모험이 시작되었어요!
                </h2>
                <p className="mt-3 text-[26px] font-extrabold leading-snug">
                  다음 길은 보호자와 함께 열 수 있어요.
                </p>
                <div className="mt-7 flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate("/parent-gate")}
                    className="rounded-full bg-amber-400 px-8 py-4 text-[23px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
                  >
                    보호자 부르기
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/world")}
                    className="rounded-full bg-cyan-500 px-8 py-4 text-[23px] font-black text-white shadow-lg transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
                  >
                    나중에 하기
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </GameShell>
  );
}
