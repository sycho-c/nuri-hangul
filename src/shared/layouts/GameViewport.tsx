import { useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { useFullscreenLandscape } from "@shared/hooks/useFullscreenLandscape";

const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;

type ViewportSize = {
  width: number;
  height: number;
};

function getViewportSize(): ViewportSize {
  if (typeof window === "undefined") {
    return {
      width: LOGICAL_WIDTH,
      height: LOGICAL_HEIGHT,
    };
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}

export function GameViewport({ children }: PropsWithChildren) {
  const [viewportSize, setViewportSize] = useState(getViewportSize);
  const { isFullscreen, isLandscape } = useFullscreenLandscape();

  useEffect(() => {
    function syncViewportSize() {
      setViewportSize(getViewportSize());
    }

    syncViewportSize();

    window.addEventListener("resize", syncViewportSize);
    window.addEventListener("orientationchange", syncViewportSize);

    return () => {
      window.removeEventListener("resize", syncViewportSize);
      window.removeEventListener("orientationchange", syncViewportSize);
    };
  }, []);

  const scale = useMemo(() => {
    const safeAreaPadding = 16;
    const availableWidth = Math.max(0, viewportSize.width - safeAreaPadding);
    const availableHeight = Math.max(0, viewportSize.height - safeAreaPadding);

    return Math.min(
      availableWidth / LOGICAL_WIDTH,
      availableHeight / LOGICAL_HEIGHT,
    );
  }, [viewportSize.height, viewportSize.width]);

  return (
    <section
      className="relative overflow-hidden rounded-lg bg-slate-900 shadow-2xl shadow-black/40"
      style={{
        width: LOGICAL_WIDTH * scale,
        height: LOGICAL_HEIGHT * scale,
      }}
      aria-label="Game viewport"
    >
      <div
        className="absolute left-0 top-0 h-[720px] w-[1280px] origin-top-left overflow-hidden"
        style={{
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
      {import.meta.env.DEV ? (
        <DebugOverlay
          viewportSize={viewportSize}
          isLandscape={isLandscape}
          isFullscreen={isFullscreen}
        />
      ) : null}
    </section>
  );
}

function DebugOverlay({
  viewportSize,
  isLandscape,
  isFullscreen,
}: {
  viewportSize: ViewportSize;
  isLandscape: boolean;
  isFullscreen: boolean;
}) {
  return (
    <aside className="pointer-events-none absolute right-2 top-2 z-50 rounded-md bg-black/70 px-3 py-2 text-left font-mono text-[10px] leading-relaxed text-white">
      <div>
        viewport: {viewportSize.width} x {viewportSize.height}
      </div>
      <div>orientation: {isLandscape ? "landscape" : "portrait"}</div>
      <div>fullscreen: {isFullscreen ? "yes" : "no"}</div>
    </aside>
  );
}
