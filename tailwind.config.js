/** Preflight is off so Tailwind utilities don't fight MUI's CssBaseline. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { ink: '#1E2F57', amber: '#E09F3E', mist: '#F3F5F7' } } },
  plugins: [],
};
