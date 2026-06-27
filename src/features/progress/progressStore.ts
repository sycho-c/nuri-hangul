import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RegionId =
  | "memory-meadow"
  | "echo-lake"
  | "letter-shard-tower"
  | "nameless-village"
  | "eraser-monster-castle";

export type RegionStatus = "locked" | "unlocked" | "completed";

export type RegionProgress = {
  id: RegionId;
  completedStages: number;
  totalStages: number;
  status: RegionStatus;
  teaserAvailable?: boolean;
};

type ProgressState = {
  regions: Record<RegionId, RegionProgress>;
  setRegionProgress: (
    regionId: RegionId,
    progress: Partial<Omit<RegionProgress, "id">>,
  ) => void;
  completeMemoryMeadowStage: (stageNumber: number) => void;
  completeEchoLakeTeaser: () => void;
  unlockMvpRegions: () => void;
};

const defaultRegions: Record<RegionId, RegionProgress> = {
  "memory-meadow": {
    id: "memory-meadow",
    completedStages: 0,
    totalStages: 5,
    status: "unlocked",
  },
  "echo-lake": {
    id: "echo-lake",
    completedStages: 0,
    totalStages: 1,
    status: "locked",
    teaserAvailable: false,
  },
  "letter-shard-tower": {
    id: "letter-shard-tower",
    completedStages: 0,
    totalStages: 5,
    status: "locked",
  },
  "nameless-village": {
    id: "nameless-village",
    completedStages: 0,
    totalStages: 5,
    status: "locked",
  },
  "eraser-monster-castle": {
    id: "eraser-monster-castle",
    completedStages: 0,
    totalStages: 1,
    status: "locked",
  },
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      regions: defaultRegions,
      setRegionProgress: (regionId, progress) =>
        set((state) => ({
          regions: {
            ...state.regions,
            [regionId]: {
              ...state.regions[regionId],
              ...progress,
            },
          },
        })),
      completeMemoryMeadowStage: (stageNumber) =>
        set((state) => {
          const completedStages = Math.max(
            state.regions["memory-meadow"].completedStages,
            Math.min(stageNumber, state.regions["memory-meadow"].totalStages),
          );
          const memoryCompleted =
            completedStages >= state.regions["memory-meadow"].totalStages;

          return {
            regions: {
              ...state.regions,
              "memory-meadow": {
                ...state.regions["memory-meadow"],
                completedStages,
                status: memoryCompleted ? "completed" : "unlocked",
              },
              "echo-lake": {
                ...state.regions["echo-lake"],
                teaserAvailable:
                  memoryCompleted ||
                  state.regions["echo-lake"].teaserAvailable,
              },
            },
          };
        }),
      completeEchoLakeTeaser: () =>
        set((state) => ({
          regions: {
            ...state.regions,
            "echo-lake": {
              ...state.regions["echo-lake"],
              completedStages: 1,
              status: "locked",
              teaserAvailable: false,
            },
          },
        })),
      unlockMvpRegions: () =>
        set((state) => ({
          regions: {
            ...state.regions,
            "memory-meadow": {
              ...state.regions["memory-meadow"],
              status:
                state.regions["memory-meadow"].status === "completed"
                  ? "completed"
                  : "unlocked",
            },
            "echo-lake": {
              ...state.regions["echo-lake"],
              status:
                state.regions["echo-lake"].status === "completed"
                  ? "completed"
                  : "unlocked",
              teaserAvailable: false,
            },
            "letter-shard-tower": {
              ...state.regions["letter-shard-tower"],
              status:
                state.regions["letter-shard-tower"].status === "completed"
                  ? "completed"
                  : "unlocked",
            },
            "nameless-village": {
              ...state.regions["nameless-village"],
              status:
                state.regions["nameless-village"].status === "completed"
                  ? "completed"
                  : "unlocked",
            },
            "eraser-monster-castle": {
              ...state.regions["eraser-monster-castle"],
              status:
                state.regions["eraser-monster-castle"].status === "completed"
                  ? "completed"
                  : "unlocked",
            },
          },
        })),
    }),
    {
      name: "nuri-hangul-progress",
      version: 3,
      migrate: (persistedState) => {
        const state = persistedState as ProgressState | undefined;

        if (!state?.regions) {
          return { regions: defaultRegions };
        }

        const memoryCompleted =
          state.regions["memory-meadow"]?.completedStages >=
          defaultRegions["memory-meadow"].totalStages;
        const echoCompleted = state.regions["echo-lake"]?.completedStages >= 1;

        return {
          ...state,
          regions: {
            ...defaultRegions,
            ...state.regions,
            "echo-lake": {
              ...defaultRegions["echo-lake"],
              ...state.regions["echo-lake"],
              totalStages: 1,
              status: "locked",
              teaserAvailable: memoryCompleted && !echoCompleted,
            },
          },
        };
      },
    },
  ),
);
