/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        heritage: {
          cream: '#F7F4EB',      // الخلفية الأساسية
          beige: '#EBE3D5',      // خلفية الكروت
          navy: '#112233',       // الأزرق الكحلي الداكن (الأزرار والفوتر)
          navyLight: '#1E3A5F',
          gold: '#B68F40',       // الذهبي (الأزرار الثانوية والحدود)
          goldLight: '#D4AF37',
          textDark: '#1A1A1A',
          textMuted: '#5A5A5A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'islamic-pattern': "url('/patterns/corner-ornament.svg')", // يمكنك إضافة زخارف SVG لاحقاً
      }
    },
  },
  plugins: [],
}