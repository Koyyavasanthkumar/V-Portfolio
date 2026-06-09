import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep_twilight: "#1F2937",
        french_blue: "#C4B5FD",
        bright_teal_blue: "#A78BFA",
        blue_green: "#C4B5FD",
        turquoise_surf: "#EDE9FE",
        sky_aqua: "#A78BFA",
        frosted_blue: "#6B7280",
        light_cyan: "#FFFFFF"
      },
      boxShadow: {
        glow: "0 18px 42px rgba(167, 139, 250, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.84)",
        premium: "12px 12px 24px rgba(0, 0, 0, 0.06), -12px -12px 24px rgba(255, 255, 255, 0.95)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
