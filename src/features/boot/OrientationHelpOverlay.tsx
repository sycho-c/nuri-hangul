import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useFullscreenLandscape } from "@shared/hooks/useFullscreenLandscape";
import { useAppStore } from "@shared/stores/appStore";

export function OrientationHelpOverlay() {
  const orientationHelpVisible = useAppStore(
    (state) => state.orientationHelpVisible,
  );
  const setOrientationHelpVisible = useAppStore(
    (state) => state.setOrientationHelpVisible,
  );
  const { isLandscape } = useFullscreenLandscape();

  useEffect(() => {
    if (isLandscape) {
      setOrientationHelpVisible(false);
    }
  }, [isLandscape, setOrientationHelpVisible]);

  return (
    <AnimatePresence>
      {orientationHelpVisible ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-6 text-center text-white backdrop-blur"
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
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
