import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

export function UnlockSuccessPage() {
  const navigate = useNavigate();

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-300 via-yellow-100 to-sky-300 px-16 text-center text-emerald-950">
        <section className="w-[720px] rounded-[38px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-yellow-400 text-[48px] font-black shadow-inner">
            ★
          </div>
          <h1 className="mt-5 text-[56px] font-black">왕국 길이 열렸어요!</h1>
          <p className="mt-4 text-[28px] font-extrabold leading-snug">
            기본 한글 왕국 팩의 모든 MVP 지역을 둘러볼 수 있어요.
          </p>
          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-9 rounded-full bg-emerald-500 px-12 py-5 text-[26px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            왕국 지도로
          </button>
        </section>
      </div>
    </GameShell>
  );
}
