/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Elegant, easy to re-theme later (one place to change brand color)
        ink: "#1f1d1a",
        charcoal: "#2b2926",
        sand: "#f4ede3",
        cream: "#fbf8f3",
        gold: {
          50: "#faf6ef",
          100: "#f0e6d4",
          200: "#e2cda9",
          300: "#d2b07d",
          400: "#c49a5e",
          500: "#b5854a",
          600: "#9c6e3c",
          700: "#7d5530",
          800: "#67462b",
          900: "#573c27",
        },
        // Messenger brand colors as tokens (no raw hex scattered in JSX).
        viber: "#7360f2",
        telegram: "#2aabee",
        whatsapp: "#25d366",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      container: {
        center: true,
        padding: "1.25rem",
        screens: {
          "2xl": "1200px",
        },
      },
    },
  },
  plugins: [],
};
