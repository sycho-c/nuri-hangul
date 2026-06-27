import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

export function PurchasePage() {
  const navigate = useNavigate();

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-200 via-yellow-100 to-sky-200 px-16 text-center text-amber-950">
        <section className="w-[700px] rounded-[36px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <p className="text-[23px] font-black text-amber-700">
            프로토타입 구매 화면
          </p>
          <h1 className="mt-3 text-[54px] font-black">다음 길 열기</h1>
          <p className="mt-5 text-[27px] font-extrabold leading-snug">
            실제 결제는 아직 구현하지 않았어요. 보호자 게이트 이후 흐름을
            확인하는 화면입니다.
          </p>
          <button
            type="button"
            onClick={() => navigate("/world")}
            className="mt-9 rounded-full bg-amber-400 px-10 py-4 text-[24px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            지도로 돌아가기
          </button>
        </section>
      </div>
    </GameShell>
  );
}
