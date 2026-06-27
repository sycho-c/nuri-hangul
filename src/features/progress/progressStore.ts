import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RegionId =
  | "memory-meadow"
  | "echo-lake"
  | "letter-tower"
  | "nameless-village"
  | "monster-castle"
  | "festival-ending";

export type RegionStatus = "available" | "in_progress" | "completed";

export type RegionProgress = {
  id: RegionId;
  completedStages: number;
  totalStages: number;
  status: RegionStatus;
};

type ProgressState = {
  freeDemoMode: true;
  regions: Record<RegionId, RegionProgress>;
  completeRegionStage: (regionId: RegionId, stageNumber: number) => void;
  completeMemoryMeadowStage: (stageNumber: number) => void;
  resetProgress: () => void;
};

function createDefaultRegions(): Record<RegionId, RegionProgress> {
  return {
    "memory-meadow": {
      id: "memory-meadow",
      completedStages: 0,
      totalStages: 5,
      status: "available",
    },
    "echo-lake": {
      id: "echo-lake",
      completedStages: 0,
      totalStages: 5,
      status: "available",
    },
    "letter-tower": {
      id: "letter-tower",
      completedStages: 0,
      totalStages: 5,
      status: "available",
    },
    "nameless-village": {
      id: "nameless-village",
      completedStages: 0,
      totalStages: 5,
      status: "available",
    },
    "monster-castle": {
      id: "monster-castle",
      completedStages: 0,
      totalStages: 5,
      status: "available",
    },
    "festival-ending": {
      id: "festival-ending",
      completedStages: 0,
      totalStages: 1,
      status: "available",
    },
  };
}

function getProgressStatus(
  completedStages: number,
  totalStages: number,
): RegionStatus {
  if (completedStages >= totalStages) return "completed";
  if (completedStages > 0) return "in_progress";
  return "available";
}

function normalizeRegions(
  regions?: Partial<Record<string, Partial<RegionProgress>>>,
) {
  const oldIdMap: Record<string, RegionId> = {
    "letter-shard-tower": "letter-tower",
    "eraser-monster-castle": "monster-castle",
  };

  const normalized = createDefaultRegions();

  Object.entries(regions ?? {}).forEach(([rawId, region]) => {
    const id = (oldIdMap[rawId] ?? rawId) as RegionId;

    if (!(id in normalized)) return;

    const base = normalized[id];
    const completedStages = Math.min(
      Math.max(region?.completedStages ?? base.completedStages, 0),
      base.totalStages,
    );

    normalized[id] = {
      ...base,
      completedStages,
      status: getProgressStatus(completedStages, base.totalStages),
    };
  });

  return normalized;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      freeDemoMode: true,
      regions: createDefaultRegions(),
      completeRegionStage: (regionId, stageNumber) =>
        set((state) => {
          const region = state.regions[regionId];
          const completedStages = Math.min(
            Math.max(region.completedStages, stageNumber),
            region.totalStages,
          );

          return {
            freeDemoMode: true,
            regions: {
              ...state.regions,
              [regionId]: {
                ...region,
                completedStages,
                status: getProgressStatus(completedStages, region.totalStages),
              },
            },
          };
        }),
      completeMemoryMeadowStage: (stageNumber) =>
        set((state) => {
          const region = state.regions["memory-meadow"];
          const completedStages = Math.min(
            Math.max(region.completedStages, stageNumber),
            region.totalStages,
          );

          return {
            freeDemoMode: true,
            regions: {
              ...state.regions,
              "memory-meadow": {
                ...region,
                completedStages,
                status: getProgressStatus(completedStages, region.totalStages),
              },
            },
          };
        }),
      resetProgress: () =>
        set({
          freeDemoMode: true,
          regions: createDefaultRegions(),
        }),
    }),
    {
      name: "nuri-hangul-progress",
      version: 4,
      migrate: (persistedState) => {
        const state = persistedState as
          | { regions?: Partial<Record<string, Partial<RegionProgress>>> }
          | undefined;

        return {
          freeDemoMode: true,
          regions: normalizeRegions(state?.regions),
        };
      },
    },
  ),
);
