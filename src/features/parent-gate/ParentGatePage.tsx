import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

export function ParentGatePage() {
  const navigate = useNavigate();

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-300 via-cyan-200 to-emerald-200 px-16 text-center text-sky-950">
        <section className="w-[680px] rounded-[36px] border-4 border-white bg-white/90 px-12 py-10 shadow-2xl">
          <p className="text-[23px] font-black text-cyan-700">
            보호자 확인
          </p>
          <h1 className="mt-3 text-[54px] font-black">보호자와 함께 열어요</h1>
          <p className="mt-5 text-[27px] font-extrabold leading-snug">
            이 화면은 결제 기능이 없는 프로토타입 보호자 게이트예요.
          </p>
          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-9 rounded-full bg-cyan-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            지도로 돌아가기
          </button>
        </section>
      </div>
    </GameShell>
  );
}
