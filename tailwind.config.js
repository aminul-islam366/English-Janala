/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        bangla: ["Hind Siliguri", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
      },
      backgroundImage: {
        "gradient-light": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "gradient-light-soft":
          "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "gradient-light-blue":
          "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "gradient-light-purple":
          "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        "gradient-light-orange":
          "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        "gradient-dark": "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
        "gradient-dark-soft":
          "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        "gradient-dark-blue":
          "linear-gradient(135deg, #0f3460 0%, #0e4b99 100%)",
        "gradient-dark-purple":
          "linear-gradient(135deg, #2d1b69 0%, #0f0c29 100%)",
        "gradient-dark-orange":
          "linear-gradient(135deg, #434343 0%, #000000 100%)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 3s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)",
        "soft-lg":
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
