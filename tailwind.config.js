/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base:      '#0D1710',
        surface:   '#141F18',
        surface2:  '#1C2B21',
        surface3:  '#243329',
        border:    '#2C3E32',
        'green-primary': '#1B4332',
        'green-mid':     '#2D6A4F',
        'green-light':   '#52B788',
        gold:            '#C9A84C',
        'gold-light':    '#E8C97A',
        'text-primary':  '#EEE9DF',
        'text-secondary':'#7D9484',
        'text-tertiary': '#4A5E52',
        'red-alert':     '#E05252',
        'amber-warn':    '#D4A017',
        'blue-info':     '#4A90A4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      borderRadius: {
        xl:  '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}
