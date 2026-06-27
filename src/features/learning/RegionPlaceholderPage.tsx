import { useNavigate, useParams } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

const REGION_TITLES: Record<string, string> = {
  "memory-meadow": "기억의 초원",
  "echo-lake": "울림의 호수",
  "letter-shard-tower": "글자 조각의 탑",
  "nameless-village": "이름 없는 마을",
  "eraser-monster-castle": "지우개 몬스터의 성",
};

export function RegionPlaceholderPage() {
  const navigate = useNavigate();
  const { regionId } = useParams();
  const title = regionId ? REGION_TITLES[regionId] : undefined;

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-300 via-sky-300 to-indigo-400 px-16 text-center text-slate-900">
        <section className="rounded-[32px] border-4 border-white/80 bg-white/85 px-12 py-10 shadow-2xl">
          <p className="text-[22px] font-black uppercase tracking-[0.18em] text-sky-700">
            Region
          </p>
          <h1 className="mt-3 text-[58px] font-black">
            {title ?? "새 지역"}
          </h1>
          <p className="mt-4 text-[26px] font-extrabold">
            이 지역의 학습 게임은 다음 단계에서 만들 예정이에요.
          </p>
          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-8 rounded-full bg-amber-400 px-10 py-4 text-[24px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            지도로 돌아가기
          </button>
        </section>
      </div>
    </GameShell>
  );
}
