/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: '#681D38', deep: '#350D20', 900: '#24091A', 700: '#4E1529', 500: '#8A2F50' },
        night: '#11090E',
        rose: { DEFAULT: '#C47B94', soft: '#E3B8C7' },
        ivory: '#F8F4F0',
        platinum: '#D8D3D5',
        ink: '#2A1820',
        mute: '#6E5A63',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '84rem' },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
