import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

const introBackgroundUrl = `${import.meta.env.BASE_URL}assets/images/story/intro_erasing_letters.png`;

const storyPages = [
  "어느 날, 지우개 몬스터가 한글 왕국의 글자를 지워 버렸어요.",
  "이름을 잃어버린 주민들이 누리에게 도움을 요청했어요.",
  "누리와 함께 글자를 되찾으러 떠나 볼까요?",
];

export function IntroStoryPage() {
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(0);
  const isLastPage = pageIndex === storyPages.length - 1;

  function goToWorld() {
    navigate("/world");
  }

  function handleNext() {
    if (isLastPage) {
      goToWorld();
      return;
    }

    setPageIndex((current) => current + 1);
  }

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-slate-950 text-white">
        <img
          src={introBackgroundUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/15 via-transparent to-slate-950/65" />

        <button
          type="button"
          onClick={goToWorld}
          className="absolute right-10 top-8 z-20 rounded-2xl bg-white/85 px-7 py-4 text-2xl font-black text-slate-950 shadow-xl backdrop-blur-sm transition hover:scale-105 active:scale-95"
        >
          건너뛰기
        </button>

        <section className="absolute inset-x-0 bottom-10 z-10 px-16">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-white/90 p-8 text-center text-slate-950 shadow-2xl shadow-black/30 ring-4 ring-white/70 backdrop-blur-sm">
            <div className="mb-5 flex justify-center gap-3">
              {storyPages.map((_, index) => (
                <span
                  key={index}
                  className={[
                    "h-4 w-12 rounded-full transition",
                    index === pageIndex ? "bg-amber-400" : "bg-slate-300",
                  ].join(" ")}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={pageIndex}
                className="min-h-24 text-balance text-4xl font-black leading-tight"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.24 }}
              >
                {storyPages[pageIndex]}
              </motion.p>
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleNext}
              className="mt-7 min-h-20 rounded-3xl bg-amber-300 px-14 py-5 text-3xl font-black text-slate-950 shadow-xl shadow-amber-900/25 ring-4 ring-white"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.95, y: 2 }}
            >
              {isLastPage ? "왕국 지도로" : "다음"}
            </motion.button>
          </div>
        </section>
      </div>
    </GameShell>
  );
}
