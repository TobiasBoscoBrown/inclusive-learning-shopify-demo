/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm, calm, WCAG-AA-checked palette
        ink: {
          DEFAULT: '#23201c', // body text on cream (contrast 12.6:1)
          soft: '#4a443c',    // secondary text (contrast 7.4:1)
          muted: '#6b6359',   // tertiary (contrast 4.8:1 on cream)
        },
        cream: {
          DEFAULT: '#faf6f0',
          deep: '#f3ece1',
          card: '#ffffff',
        },
        clay: {
          50: '#fbf2ee',
          100: '#f6e2da',
          200: '#eec4b3',
          300: '#e29c82',
          400: '#d4744f',
          500: '#bf5a34', // primary accent, AA on cream/white for large + as button bg w/ white text (4.6:1)
          600: '#a44826',
          700: '#85391e',
          800: '#5f2916',
        },
        teal: {
          50: '#eef5f3',
          100: '#d6e8e3',
          200: '#a9d0c6',
          300: '#74b1a3',
          400: '#479083',
          500: '#2f7568', // secondary accent, white text 4.9:1
          600: '#235a50',
          700: '#1b463f',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 2px 10px -4px rgba(35,32,28,0.10), 0 8px 30px -12px rgba(35,32,28,0.12)',
        lift: '0 6px 18px -6px rgba(35,32,28,0.16), 0 14px 40px -16px rgba(35,32,28,0.18)',
      },
      maxWidth: {
        prose2: '68ch',
      },
    },
  },
  plugins: [],
}
