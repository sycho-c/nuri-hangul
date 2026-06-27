import { useNavigate } from "react-router-dom";
import { useProgressStore } from "@features/progress/progressStore";
import { GameShell } from "@shared/layouts/GameShell";

const INCLUDED_ITEMS = [
  "모음 본학습",
  "글자 조합",
  "받침 없는 단어",
  "지우개 몬스터의 성",
  "왕국 축제 엔딩",
];

const NOT_INCLUDED_ITEMS = [
  "받침 왕국",
  "쌍자음 왕국",
  "복합모음 왕국",
  "문장 왕국",
];

export function PurchasePage() {
  const navigate = useNavigate();
  const unlockMvpRegions = useProgressStore((state) => state.unlockMvpRegions);

  function handleMockPurchase() {
    unlockMvpRegions();
    navigate("/unlock-success");
  }

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-200 via-yellow-100 to-sky-200 px-14 text-amber-950">
        <section className="grid w-[1080px] grid-cols-[420px_1fr] gap-8 rounded-[36px] border-4 border-white bg-white/92 px-10 py-8 shadow-2xl">
          <div className="rounded-[30px] border-4 border-amber-200 bg-amber-50 px-8 py-7 text-center shadow-inner">
            <p className="text-[22px] font-black text-amber-700">
              프로토타입 구매 화면
            </p>
            <h1 className="mt-4 text-[48px] font-black leading-tight">
              기본 한글 왕국 팩
            </h1>
            <p className="mt-5 text-[58px] font-black">4,400원</p>
            <p className="mt-2 rounded-full bg-amber-400 px-6 py-3 text-[24px] font-black">
              1회 결제
            </p>
            <p className="mt-5 text-[20px] font-extrabold leading-snug text-amber-800">
              실제 결제는 아직 연결하지 않은 mock 화면입니다.
            </p>
          </div>

          <div className="flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-5">
              <section className="rounded-[28px] border-4 border-emerald-100 bg-emerald-50 px-6 py-5">
                <h2 className="text-[27px] font-black text-emerald-800">
                  포함
                </h2>
                <ul className="mt-4 space-y-2 text-[22px] font-extrabold text-emerald-950">
                  {INCLUDED_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-[28px] border-4 border-stone-200 bg-stone-50 px-6 py-5">
                <h2 className="text-[27px] font-black text-stone-700">
                  미포함
                </h2>
                <ul className="mt-4 space-y-2 text-[22px] font-extrabold text-stone-700">
                  {NOT_INCLUDED_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span>잠김</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={handleMockPurchase}
                className="rounded-full bg-emerald-500 px-9 py-4 text-[23px] font-black text-white shadow-lg transition hover:bg-emerald-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                기본 한글 왕국 팩 열기
              </button>
              <button
                type="button"
                onClick={() => navigate("/world")}
                className="rounded-full bg-sky-500 px-9 py-4 text-[23px] font-black text-white shadow-lg transition hover:bg-sky-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                나중에 하기
              </button>
              <button
                type="button"
                onClick={handleMockPurchase}
                className="rounded-full bg-amber-400 px-9 py-4 text-[23px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                구매 복원
              </button>
            </div>
          </div>
        </section>
      </div>
    </GameShell>
  );
}
