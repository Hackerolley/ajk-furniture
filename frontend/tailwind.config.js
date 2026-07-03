export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#7d5535',
        surface: '#f8f6f1',
        card: '#ffffff',
        border: '#ded7ce'
      },
      boxShadow: {
        soft: '0 18px 40px rgba(31, 26, 17, 0.06)'
      }
    }
  },
  plugins: []
};
