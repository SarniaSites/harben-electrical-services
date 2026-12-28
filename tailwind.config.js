/** Colours sampled from the banner artwork, _fb-pack/images/cover.jpg */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        ink: '#252525',     // banner background: headings, body text, dark bands
        putty: '#c5c6c4',   // the logo lettering: tubes and text on dark
        brand: '#0d9499',   // the bulb in the logo and the web address
        deep: '#07474b',    // the same teal in shade: one full-width band, links on light
        action: '#25b6bb',  // the same teal lit up: Call, Quote and Send buttons only
        mist: '#e6e7e5',    // the lettering grey, paled: second background
        paper: '#ffffff',
      },
      fontFamily: { display: ['"Rethink Sans"', 'system-ui', 'sans-serif'], sans: ['"Rethink Sans"', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '80rem' },
    },
  },
};
