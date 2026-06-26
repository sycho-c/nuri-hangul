import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Pretendard",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        nuri: {
          night: "#0f172a",
          sky: "#7dd3fc",
          leaf: "#86efac",
          sun: "#fde68a",
          berry: "#f9a8d4",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
