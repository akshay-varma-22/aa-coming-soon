/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'kugile': ['kugile', 'sans-serif'],
        'courier-italic': ['courier-italic', 'sans-serif'],
        'courier-regular': ['courier-regular', 'sans-serif'],
        'wasted-vindey': ['wasted-vindey', 'sans-serif']
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "float-reverse": "float 8s ease-in-out infinite reverse",
      },
    },
  },
  plugins: [],
}
