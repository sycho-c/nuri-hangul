import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameShell } from "@shared/layouts/GameShell";

const titleBackgroundUrl = `${import.meta.env.BASE_URL}assets/images/backgrounds/title_screen.png`;
const floatingLetters = ["ㄱ", "ㄴ", "ㅏ", "ㅜ", "ㅎ"];

export function TitlePage() {
  const navigate = useNavigate();
  const [parentModalOpen, setParentModalOpen] = useState(false);

  return (
    <GameShell>
      <div className="relative h-full w-full overflow-hidden bg-sky-200 text-slate-950">
        <img
          src={titleBackgroundUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-emerald-950/20" />

        {floatingLetters.map((letter, index) => (
          <motion.span
            key={letter}
            className="absolute rounded-3xl bg-white/75 px-5 py-2 text-5xl font-black text-amber-500 shadow-xl shadow-black/10 ring-4 ring-white/60"
            style={{
              left: `${18 + index * 15}%`,
              top: `${18 + (index % 2) * 12}%`,
            }}
            initial={{ opacity: 0, y: 18, rotate: -6 }}
            animate={{
              opacity: 1,
              y: [0, -14, 0],
              rotate: [-4, 4, -4],
            }}
            transition={{
              delay: 0.25 + index * 0.08,
              duration: 3.2 + index * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {letter}
          </motion.span>
        ))}

        <section className="relative z-10 flex h-full w-full flex-col items-center justify-center px-16 text-center">
          <motion.div
            className="rounded-[2rem] bg-white/85 px-12 py-7 shadow-2xl shadow-emerald-950/20 ring-4 ring-white/70 backdrop-blur-sm"
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="text-xl font-black uppercase tracking-[0.24em] text-emerald-700">
              Nuri World
            </p>
            <h1 className="mt-3 text-7xl font-black leading-none text-slate-950">
              누리의 한글 왕국
            </h1>
          </motion.div>

          <div className="mt-10 grid w-[760px] max-w-full grid-cols-1 gap-5">
            <TitleButton onClick={() => navigate("/story/intro")} primary>
              새 모험 시작
            </TitleButton>
            <TitleButton onClick={() => navigate("/world")}>이어하기</TitleButton>
            <TitleButton onClick={() => setParentModalOpen(true)}>
              보호자 설정
            </TitleButton>
          </div>
        </section>

        <AnimatePresence>
          {parentModalOpen ? (
            <motion.div
              className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/65 px-12 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.dialog
                open
                className="m-0 w-[620px] max-w-full rounded-[2rem] bg-white p-9 text-center text-slate-950 shadow-2xl"
                initial={{ scale: 0.92, y: 18 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 18 }}
              >
                <h2 className="text-4xl font-black">보호자 설정</h2>
                <p className="mt-4 text-2xl font-bold text-slate-700">
                  보호자 설정 화면은 다음 단계에서 만들 예정입니다.
                </p>
                <motion.button
                  type="button"
                  onClick={() => setParentModalOpen(false)}
                  className="mt-8 rounded-2xl bg-slate-950 px-10 py-4 text-2xl font-black text-white"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  닫기
                </motion.button>
              </motion.dialog>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </GameShell>
  );
}

function TitleButton({
  children,
  onClick,
  primary = false,
}: {
  children: string;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={[
        "min-h-20 rounded-3xl px-10 py-5 text-3xl font-black shadow-2xl ring-4 ring-white/70 transition",
        primary
          ? "bg-amber-300 text-slate-950 shadow-amber-900/25"
          : "bg-white/90 text-slate-950 shadow-emerald-950/15 backdrop-blur-sm",
      ].join(" ")}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.95, y: 2 }}
    >
      {children}
    </motion.button>
  );
}
