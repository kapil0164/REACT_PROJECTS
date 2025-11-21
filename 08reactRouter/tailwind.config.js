/** @type {import('tailwindcss').Config} */
export default {
   content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme:  {
          extend: {
           keyframes: {
  typewriter: {
    '0%': { width: '0ch' },
    '50%': { width: '30ch' },
    '100%': { width: '0ch' },
  },
  blink: {
    '0%, 100%': { borderColor: 'transparent' },
    '50%': { borderColor: 'black' },
  },
},
animation: {
  typewriter: 'typewriter 6s steps(30) infinite, blink 0.75s step-end infinite',
}

          },
        },
  plugins: [],
}

