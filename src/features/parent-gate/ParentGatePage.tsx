import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

export function ParentGatePage() {
  const navigate = useNavigate();

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-200 via-sky-100 to-emerald-100 px-16 text-center text-slate-950">
        <section className="w-[760px] rounded-[36px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <p className="text-[23px] font-black text-slate-600">
            Archived Prototype Route
          </p>
          <h1 className="mt-3 text-[52px] font-black">
            보호자 게이트는 활성 데모에서 사용하지 않아요
          </h1>
          <p className="mt-5 text-[27px] font-extrabold leading-snug">
            GitHub Pages 버전은 전체 무료 플레이 데모입니다. 모든 MVP
            콘텐츠는 월드맵에서 바로 플레이할 수 있어요.
          </p>
          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-9 rounded-full bg-emerald-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            무료 데모로 돌아가기
          </button>
        </section>
      </div>
    </GameShell>
  );
}
