/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#12241d", // near-black green — hero overlay
          900: "#1c362c", // footer
          800: "#24473b",
          700: "#2d5a4b", // solid dark boxes (strategic objectives, accreditation)
          600: "#3a6f63", // gradient card bottom tone
        },
        sage: {
          50: "#e6f2ee",
          100: "#dcebde",
        },
        lime: {
          500: "#8fbf4f",
          600: "#7aab3e",
        },
      },
      backgroundImage: {
        "card-fade": "linear-gradient(180deg, #b9d48c 0%, #6a9a80 55%, #3a6f63 100%)",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
