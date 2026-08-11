import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        black: "#000000",
        "black-dark": "#181818", // Button bg və digər istifadə üçün
        "black-light": "rgba(117, 117, 117, 0.7)", // 757575 70%
        "black-lightest": "rgba(24, 24, 24, 0.1)", // 181818 10%
        grey: "rgba(24, 24, 24, 0.3)", // 181818 30%
        // Cream Colors
        "cream-dark": "#E9E7E3",
        cream: "#EFEDE9",
        "cream-light": "#EFEDE9CC",
        // Red Colors
        red: "#FF2244",
        "light-red": "rgba(255, 34, 68, 0.15)", // FF2244 15%
        // Background
        background: "#FFFFFF", // Default bg color
        "muted-foreground": "#000000CC",
        orange: "#FF8A00"
      },
      fontSize: {
        // H1 Huge
        "h1-huge": ["200px", { lineHeight: "1.2" }],
        "h1-huge-md": ["150px", { lineHeight: "1.2" }],
        "h1-huge-sm": ["120px", { lineHeight: "1.2" }],
        // H1
        h1: ["80px", { lineHeight: "1.2" }],
        "h1-md": ["64px", { lineHeight: "1.2" }],
        "h1-sm": ["44px", { lineHeight: "1.2" }],
        // H2
        h2: ["58px", { lineHeight: "1.2" }],
        "h2-md": ["42px", { lineHeight: "1.2" }],
        "h2-sm": ["36px", { lineHeight: "1.2" }],
        // H3
        h3: ["46px", { lineHeight: "1.2" }],
        "h3-md": ["32px", { lineHeight: "1.2" }],
        "h3-sm": ["28px", { lineHeight: "1.2" }],
        // H4
        h4: ["34px", { lineHeight: "1.2" }],
        "h4-md": ["24px", { lineHeight: "1.2" }],
        "h4-sm": ["24px", { lineHeight: "1.2" }],
        // H5
        h5: ["26px", { lineHeight: "1.2" }],
        "h5-md": ["24px", { lineHeight: "1.2" }],
        "h5-sm": ["20px", { lineHeight: "1.2" }],
        // H6
        h6: ["20px", { lineHeight: "1.2" }],
        "h6-md": ["18px", { lineHeight: "1.2" }],
        // Paragraph Large
        "p-large": ["20px", { lineHeight: "1.5" }],
        "p-large-sm": ["18px", { lineHeight: "1.5" }],
        // Paragraph Medium
        "p-med": ["16px", { lineHeight: "1.5" }],
        "p-med-sm": ["16px", { lineHeight: "1.5" }],
        // Paragraph Regular
        "p-reg": ["16px", { lineHeight: "1.5" }],
        // Tagline
        tagline: ["16px", { lineHeight: "1.5" }],
        "tagline-sm": ["14px", { lineHeight: "1.5" }],
        // Paragraph Small
        "p-small": ["14px", { lineHeight: "1.5" }],
        // Paragraph XTiny
        "p-xtiny": ["12px", { lineHeight: "1.5" }],
        // Paragraph Tiny
        "p-tiny": ["10px", { lineHeight: "1.5" }],
        // Navlink
        navlink: ["16px", { lineHeight: "1.5" }],
        // Button
        button: ["14px", { lineHeight: "1.5" }],
        // Copy Link
        "copy-link": ["16px", { lineHeight: "1.5" }],
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-inter)", "monospace"],
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};

export default config;
