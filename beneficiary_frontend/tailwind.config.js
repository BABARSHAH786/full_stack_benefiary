/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A", // Dark blue
        secondary: "#2563EB", // Light blue
        accent: "#F59E0B", // Orange
        background: "#F3F4F6", // Light gray
      },
    },
  },
  plugins: [],
};
