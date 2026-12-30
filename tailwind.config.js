/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: { wine: '#4b1828', gold: '#c8a66a', cream: '#f7f2e9', ink: '#21191a' },
    fontFamily: { display: ['Georgia', 'serif'] }
  }},
  plugins: []
}