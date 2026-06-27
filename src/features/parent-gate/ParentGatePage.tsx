import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

function createMathProblem() {
  const left = Math.floor(Math.random() * 18) + 3;
  const right = Math.floor(Math.random() * 18) + 3;

  return {
    left,
    right,
    answer: left + right,
  };
}

export function ParentGatePage() {
  const navigate = useNavigate();
  const problem = useMemo(() => createMathProblem(), []);
  const [answer, setAnswer] = useState("");
  const [failures, setFailures] = useState(0);
  const [message, setMessage] = useState("숫자로 답을 입력해 주세요.");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAnswer = Number(answer);

    if (Number.isNaN(numericAnswer)) {
      setMessage("숫자만 입력해 주세요.");
      return;
    }

    if (numericAnswer === problem.answer) {
      navigate("/purchase");
      return;
    }

    const nextFailures = failures + 1;
    setFailures(nextFailures);
    setAnswer("");

    if (nextFailures >= 3) {
      navigate("/world");
      return;
    }

    setMessage("괜찮아요. 다시 한번 천천히 해볼까요?");
  }

  return (
    <GameShell>
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-300 via-cyan-200 to-emerald-200 px-16 text-center text-sky-950">
        <section className="w-[700px] rounded-[36px] border-4 border-white bg-white/92 px-12 py-10 shadow-2xl">
          <p className="text-[23px] font-black text-cyan-700">
            보호자 확인
          </p>
          <h1 className="mt-3 text-[52px] font-black">
            보호자만 진행해 주세요.
          </h1>
          <p className="mt-4 text-[25px] font-extrabold leading-snug">
            아이가 실수로 누르지 않도록 간단한 문제를 풀어 주세요.
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <label
              htmlFor="parent-gate-answer"
              className="block text-[48px] font-black"
            >
              {problem.left} + {problem.right} = ?
            </label>
            <input
              id="parent-gate-answer"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              type="number"
              inputMode="numeric"
              min={0}
              required
              autoFocus
              className="mt-5 h-[78px] w-[260px] rounded-[24px] border-4 border-cyan-200 bg-white px-6 text-center text-[38px] font-black text-sky-950 shadow-inner outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
            />

            <p className="mt-5 min-h-[34px] text-[23px] font-extrabold text-cyan-800">
              {message}
            </p>
            <p className="mt-1 text-[18px] font-bold text-sky-700">
              다시 시도 {failures}/3
            </p>

            <div className="mt-7 flex justify-center gap-4">
              <button
                type="submit"
                className="rounded-full bg-cyan-500 px-10 py-4 text-[24px] font-black text-white shadow-lg transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                확인
              </button>
              <button
                type="button"
                onClick={() => navigate("/world")}
                className="rounded-full bg-amber-400 px-10 py-4 text-[24px] font-black text-amber-950 shadow-lg transition hover:bg-amber-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                돌아가기
              </button>
            </div>
          </form>
        </section>
      </div>
    </GameShell>
  );
}
