import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f7f2e8",
        muted: "#736f66",
        line: "#d8cfbf",
        signal: "#d94b35",
        cyan: "#1f8ea8",
        moss: "#5b7f62",
        night: "#182027"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        line: "0 1px 0 rgba(17,17,17,0.12)"
      }
    }
  },
  plugins: []
} satisfies Config;
