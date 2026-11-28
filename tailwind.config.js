/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8fd",
          100: "#d8eefb",
          200: "#b3ddf6",
          300: "#7cc5ee",
          400: "#3ba7e2",
          500: "#2487ce",
          600: "#1a6daa",
          700: "#16568a",
          800: "#124265",
          900: "#0e3550",
        },
        ink: {
          800: "#124265",
          900: "#0e3550",
        },
        mist: "#f6fafd",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(18, 66, 101, 0.06), 0 8px 24px -12px rgba(18, 66, 101, 0.18)",
        lift: "0 2px 4px rgba(18, 66, 101, 0.06), 0 18px 40px -16px rgba(18, 66, 101, 0.28)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
