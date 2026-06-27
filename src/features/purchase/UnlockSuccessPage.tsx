import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

export function UnlockSuccessPage() {
  const navigate = useNavigate();

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-200 via-yellow-100 to-sky-200 px-16 text-center text-emerald-950">
        <section className="w-[760px] rounded-[36px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <p className="text-[23px] font-black text-emerald-700">
            Archived Prototype Route
          </p>
          <h1 className="mt-3 text-[52px] font-black">
            해금 성공 화면은 활성 데모에서 사용하지 않아요
          </h1>
          <p className="mt-5 text-[27px] font-extrabold leading-snug">
            모든 MVP 지역은 처음부터 무료로 열려 있습니다. 최종 보상은 왕국
            축제 엔딩에서 확인해 주세요.
          </p>
          <button
            type="button"
            onClick={() => navigate("/ending/festival")}
            className="mt-9 rounded-full bg-emerald-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            축제 엔딩으로
          </button>
        </section>
      </div>
    </GameShell>
  );
}
