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
    totalStages: 5,
    status: "locked",
    teaserAvailable: true,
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
    }),
    {
      name: "nuri-hangul-progress",
      version: 1,
    },
  ),
);
