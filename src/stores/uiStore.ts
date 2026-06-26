import { create } from "zustand";

type UiState = {
  orientationHelpVisible: boolean;
  setOrientationHelpVisible: (visible: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  orientationHelpVisible: false,
  setOrientationHelpVisible: (visible) =>
    set({ orientationHelpVisible: visible }),
}));
