import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { RegionId, useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

type RegionMarker = {
  id: RegionId;
  name: string;
  x: number;
  y: number;
  width: number;
  route?: string;
};

const WORLD_MAP_IMAGE = `${import.meta.env.BASE_URL}assets/images/backgrounds/world_map.png`;

const REGION_MARKERS: RegionMarker[] = [
  {
    id: "memory-meadow",
    name: "기억의 초원",
    x: 105,
    y: 250,
    width: 230,
    route: "/region/memory-meadow",
  },
  {
    id: "echo-lake",
    name: "울림의 호수",
    x: 315,
    y: 430,
    width: 250,
    route: "/region/echo-lake",
  },
  {
    id: "letter-shard-tower",
    name: "글자 조각의 탑",
    x: 655,
    y: 355,
    width: 270,
    route: "/region/letter-shard-tower",
  },
  {
    id: "nameless-village",
    name: "이름 없는 마을",
    x: 960,
    y: 315,
    width: 250,
    route: "/region/nameless-village",
  },
  {
    id: "eraser-monster-castle",
    name: "지우개 몬스터의 성",
    x: 930,
    y: 175,
    width: 290,
    route: "/region/eraser-monster-castle",
  },
];

function getStatusText(
  status: "locked" | "unlocked" | "completed",
  teaserAvailable?: boolean,
) {
  if (status === "completed") return "완료";
  if (status === "unlocked") return "진행 중";
  if (teaserAvailable) return "맛보기 잠김";
  return "잠김";
}

function getStatusStyles(
  status: "locked" | "unlocked" | "completed",
  teaserAvailable?: boolean,
) {
  if (status === "completed") {
    return "border-yellow-200 bg-yellow-400 text-amber-950 shadow-yellow-900/40";
  }

  if (status === "unlocked" || teaserAvailable) {
    return "border-sky-100 bg-sky-500 text-white shadow-sky-950/40";
  }

  return "border-stone-300 bg-stone-700 text-stone-100 shadow-stone-950/40";
}

function isRegionPlayable(
  region: ReturnType<typeof useProgressStore.getState>["regions"][RegionId],
) {
  return region.status === "unlocked" || region.teaserAvailable;
}

export function WorldMapPage() {
  const navigate = useNavigate();
  const regions = useProgressStore((state) => state.regions);
  const [lockedRegion, setLockedRegion] = useState<RegionMarker | null>(null);

  function handleRegionClick(marker: RegionMarker) {
    const region = regions[marker.id];

    if (isRegionPlayable(region) && marker.route) {
      navigate(marker.route);
      return;
    }

    setLockedRegion(marker);
  }

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-[#8bc9e8]">
        <img
          src={WORLD_MAP_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        <div className="absolute left-0 top-0 h-full w-full">
          {REGION_MARKERS.map((marker, index) => {
            const progress = regions[marker.id];
            const playable = isRegionPlayable(progress);
            const statusText = getStatusText(
              progress.status,
              progress.teaserAvailable,
            );

            return (
              <motion.button
                key={marker.id}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08 * index, type: "spring", bounce: 0.3 }}
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleRegionClick(marker)}
                className={`absolute rounded-[26px] border-4 px-5 py-3 text-center shadow-xl outline-none ring-4 ring-transparent transition focus-visible:ring-white/80 ${getStatusStyles(
                  progress.status,
                  progress.teaserAvailable,
                )}`}
                style={{
                  left: marker.x,
                  top: marker.y,
                  width: marker.width,
                }}
                aria-label={`${marker.name}, ${statusText}, ${progress.completedStages}/${progress.totalStages}`}
              >
                <span className="block text-[26px] font-black leading-tight drop-shadow">
                  {marker.name}
                </span>
                <span className="mt-2 flex items-center justify-center gap-2 text-[18px] font-extrabold">
                  <span aria-hidden>{playable ? "★" : "🔒"}</span>
                  <span>{statusText}</span>
                  <span>
                    {progress.completedStages}/{progress.totalStages}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="absolute left-8 top-6 rounded-full border-4 border-amber-200 bg-amber-50/95 px-7 py-3 text-[24px] font-black text-amber-900 shadow-xl">
          왕국 지도
        </div>

        <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-6 rounded-[24px] border-4 border-amber-200 bg-amber-50/95 px-8 py-4 text-[20px] font-black text-amber-950 shadow-xl">
          <span className="flex items-center gap-2">
            <span className="text-yellow-500">★</span> 완료
          </span>
          <span className="flex items-center gap-2">
            <span className="h-5 w-5 rounded-full bg-sky-500" /> 진행 중
          </span>
          <span className="flex items-center gap-2">
            <span>🔒</span> 잠김
          </span>
        </div>

        <AnimatePresence>
          {lockedRegion ? (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 px-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-[520px] rounded-[32px] border-4 border-amber-200 bg-amber-50 p-8 text-center text-amber-950 shadow-2xl"
                initial={{ scale: 0.82, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 16 }}
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-stone-700 text-[42px] shadow-inner">
                  🔒
                </div>
                <h2 className="mt-5 text-[38px] font-black">
                  이 길은 아직 잠겨 있어요.
                </h2>
                <p className="mt-3 text-[24px] font-extrabold leading-snug">
                  보호자와 함께 열 수 있어요.
                </p>
                <div className="mt-7 flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate("/parent-gate")}
                    className="rounded-full bg-amber-400 px-8 py-4 text-[23px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
                  >
                    보호자 부르기
                  </button>
                  <button
                    type="button"
                    onClick={() => setLockedRegion(null)}
                    className="rounded-full bg-sky-500 px-8 py-4 text-[23px] font-black text-white shadow-lg transition hover:bg-sky-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-200"
                  >
                    돌아가기
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </GameShell>
  );
}
