import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Metadata } from 'next'
import { cocktailPageColors } from '@/theme/cocktails'

export const metadata: Metadata = {
  title: 'Thanksgiving Cocktail Menu',
  description: 'Thanksgiving cocktails and recipes for our gathering.',
  robots: { index: false, follow: false }
}

type Drink = {
  name: string
  note?: string
  ingredients: string[]
  method: string
}

const signatures: Drink[] = [
  {
    name: 'Paper Plane',
    note: 'Bright · bittersweet · bourbon',
    ingredients: ['¾ oz bourbon', '¾ oz Aperol', '¾ oz Amaro Nonino', '¾ oz fresh lemon juice'],
    method: 'Shake with ice and strain into a coupe.'
  },
  {
    name: 'Old-Fashioned',
    note: 'Rich · timeless · spirit-forward',
    ingredients: [
      '2 oz bourbon or rye',
      '¼ oz simple syrup or maple syrup',
      '2–3 dashes bitters of your choice: Angostura, Fee Brothers aromatic (cinnamon-forward), orange, Peychaud’s or black walnut'
    ],
    method: 'Stir with ice and serve over a large ice cube. Try maple syrup with black walnut bitters for an autumn twist.'
  },
  {
    name: 'Broken Plane',
    note: 'Floral · citrusy · gin',
    ingredients: ['¾ oz gin', '¾ oz St-Germain', '¾ oz Aperol', '¾ oz fresh lemon juice'],
    method: 'Shake with ice and strain into a coupe.'
  }
]

const classics: Drink[] = [
  {
    name: 'Espresso Martini',
    note: 'Rich · silky · caffeinated',
    ingredients: ['1½ oz Grey Goose vodka', '¾ oz Kahlúa', '1 oz freshly brewed espresso', '¼ oz simple syrup (optional, to taste)'],
    method: 'Brew the espresso and let it cool slightly. Shake all ingredients vigorously with ice for 15–20 seconds, then fine-strain into a chilled coupe for a foamy top.'
  },
  {
    name: 'Rye Sazerac-style',
    ingredients: ['2 oz rye', '¼ oz simple syrup', '3–4 dashes Peychaud’s bitters'],
    method: 'Stir with ice, strain into a chilled glass and finish with a lemon twist. No absinthe rinse.'
  },
  {
    name: 'Lemon Margarita',
    ingredients: ['2 oz tequila', '¾ oz triple sec', '¾ oz lemon juice', '¼ oz simple syrup'],
    method: 'Shake with ice and serve over ice.'
  },
  {
    name: 'Lemon Daiquiri',
    ingredients: ['2 oz white rum', '¾ oz lemon juice', '½ oz simple syrup'],
    method: 'Shake with ice and strain into a chilled glass.'
  },
  {
    name: 'French 75-ish',
    ingredients: ['1 oz gin', '½ oz lemon juice', '¼ oz simple syrup', '2–3 oz sparkling cider'],
    method: 'Shake the first three ingredients with ice, strain and top with cider.'
  },
  {
    name: 'Harvest Rum Fizz',
    ingredients: ['1½ oz gold or Myers’s dark rum', '½ oz lemon juice', '3 oz sparkling cider'],
    method: 'Build over ice. Add club soda if desired.'
  },
  {
    name: 'Elderflower Spritz',
    ingredients: ['1 oz St-Germain', '½ oz lemon juice', '3 oz club soda or Spindrift'],
    method: 'Build over ice and stir gently.'
  },
  {
    name: 'Vodka Lemonade',
    ingredients: ['1½ oz vodka', '4 oz lemonade', 'Splash of club soda'],
    method: 'Build over ice and stir gently.'
  },
  {
    name: 'Aperol Cider Spritz',
    ingredients: ['1½ oz Aperol', '3 oz sparkling cider', '1 oz club soda'],
    method: 'Build over ice and stir gently.'
  }
]

const zeroProof: Drink = {
  name: 'Zero-Proof Harvest Fizz',
  note: 'Alcohol-free',
  ingredients: ['2 oz lemonade', '3 oz nonalcoholic sparkling cider', '1 oz club soda'],
  method: 'Pour over ice, stir gently and adjust to taste.'
}

const sections = [
  { id: 'signature-heading', label: 'Signature', fullLabel: 'Signature cocktails' },
  { id: 'bar-heading', label: 'Cocktails', fullLabel: 'More cocktails' },
  { id: 'zero-heading', label: 'Zero-proof', fullLabel: 'Zero-proof' },
  { id: 'inventory-heading', label: 'Bottles', fullLabel: 'Behind the bar' }
]

const zeroProofDrinks = [
  {
    category: 'Coffee & espresso',
    items: [
      'Espresso — A concentrated shot of coffee brewed under pressure.',
      'Macchiato — Espresso marked with a small spoonful of milk foam.',
      'Cortado — Equal parts espresso and warm steamed milk, with very little foam.',
      'Cappuccino — Espresso, steamed milk and a generous layer of milk foam.',
      'Latte — Espresso with plenty of steamed milk and a thin layer of foam.',
      'Americano — Espresso diluted with hot water.',
      'Filter coffee — Hot water brewed through ground coffee and a filter.'
    ],
    note: 'Freshly made to order.'
  },
  {
    category: 'Mixers & juices',
    items: [
      'Lemonade',
      'Spindrift — Lemon, Lime, Blood Orange Tangerine',
      'Orange juice',
      'Club soda',
      'Oat milk'
    ]
  },
  {
    category: 'Non-alcoholic beer',
    items: [
      'Budweiser Zero',
      'Space Dust NA IPA',
      'Reuben’s Brews Party On NA IPA',
      'Blue Moon Non-Alcoholic',
      'Fremont NA IPA'
    ]
  },
  {
    category: 'Apple cider',
    items: ['Still apple cider', 'Sparkling apple cider']
  },
  {
    category: 'BUBBL’R antioxidant sparkling water',
    items: ['Watermelon Lime Smash’r', 'Tropical Dream’r'],
    note: 'Contains caffeine — 69 mg per can.'
  }
]

const inventory = [
  {
    category: 'Bourbon',
    bottles: [
      'Barrell Bourbon 10-Year Anniversary Blend',
      'Barrell Bourbon Single Barrel Cask Strength',
      'Russell’s Reserve Private Barrel Selection Single Barrel Straight Bourbon',
      'Stagg Jr.'
    ]
  },
  {
    category: 'Rye whiskey',
    bottles: [
      'Rittenhouse Rye (100 proof)',
      'Rare Character Single Barrel Series Straight Rye Whiskey'
    ]
  },
  {
    category: 'Rum',
    bottles: ['Myers’s Dark Rum', 'Bacardi Gold', 'Bacardi White']
  },
  {
    category: 'Gin, vodka & tequila',
    bottles: ['Bombay Sapphire Gin', 'Grey Goose Vodka', 'Calabazos Reposado Tequila']
  },
  {
    category: 'Liqueurs & aperitifs',
    bottles: ['Amaro Nonino', 'J. Brant Triple Sec', 'Kahlúa', 'St-Germain', 'Aperol']
  },
  {
    category: 'Bitters & sweeteners',
    bottles: [
      'Angostura aromatic bitters',
      'Fee Brothers aromatic bitters (cinnamon-forward)',
      'Orange bitters',
      'Peychaud’s bitters',
      'Black walnut bitters',
      'Maple syrup',
      'Simple syrup'
    ]
  }
]

function RecipeCard({ drink, featured = false }: { drink: Drink; featured?: boolean }) {
  return (
    <Card component="article" sx={{ height: '100%', borderTop: featured ? 3 : 1, borderTopColor: featured ? 'secondary.main' : 'divider', breakInside: 'avoid' }}>
      <CardContent sx={{ p: { xs: 2.5, sm: 3 }, '&:last-child': { pb: { xs: 2.5, sm: 3 } } }}>
        <Stack spacing={2}>
          <Box>
            <Typography component="h3" variant="h3">{drink.name}</Typography>
            {drink.note && <Typography variant="overline">{drink.note}</Typography>}
          </Box>
          <Box component="ul" sx={{ m: 0, pl: 2.5, '& li + li': { mt: 0.5 } }}>
            {drink.ingredients.map(ingredient => (
              <Typography key={ingredient} component="li" variant="body2">{ingredient}</Typography>
            ))}
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ borderTop: 1, borderColor: 'divider', pt: 1.5 }}>
            {drink.method}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default function CocktailsPage() {
  return (
    <Box component="main" sx={{ ...cocktailPageColors, minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', py: { xs: 3, sm: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 4, md: 6 }} sx={{ '& h2[id]': { scrollMarginTop: '72px' } }}>
          <Stack component="header" spacing={2} sx={{ alignItems: 'center', textAlign: 'center', borderBlock: 1, borderColor: 'var(--cocktail-gold)', bgcolor: 'var(--cocktail-header)', px: 1, py: { xs: 4, md: 6 } }}>
            <Typography component="h1" variant="h1" sx={{ overflowWrap: 'anywhere', maxWidth: '100%', color: 'secondary.main' }}>Thanksgiving</Typography>
            <Typography component="p" variant="h2" color="text.primary">Cocktail Menu</Typography>
          </Stack>
          <Box
            component="nav"
            aria-label="Cocktail menu sections"
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 1,
              bgcolor: 'background.default',
              borderBottom: 1,
              borderColor: 'divider',
              py: 0.5,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              alignItems: 'center',
              gap: { xs: 0, sm: 1 },
              '@media print': { display: 'none' }
            }}
          >
            {sections.map(section => (
              <Link
                key={section.id}
                href={`#${section.id}`}
                aria-label={section.fullLabel}
                color="secondary.main"
                variant="body2"
                underline="none"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '44px',
                  minWidth: 0,
                  px: { xs: 0, sm: 1 },
                  fontWeight: 700,
                  typography: { xs: 'caption', sm: 'body2' },
                  whiteSpace: 'nowrap',
                  borderRadius: 1,
                  '&:hover': { bgcolor: 'var(--cocktail-header)' },
                  '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 }
                }}
              >
                <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>{section.label}</Box>
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{section.fullLabel}</Box>
              </Link>
            ))}
          </Box>
          <Stack component="section" aria-labelledby="signature-heading" spacing={2.5}>
            <Typography id="signature-heading" component="h2" variant="h2">The signature three</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
              {signatures.map(drink => <RecipeCard key={drink.name} drink={drink} featured />)}
            </Box>
          </Stack>
          <Stack component="section" aria-labelledby="bar-heading" spacing={2.5}>
            <Typography id="bar-heading" component="h2" variant="h2">More from the bar</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
              {classics.map(drink => <RecipeCard key={drink.name} drink={drink} />)}
            </Box>
          </Stack>
          <Stack component="section" aria-labelledby="zero-heading" spacing={2.5}>
            <Typography id="zero-heading" component="h2" variant="h2">Zero-proof</Typography>
            <RecipeCard drink={zeroProof} />
            <Typography component="h3" variant="h3">Available mixers &amp; non-alcoholic drinks</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
              {zeroProofDrinks.map(group => (
                <Card component="section" key={group.category} sx={{ breakInside: 'avoid' }}>
                  <CardContent>
                    <Stack spacing={1.5}>
                      <Typography component="h4" variant="h3" color="secondary.main">{group.category}</Typography>
                      <Box component="ul" sx={{ m: 0, pl: 2.5, '& li + li': { mt: 1 } }}>
                        {group.items.map(item => (
                          <Typography component="li" variant="body2" key={item}>{item}</Typography>
                        ))}
                      </Box>
                      {group.note && <Typography variant="body2" color="text.secondary">{group.note}</Typography>}
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Stack>
          <Stack component="section" aria-labelledby="inventory-heading" spacing={2.5}>
            <Box>
              <Typography id="inventory-heading" component="h2" variant="h2">Behind the bar</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                Our bottle selection, organized by spirit.
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
              {inventory.map(group => (
                <Card component="section" key={group.category} sx={{ breakInside: 'avoid' }}>
                  <CardContent>
                    <Stack spacing={1.5}>
                      <Typography component="h3" variant="h3" color="secondary.main">{group.category}</Typography>
                      <Box component="ul" sx={{ m: 0, pl: 2.5, '& li + li': { mt: 1 } }}>
                        {group.bottles.map(bottle => (
                          <Typography component="li" variant="body2" key={bottle}>{bottle}</Typography>
                        ))}
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Stack>
          <Stack component="footer" spacing={1} sx={{ textAlign: 'center', borderTop: 1, borderColor: 'divider', pt: 3 }}>
            <Typography variant="body1">We’re grateful for your company! Thanks for celebrating with us</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
