import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          DEFAULT: "#E8503A",
          light: "#F4845F",
        },
        bg: "#FAF7F2",
        card: "#FFFFFF",
        ink: "#1A1A1A",
        muted: "#7A7672",
        border: "#EDE8E3",
        success: {
          DEFAULT: "#10B981",
          bg: "#E6F4EC",
        },
        danger: "#EF4444",
        fof: "#8B5CF6",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04)",
        cardHover: "0 4px 12px rgba(16, 24, 40, 0.08)",
      },
      maxWidth: {
        app: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
