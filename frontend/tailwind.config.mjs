/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue,svelte}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8f6',
          100: '#d7eeea',
          200: '#addbd3',
          300: '#7cc4b7',
          400: '#4aa897',
          500: '#277f73',
          600: '#1f665d',
          700: '#1d524c',
          800: '#1c413d',
          900: '#183734',
        },
        sand: {
          50: '#fbf8f2',
          100: '#f5eedf',
          200: '#ebdcc0',
          300: '#dbc195',
          400: '#caa36d',
          500: '#ba8851',
          600: '#a26d42',
          700: '#845338',
          800: '#6d4431',
          900: '#5b392b',
        },
        pine: '#16312f',
        ink: '#142425',
        mist: '#f4f7f6',
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'ui-serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 22px 60px rgba(20, 36, 37, 0.08)',
        card: '0 18px 40px rgba(20, 36, 37, 0.08)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        topo: 'url("/patterns/topography.svg")',
      },
    },
  },
  plugins: [],
};
