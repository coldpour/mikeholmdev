// A light, autumn-inspired menu, independent of the portfolio's color scheme.
export const cocktailPageColors = {
  colorScheme: 'light',
  '--mui-palette-background-default': '#fbf6ed',
  '--mui-palette-background-paper': '#fffdf8',
  '--mui-palette-text-primary': '#302923',
  '--mui-palette-text-secondary': '#62584e',
  '--mui-palette-primary-main': '#58613e',
  '--mui-palette-secondary-main': '#9b3e25',
  '--mui-palette-divider': '#e0d2be',
  '--cocktail-gold': '#bc843c',
  '--cocktail-header': '#f5e8d5',
  '& .MuiCard-root': {
    backgroundImage: 'none'
  },
  '& h2[id]': {
    color: 'secondary.main'
  }
}
