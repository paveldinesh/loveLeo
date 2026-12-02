import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      canvas: "#FBF7F4",
      blush: "#F7E3E6",
      "blush-fade": "#E7BFB9",
      berry: "#6E2A3F",
      ink: "#2B1E22",
      cherry: "#A8323E",
      olive: "#6B7A3A",
    },
    fontFamily: {
      script: ["var(--font-caveat)", "cursive"],
      serif: ["var(--font-fraunces)", "Georgia", "serif"],
      sans: ["var(--font-inter)", "system-ui", "sans-serif"],
    },
    fontSize: {
      "14": ["0.875rem", { lineHeight: "1.5" }],
      "16": ["1rem", { lineHeight: "1.6" }],
      "17": ["1.0625rem", { lineHeight: "1.6" }],
      "20": ["1.25rem", { lineHeight: "1.5" }],
      "28": ["1.75rem", { lineHeight: "1.25" }],
      "40": ["2.5rem", { lineHeight: "1.15" }],
      "56": ["3.5rem", { lineHeight: "1.08" }],
    },
    extend: {
      maxWidth: {
        content: "1120px",
      },
      borderRadius: {
        card: "16px",
      },
      opacity: {
        "12": "0.12",
        "14": "0.14",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "logo-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "fade-up": "fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 400ms ease-out both",
        "logo-pulse": "logo-pulse 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
