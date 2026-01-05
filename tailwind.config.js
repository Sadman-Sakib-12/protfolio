/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#A855F7", // Purple-500 equivalent
        secondary: "#EC4899", // Pink-500 equivalent
        "background-light": "#F3F4F6",
        "background-dark": "#0B0216", // Very dark purple/black
        "card-dark": "#1A1025",
      },
      fontFamily: {
        // Primary font for body text
        'primary': ['Inter', 'sans-serif'],
        // Secondary font for headings
        'secondary': ['Poppins', 'sans-serif'],
        // Monospace font for code
        'mono': ['JetBrains Mono', 'monospace'],
        // Display font for special headings
        'display': ['Playfair Display', 'serif'],
        // Default overrides
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      fontSize: {
        // Custom font sizes with line heights
        'xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.025em' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.01em' }],
        'base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '-0.01em' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.02em' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.03em' }],
        '5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        '7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
        '9xl': ['8rem', { lineHeight: '1', letterSpacing: '-0.05em' }],
      },
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'normal': '0em',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'text-gradient': 'linear-gradient(135deg, #A855F7, #EC4899, #06B6D4)',
      },
      animation: {
        'gradient-shift': 'gradient-shift 3s ease-in-out infinite',
        'text-glow': 'text-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'text-glow': {
          '0%': { 'text-shadow': '0 0 20px rgba(168, 85, 247, 0.5)' },
          '100%': { 'text-shadow': '0 0 30px rgba(168, 85, 247, 0.8), 0 0 40px rgba(236, 72, 153, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}