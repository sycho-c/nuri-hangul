import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

const residents = ["누리", "나무", "나비", "다리", "노래"];

export function FestivalEndingPage() {
  const navigate = useNavigate();
  const completeRegionStage = useProgressStore(
    (state) => state.completeRegionStage,
  );

  useEffect(() => {
    completeRegionStage("festival-ending", 1);
  }, [completeRegionStage]);

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-yellow-200 via-emerald-200 to-sky-300 text-center text-amber-950">
        {Array.from({ length: 18 }, (_, index) => (
          <motion.span
            key={index}
            className="absolute text-[36px] font-black text-yellow-400 drop-shadow"
            style={{ left: 120 + (index % 9) * 125, top: 70 + (index % 4) * 135 }}
            initial={{ opacity: 0, y: -18, rotate: -20 }}
            animate={{ opacity: [0, 1, 1], y: [0, 18, 0], rotate: 20 }}
            transition={{
              duration: 2.3,
              delay: index * 0.05,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            ★
          </motion.span>
        ))}

        <main className="relative z-10 flex h-full w-full items-center justify-center px-16">
          <motion.section
            className="w-[820px] rounded-[42px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl"
            initial={{ opacity: 0, y: 34, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.32 }}
          >
            <p className="text-[24px] font-black text-emerald-700">
              왕국 축제 엔딩
            </p>
            <h1 className="mt-3 text-[58px] font-black leading-tight">
              한글 왕국이 다시 빛나요!
            </h1>
            <p className="mt-4 text-[28px] font-extrabold">
              누리와 함께 모든 글자를 되찾았어요.
            </p>

            <div className="mt-8 grid grid-cols-5 gap-3">
              {residents.map((resident, index) => (
                <motion.div
                  key={resident}
                  className="rounded-[24px] border-4 border-emerald-100 bg-emerald-50 px-3 py-5 text-[24px] font-black text-emerald-900 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.08 }}
                >
                  {resident}
                </motion.div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("/world")}
              className="mt-9 rounded-full bg-emerald-500 px-12 py-5 text-[26px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              왕국 지도로
            </button>
          </motion.section>
        </main>
      </div>
    </GameShell>
  );
}
