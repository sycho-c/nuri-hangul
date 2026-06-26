import { AnimatePresence, motion } from "framer-motion";
import { useUiStore } from "../../stores/uiStore";

export function OrientationHelpOverlay() {
  const visible = useUiStore((state) => state.orientationHelpVisible);
  const setVisible = useUiStore((state) => state.setOrientationHelpVisible);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-6 text-center backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="max-w-md rounded-3xl bg-white p-7 text-slate-950 shadow-2xl"
            initial={{ scale: 0.92, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 16 }}
          >
            <p className="text-2xl font-black">
              휴대폰을 가로로 돌려서 시작해 주세요.
            </p>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white"
            >
              확인
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
