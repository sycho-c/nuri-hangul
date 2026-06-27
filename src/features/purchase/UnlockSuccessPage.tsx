import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

const MAP_REGIONS = [
  { label: "초원", x: 250, y: 280, rotate: -12, color: "bg-emerald-300" },
  { label: "호수", x: 445, y: 220, rotate: 9, color: "bg-cyan-300" },
  { label: "탑", x: 640, y: 305, rotate: -5, color: "bg-violet-300" },
  { label: "마을", x: 820, y: 235, rotate: 13, color: "bg-amber-300" },
  { label: "성", x: 965, y: 330, rotate: -10, color: "bg-rose-300" },
];

function UnlockedIcon() {
  return (
    <svg
      viewBox="0 0 220 220"
      role="img"
      aria-label="열린 자물쇠"
      className="h-[160px] w-[160px] drop-shadow-[0_16px_20px_rgba(4,120,87,0.28)]"
    >
      <motion.path
        d="M76 96V66c0-27 19-46 46-46 20 0 36 10 43 27"
        fill="none"
        stroke="#047857"
        strokeWidth="18"
        strokeLinecap="round"
        initial={{ pathLength: 0, rotate: -16, originX: "76px", originY: "96px" }}
        animate={{ pathLength: 1, rotate: -36 }}
        transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
      />
      <motion.rect
        x="46"
        y="88"
        width="128"
        height="98"
        rx="26"
        fill="#facc15"
        stroke="#fef3c7"
        strokeWidth="10"
        initial={{ scale: 0.65, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.45, delay: 0.1 }}
      />
      <motion.circle
        cx="110"
        cy="128"
        r="13"
        fill="#92400e"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.55, type: "spring", bounce: 0.45 }}
      />
      <motion.path
        d="M110 139v24"
        stroke="#92400e"
        strokeWidth="12"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.7, duration: 0.25 }}
      />
    </svg>
  );
}

export function UnlockSuccessPage() {
  const navigate = useNavigate();
  const unlockMvpRegions = useProgressStore((state) => state.unlockMvpRegions);

  useEffect(() => {
    unlockMvpRegions();
  }, [unlockMvpRegions]);

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-300 via-yellow-100 to-sky-300 text-center text-emerald-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.7),transparent_54%)]" />

        {MAP_REGIONS.map((region, index) => (
          <motion.div
            key={region.label}
            className={`absolute flex h-[110px] w-[150px] items-center justify-center rounded-[28px] border-4 border-white/85 ${region.color} text-[26px] font-black shadow-2xl`}
            style={{ left: region.x, top: region.y, rotate: region.rotate }}
            initial={{ opacity: 0, scale: 0.35, x: 0, y: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            transition={{
              delay: 0.35 + index * 0.12,
              type: "spring",
              bounce: 0.45,
            }}
          >
            {region.label}
          </motion.div>
        ))}

        {Array.from({ length: 16 }, (_, index) => (
          <motion.span
            key={index}
            className="absolute text-[34px] font-black text-yellow-300 drop-shadow-[0_4px_8px_rgba(146,64,14,0.45)]"
            style={{
              left: 640,
              top: 350,
            }}
            initial={{ opacity: 0, scale: 0.25 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.25, 1.15, 0.75],
              x: Math.cos(index * 0.72) * (150 + index * 10),
              y: Math.sin(index * 0.72) * (95 + index * 7),
              rotate: 180,
            }}
            transition={{ duration: 1.35, delay: 0.55 + index * 0.035 }}
          >
            ★
          </motion.span>
        ))}

        <main className="relative z-10 flex h-full w-full items-center justify-center px-16">
          <motion.section
            className="w-[760px] rounded-[42px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl"
            initial={{ opacity: 0, y: 36, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.3 }}
          >
            <motion.div
              className="mx-auto flex h-[190px] w-[190px] items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-100"
              initial={{ scale: 0.8 }}
              animate={{ scale: [0.8, 1.08, 1] }}
              transition={{ delay: 0.18, duration: 0.65 }}
            >
              <UnlockedIcon />
            </motion.div>

            <motion.h1
              className="mt-6 text-[56px] font-black leading-tight"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62 }}
            >
              왕국의 문이 열렸어요!
            </motion.h1>
            <motion.p
              className="mt-4 text-[30px] font-extrabold leading-snug"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.76 }}
            >
              누리와 함께 남은 모험을 떠나요!
            </motion.p>

            <motion.button
              type="button"
              onClick={() => navigate("/world")}
              className="mt-9 rounded-full bg-emerald-500 px-12 py-5 text-[26px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ delay: 0.9 }}
            >
              모험 계속하기
            </motion.button>
          </motion.section>
        </main>
      </div>
    </GameShell>
  );
}
