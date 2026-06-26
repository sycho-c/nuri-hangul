import { useCallback, useEffect, useMemo, useState } from "react";

type FullscreenLandscapeResult = {
  fullscreenRequested: boolean;
  orientationLocked: boolean;
};

type FullscreenLandscapeError = {
  fullscreen?: unknown;
  orientation?: unknown;
};

function getIsLandscape() {
  if (typeof window === "undefined") {
    return true;
  }

  return window.innerWidth >= window.innerHeight;
}

function getIsFullscreen() {
  if (typeof document === "undefined") {
    return false;
  }

  return Boolean(document.fullscreenElement);
}

export function useFullscreenLandscape() {
  const [isFullscreen, setIsFullscreen] = useState(getIsFullscreen);
  const [isLandscape, setIsLandscape] = useState(getIsLandscape);
  const [error, setError] = useState<FullscreenLandscapeError | null>(null);

  const isOrientationLockSupported = useMemo(() => {
    if (typeof screen === "undefined") {
      return false;
    }

    return typeof screen.orientation?.lock === "function";
  }, []);

  useEffect(() => {
    function syncDisplayState() {
      setIsFullscreen(getIsFullscreen());
      setIsLandscape(getIsLandscape());
    }

    syncDisplayState();

    document.addEventListener("fullscreenchange", syncDisplayState);
    window.addEventListener("resize", syncDisplayState);
    window.addEventListener("orientationchange", syncDisplayState);

    return () => {
      document.removeEventListener("fullscreenchange", syncDisplayState);
      window.removeEventListener("resize", syncDisplayState);
      window.removeEventListener("orientationchange", syncDisplayState);
    };
  }, []);

  const startFullscreenLandscape = useCallback(async () => {
    const nextError: FullscreenLandscapeError = {};
    let fullscreenRequested = getIsFullscreen();
    let orientationLocked = getIsLandscape();

    const root = document.getElementById("game-root") ?? document.documentElement;

    if (!fullscreenRequested && root.requestFullscreen) {
      try {
        await root.requestFullscreen();
        fullscreenRequested = true;
      } catch (fullscreenError) {
        nextError.fullscreen = fullscreenError;
      }
    }

    if (isOrientationLockSupported) {
      try {
        await screen.orientation.lock("landscape");
        orientationLocked = true;
      } catch (orientationError) {
        nextError.orientation = orientationError;
      }
    }

    setIsFullscreen(getIsFullscreen());
    setIsLandscape(getIsLandscape());
    setError(Object.keys(nextError).length > 0 ? nextError : null);

    return {
      fullscreenRequested,
      orientationLocked,
    } satisfies FullscreenLandscapeResult;
  }, [isOrientationLockSupported]);

  return {
    isFullscreen,
    isLandscape,
    isOrientationLockSupported,
    startFullscreenLandscape,
    error,
  };
}
