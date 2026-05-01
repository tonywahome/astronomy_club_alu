/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "space-black": "#0B0C10",
        "space-navy": "#1F2833",
        "space-teal": "#60A5FA",
        "space-cyan": "#1D4ED8",
      },
      fontFamily: {
        orbitron: ["Orbitron", "monospace"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        twinkle: "twinkle 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": {
            boxShadow: "0 0 5px #1D4ED8, 0 0 10px #1D4ED8, 0 0 15px #1D4ED8",
          },
          "100%": {
            boxShadow: "0 0 10px #1D4ED8, 0 0 20px #1D4ED8, 0 0 30px #1D4ED8",
          },
        },
        twinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
    },
  },
  plugins: [],
};
