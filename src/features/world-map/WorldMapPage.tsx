import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  RegionId,
  RegionStatus,
  useProgressStore,
} from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

type RegionMarker = {
  id: RegionId;
  name: string;
  x: number;
  y: number;
  width: number;
  route: string;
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
    id: "letter-tower",
    name: "글자 조각의 탑",
    x: 655,
    y: 355,
    width: 270,
    route: "/region/letter-tower",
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
    id: "monster-castle",
    name: "지우개 몬스터의 성",
    x: 930,
    y: 175,
    width: 290,
    route: "/region/monster-castle",
  },
  {
    id: "festival-ending",
    name: "왕국 축제 엔딩",
    x: 960,
    y: 555,
    width: 250,
    route: "/ending/festival",
  },
];

function getStatusText(status: RegionStatus) {
  if (status === "completed") return "완료";
  if (status === "in_progress") return "진행 중";
  return "준비됨";
}

function getStatusStyles(status: RegionStatus) {
  if (status === "completed") {
    return "border-yellow-200 bg-yellow-400 text-amber-950 shadow-yellow-900/40";
  }

  if (status === "in_progress") {
    return "border-sky-100 bg-sky-500 text-white shadow-sky-950/40";
  }

  return "border-emerald-100 bg-emerald-500 text-white shadow-emerald-950/40";
}

export function WorldMapPage() {
  const navigate = useNavigate();
  const regions = useProgressStore((state) => state.regions);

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
            const statusText = getStatusText(progress.status);

            return (
              <motion.button
                key={marker.id}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08 * index, type: "spring", bounce: 0.3 }}
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => navigate(marker.route)}
                className={`absolute rounded-[26px] border-4 px-5 py-3 text-center shadow-xl outline-none ring-4 ring-transparent transition focus-visible:ring-white/80 ${getStatusStyles(
                  progress.status,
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
                  <span aria-hidden>
                    {progress.status === "completed" ? "★" : "다음 모험"}
                  </span>
                  <span>{statusText}</span>
                  <span>
                    {progress.completedStages}/{progress.totalStages}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigate("/settings")}
          className="absolute right-8 top-6 rounded-full border-4 border-amber-200 bg-amber-50/95 px-7 py-3 text-[24px] font-black text-amber-900 shadow-xl transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          설정
        </button>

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
            <span className="h-5 w-5 rounded-full bg-emerald-500" /> 준비됨
          </span>
        </div>
      </div>
    </GameShell>
  );
}
