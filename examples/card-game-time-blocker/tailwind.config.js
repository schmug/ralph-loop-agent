export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        shimmer: 'shimmer 3s infinite linear',
        rainbow: 'rainbow 6s infinite linear',
        shine: 'shine 2s infinite',
      },
    },
  },
  plugins: [],
};
