import { create } from "zustand";

type AppState = {
  gameStarted: boolean;
  setGameStarted: (gameStarted: boolean) => void;
  orientationHelpVisible: boolean;
  setOrientationHelpVisible: (orientationHelpVisible: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  gameStarted: false,
  setGameStarted: (gameStarted) => set({ gameStarted }),
  orientationHelpVisible: false,
  setOrientationHelpVisible: (orientationHelpVisible) =>
    set({ orientationHelpVisible }),
}));
