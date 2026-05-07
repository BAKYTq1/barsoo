/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf9f2",
          100: "#d5f2e0",
          500: "#06A84F",
          700: "#058b42",
          900: "#047238"
        },
        navy: {
          700: "#112554",
          900: "#0b1a3d"
        }
      }
    }
  },
  plugins: []
};
