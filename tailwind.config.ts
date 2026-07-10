import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canopy: "#0B3B2A", // deep forest — bands, footer, headings on light
        pine: "#12503A", // supporting dark green
        leaf: "#2E8F5B", // primary action green
        sprout: "#3FA96C", // hover / lively green
        fern: "#BFE3CC", // light foliage tint
        moss: "#EEF5EC", // soft section background
        paper: "#FBFCF7", // page background, warm off-white
        ink: "#16241C", // green-cast near-black text
        bark: "#5C6B60", // muted body text
        sun: "#E9BA4B", // sparing warm accent (highlights only)
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "Georgia", "serif"],
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        // Signature organic “leaf-cut” frames
        "leaf-a": "58% 42% 55% 45% / 52% 48% 45% 55%",
        "leaf-b": "45% 55% 48% 52% / 55% 45% 58% 42%",
        "leaf-c": "52% 48% 60% 40% / 45% 60% 40% 55%",
      },
      boxShadow: {
        lift: "0 14px 40px -18px rgba(11, 59, 42, 0.35)",
        card: "0 6px 24px -14px rgba(11, 59, 42, 0.25)",
      },
      maxWidth: {
        shell: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
