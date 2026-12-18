import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        band: "hsl(var(--band))",
        dot: "hsl(var(--dot))",
        glow: "hsl(var(--glow))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: "hsl(var(--card))",
      },
      borderWidth: {
        DEFAULT: "1px",
        2: "2px",
        3: "3px",
        4: "4px",
        6: "6px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        "brutal-xs": "2px 2px 0 0 hsl(var(--foreground))",
        "brutal-sm": "3px 3px 0 0 hsl(var(--foreground))",
        "brutal-md": "4px 4px 0 0 hsl(var(--foreground))",
        brutal: "6px 6px 0 0 hsl(var(--foreground))",
        "brutal-8": "8px 8px 0 0 hsl(var(--foreground))",
        "brutal-lg": "10px 10px 0 0 hsl(var(--foreground))",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
