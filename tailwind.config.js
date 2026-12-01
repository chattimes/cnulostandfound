/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cnu: {
          DEFAULT: '#006838',
          dark: '#004d2a',
          light: '#00874a',
          tint: '#e8f5ee',
          subtle: '#f0fdf4'
        }
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          '"Malgun Gothic"',
          'sans-serif'
        ]
      },
      fontSize: {
        'nav-label': ['0.8125rem', { lineHeight: '1.35', fontWeight: '600' }],
        'caption': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.6', fontWeight: '400' }],
        'card-title': ['1.25rem', { lineHeight: '1.3', fontWeight: '700' }],
        'section-title': ['1.75rem', { lineHeight: '1.3', fontWeight: '700' }],
        'hero-title': ['2.5rem', { lineHeight: '1.3', fontWeight: '700' }]
      }
    },
  },
  plugins: [],
}
