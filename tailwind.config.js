/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08111f',
          900: '#0f1b30',
          800: '#162743',
        },
        cream: '#f7f3ea',
        coral: '#ff7a59',
        mint: '#7ce3bf',
        gold: '#f1c75b',
        sky: '#7ac6ff',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(8, 17, 31, 0.35)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at top left, rgba(122, 198, 255, 0.18), transparent 30%), radial-gradient(circle at top right, rgba(255, 122, 89, 0.18), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0))',
      },
    },
  },
  plugins: [],
}
