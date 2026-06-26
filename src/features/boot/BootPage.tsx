import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useFullscreenLandscape } from "@shared/hooks/useFullscreenLandscape";
import { useAppStore } from "@shared/stores/appStore";

export function BootPage() {
  const navigate = useNavigate();
  const setGameStarted = useAppStore((state) => state.setGameStarted);
  const setOrientationHelpVisible = useAppStore(
    (state) => state.setOrientationHelpVisible,
  );
  const { isLandscape, startFullscreenLandscape } = useFullscreenLandscape();

  async function handleStart() {
    const result = await startFullscreenLandscape();

    setGameStarted(true);
    setOrientationHelpVisible(
      !result.orientationLocked && !isLandscape && isMobileLikeViewport(),
    );
    navigate("/title");
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-gradient-to-br from-sky-300 via-emerald-200 to-amber-100 px-6 text-center text-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.7),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.45),transparent_22%)]" />
      <section className="relative flex max-w-2xl flex-col items-center">
        <motion.p
          className="text-sm font-black uppercase tracking-[0.28em] text-emerald-800"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Nuri World
        </motion.p>
        <motion.h1
          className="mt-4 text-balance text-5xl font-black leading-tight sm:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          누리의 한글 왕국
        </motion.h1>
        <motion.p
          className="mt-5 text-pretty text-xl font-bold text-slate-700"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
        >
          휴대폰을 가로로 돌리고 모험을 시작해요.
        </motion.p>
        <motion.button
          type="button"
          onClick={handleStart}
          className="mt-10 rounded-3xl bg-amber-300 px-12 py-6 text-2xl font-black text-slate-950 shadow-2xl shadow-amber-900/25 ring-4 ring-white/70 transition hover:scale-105 active:scale-95"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.24 }}
        >
          모험 시작하기
        </motion.button>
      </section>
    </main>
  );
}

function isMobileLikeViewport() {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.matchMedia("(pointer: coarse)").matches &&
    Math.min(window.innerWidth, window.innerHeight) < 900
  );
}
