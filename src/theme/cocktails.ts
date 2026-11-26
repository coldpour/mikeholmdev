// Local CSS variable overrides: the portfolio's theme remains unchanged.
// Match the root theme's data color-scheme selector for dark mode.
export const cocktailPageColors = {
  '--mui-palette-background-default': '#f5e3cc',
  '--mui-palette-background-paper': '#fff6e7',
  '--mui-palette-text-primary': '#402719',
  '--mui-palette-text-secondary': '#714b35',
  '--mui-palette-primary-main': '#795119',
  '--mui-palette-secondary-main': '#963e25',
  '--mui-palette-divider': '#d5ae85',
  '--cocktail-gold': '#b77a32',
  '--cocktail-header': '#edcfaa',
  'html[data-dark] &': {
    '--mui-palette-background-default': '#281a16',
    '--mui-palette-background-paper': '#38261e',
    '--mui-palette-text-primary': '#fff0da',
    '--mui-palette-text-secondary': '#e0bda1',
    '--mui-palette-primary-main': '#e9b86a',
    '--mui-palette-secondary-main': '#f0a275',
    '--mui-palette-divider': '#79523b',
    '--cocktail-gold': '#bd884d',
    '--cocktail-header': '#4a2c20'
  },
  '& .MuiCard-root': {
    backgroundImage: 'none'
  },
  '& h2[id]': {
    color: 'secondary.main'
  }
}
