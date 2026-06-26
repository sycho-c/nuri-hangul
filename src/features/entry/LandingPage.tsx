import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useUiStore } from "../../stores/uiStore";
import { enterLandscapeFullscreen } from "../../lib/displayMode";

export function LandingPage() {
  const navigate = useNavigate();
  const setOrientationHelpVisible = useUiStore(
    (state) => state.setOrientationHelpVisible,
  );

  async function handleStart() {
    const result = await enterLandscapeFullscreen();
    setOrientationHelpVisible(!result.ok);
    navigate("/play");
  }

  return (
    <main className="min-h-dvh overflow-hidden bg-nuri-night text-white">
      <section className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="mb-3 text-lg font-semibold text-nuri-sun"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Nuri World
        </motion.p>
        <motion.h1
          className="text-balance text-4xl font-black leading-tight sm:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          누리의 한글 왕국
        </motion.h1>
        <motion.p
          className="mt-5 max-w-xl text-pretty text-lg text-slate-200"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
        >
          지워진 글자를 되찾아 한글 왕국을 다시 밝히는 첫 번째 모험.
        </motion.p>
        <motion.button
          type="button"
          onClick={handleStart}
          className="mt-10 rounded-2xl bg-nuri-sun px-10 py-5 text-2xl font-black text-slate-950 shadow-xl shadow-black/30 transition hover:scale-105 active:scale-95"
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
