/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NetRunnersカラーパレット
        'neon-green': '#a0c800',
        'neon-green-dark': '#7a9900',
        'bg-dark': '#0a0a0a',
        'bg-dark-secondary': '#1a1a1a',
        'bg-dark-tertiary': '#2a2a2a',
        'accent-blue': '#00d4ff',
        'accent-purple': '#b030ff',
        // ライトモード用のGitHub風配色（暗め）
        'bg-light': '#e8ecef',
        'bg-light-secondary': '#f0f3f5',
        'bg-light-tertiary': '#f0f3f5',
        'border-light': '#c5cbd1',
        'text-light': '#24292f',
        'text-light-secondary': '#57606a',
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Inter',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(160, 200, 0, 0.5)',
        'glow-strong': '0 0 30px rgba(160, 200, 0, 0.8)',
        'glow-blue': '0 0 20px rgba(0, 212, 255, 0.5)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(160, 200, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(160, 200, 0, 0.8)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

