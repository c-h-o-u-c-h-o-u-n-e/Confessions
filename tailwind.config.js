module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(345, 25%, 90%)",
        input: "hsl(0, 0%, 100%)",
        ring: "hsl(352, 80%, 60%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(345, 50%, 30%)",
        primary: {
          DEFAULT: "hsl(352, 80%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(15, 85%, 68%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        tertiary: {
          DEFAULT: "hsl(340, 60%, 88%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        neutral: {
          DEFAULT: "hsl(10, 20%, 96%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        success: {
          DEFAULT: "hsl(140, 50%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(35, 85%, 50%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 75%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(345, 20%, 94%)",
          foreground: "hsl(345, 30%, 55%)",
        },
        accent: {
          DEFAULT: "hsl(345, 75%, 65%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        surface: {
          DEFAULT: "hsl(345, 25%, 98%)",
          foreground: "hsl(345, 50%, 30%)",
        },
        gray: {
          50: "hsl(345, 20%, 98%)",
          100: "hsl(345, 15%, 95%)",
          200: "hsl(345, 15%, 90%)",
          300: "hsl(345, 10%, 80%)",
          400: "hsl(345, 10%, 70%)",
          500: "hsl(345, 10%, 60%)",
          600: "hsl(345, 15%, 50%)",
          700: "hsl(345, 20%, 40%)",
          800: "hsl(345, 30%, 30%)",
          900: "hsl(345, 40%, 20%)",
        },
      },
      fontFamily: {
        handwriting: ["Amandine", "cursive"],
        script: ["Amandine", "cursive"],
        serif: ["Amandine", "cursive"],
        body: ["Amandine", "cursive"],
        sans: ["Amandine", "cursive"],
        mono: ["Courier New", "monospace"],
      },
      fontSize: {
        h1: ["60px", { lineHeight: "1.3", fontWeight: "700", letterSpacing: "0.06rem" }],
        h2: ["45px", { lineHeight: "1.3", fontWeight: "600", letterSpacing: "0.06rem" }],
        h3: ["35px", { lineHeight: "1.3", fontWeight: "600", letterSpacing: "0.06rem" }],
        body: ["22px", { lineHeight: "1.8", fontWeight: "400" }],
        caption: ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        // Override default Tailwind text sizes
        xs: ["16px", { lineHeight: "1.5" }],
        sm: ["18px", { lineHeight: "1.5" }],
        base: ["20px", { lineHeight: "1.6" }],
        lg: ["22px", { lineHeight: "1.6" }],
        xl: ["24px", { lineHeight: "1.5" }],
        "2xl": ["28px", { lineHeight: "1.4" }],
        "3xl": ["32px", { lineHeight: "1.3" }],
        "4xl": ["40px", { lineHeight: "1.3" }],
        "5xl": ["48px", { lineHeight: "1.2" }],
        "6xl": ["60px", { lineHeight: "1.1" }],
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      borderRadius: {
        lg: "4px",
        md: "3px",
        sm: "2px",
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(350, 85%, 65%) 0%, hsl(350, 90%, 75%) 100%)',
        'gradient-2': 'linear-gradient(180deg, rgba(255, 245, 248, 0.8) 0%, rgba(255, 240, 245, 0.9) 100%)',
        'button-border-gradient': 'linear-gradient(90deg, hsla(350, 85%, 65%, 0.9), hsla(350, 90%, 70%, 0.9))',
        'paper-texture': 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 250, 252, 0.95) 100%)',
      },
      keyframes: {
        "toast-in": {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "toast-out": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
      },
      animation: {
        "toast-in": "toast-in 200ms ease-out",
        "toast-out": "toast-out 200ms ease-in",
      },
    },
  },
  plugins: [],
}
