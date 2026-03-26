import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Inter", "serif"], // Editorial feel with Inter
      },
      colors: {
        primary: {
          DEFAULT: "#00050d",
          container: "#0a0f1a",
        },
        secondary: {
          DEFAULT: "#00a36c",
          container: "#004d33",
        },
        tertiary: {
          DEFAULT: "#00071b",
        },
        surface: {
          DEFAULT: "#00050d",
          container: {
            low: "#050a14",
            DEFAULT: "#0a0f1a",
            high: "#121826",
            highest: "#1a2130",
            lowest: "#00050d",
          },
        },
        outline: {
          DEFAULT: "#1e293b",
          variant: "rgba(148, 163, 184, 0.1)",
        },
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        md: "0px",
        sm: "0px",
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["2.75rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        headline: ["1.5rem", { lineHeight: "1.4", fontWeight: "600" }],
        title: ["1.125rem", { lineHeight: "1.5", fontWeight: "500" }],
        body: ["0.875rem", { lineHeight: "1.6" }],
        label: ["0.6875rem", { lineHeight: "1.5", letterSpacing: "0.05em", fontWeight: "700" }],
      },
    }
  },
  plugins: []
};

export default config;
