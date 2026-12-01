import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#f4f2ec",
          raised: "#fffdf8",
          tint: "#e6e2d6",
          muted: "#6a6a60",
          "muted-tint": "#5c5c53",
          line: "#c4c8c0",
          ink: "#262521",
          deep: "#111111",
        },
        block: {
          DEFAULT: "#0b2545",
          raised: "#173457",
          deep: "#06162b",
          ink: "#f6f3ea",
          muted: "#c6d0da",
        },
        action: {
          DEFAULT: "#e85d04",
          hover: "#f47c2a",
          ink: "#111111",
        },
        tectonic: {
          night: "#0c1421",
          lowest: "#070e1b",
          low: "#141c29",
          container: "#18202d",
          high: "#222a38",
          highest: "#2d3543",
          on: "#dbe2f5",
          secondary: "#cac6bd",
          warm: "#e4beb4",
          sand: "#e7e2d8",
          "sand-deep": "#ebe6dc",
          "sand-ink": "#0b1320",
          ink: "#121d2f",
          muted: "#5f5b53",
          line: "#d8d1c3",
          "line-strong": "#cac3b5",
          rule: "#2a3b53",
          signal: "#ff5722",
        },
      },
      fontFamily: {
        display: [
          '"Barlow Condensed"',
          '"DIN Alternate"',
          '"Bahnschrift Condensed"',
          "sans-serif",
        ],
        body: ['"Source Sans 3"', '"Segoe UI"', "system-ui", "sans-serif"],
        mono: [
          "ui-monospace",
          '"SFMono-Regular"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        display: [
          "clamp(3.4rem, 7vw, 6rem)",
          { lineHeight: "1.04", letterSpacing: "-0.02em" },
        ],
        section: [
          "clamp(2.1rem, 4.6vw, 3.6rem)",
          { lineHeight: "1.08", letterSpacing: "-0.01em" },
        ],
        item: ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        lede: ["1.125rem", { lineHeight: "1.6" }],
        meta: ["0.75rem", { lineHeight: "1.4" }],
        "tectonic-hero": [
          "clamp(2.25rem, 4.4vw, 2.75rem)",
          { lineHeight: "0.98", letterSpacing: "-0.03em" },
        ],
      },
      maxWidth: {
        shell: "1320px",
      },
      transitionDuration: {
        base: "180ms",
      },
      transitionTimingFunction: {
        crisp: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
