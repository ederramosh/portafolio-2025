/* tailwind.config.js */
module.exports = {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
    theme: {
      extend: {
        colors: {
          bg: '#0f1720',
          panel: '#0b1220',
          accent: '#2ecc71'
        }
      }
    },
    plugins: []
  }