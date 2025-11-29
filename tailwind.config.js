/** @type {import('tailwindcss').Config} */
export default {
  future: {
    tailwindV4: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

// DENTRO DE TAILWIND.CONFIG.JS
module.exports = {
  theme: {
    extend: {
      aspectRatio: {
        'phone': '9 / 19.5', // Puedes darle un nombre más descriptivo
      },
    },
  },
  // ...
};
