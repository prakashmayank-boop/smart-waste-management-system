/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1220",
        card: "#111827",
        primary: "#22C55E",
        secondary: "#3B82F6",
        alert: "#EF4444",
      },
    },
  },
  plugins: [],
}
