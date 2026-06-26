type DisplayModeResult = {
  ok: boolean;
  fullscreenOk: boolean;
  orientationOk: boolean;
};

export async function enterLandscapeFullscreen(): Promise<DisplayModeResult> {
  const fullscreenOk = await requestFullscreen();
  const orientationOk = await lockLandscape();

  return {
    ok: fullscreenOk && orientationOk,
    fullscreenOk,
    orientationOk,
  };
}

async function requestFullscreen() {
  if (document.fullscreenElement) {
    return true;
  }

  const target = document.documentElement;

  try {
    if (!target.requestFullscreen) {
      return false;
    }

    await target.requestFullscreen();
    return true;
  } catch {
    return false;
  }
}

async function lockLandscape() {
  const orientation = screen.orientation;

  try {
    if (!orientation?.lock) {
      return false;
    }

    await orientation.lock("landscape");
    return true;
  } catch {
    return false;
  }
}
