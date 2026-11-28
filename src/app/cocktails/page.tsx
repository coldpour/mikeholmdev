import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Metadata } from 'next'
import { cocktailPageColors } from '@/theme/cocktails'
import { CocktailFinder } from './CocktailFinder'
import { recipeId, RecipeCard, type Drink } from './RecipeCard'

export const metadata: Metadata = {
  title: 'Cocktail Menu',
  description: 'House cocktails, coffee, tea and bar inventory.',
  robots: { index: false, follow: false }
}

const signatures: Drink[] = [
  {
    name: 'Old-Fashioned',
    note: 'Rich · timeless · spirit-forward',
    ingredients: [
      '2 oz bourbon or rye',
      '¼ oz simple syrup or maple syrup',
      '2–3 dashes bitters of your choice (see the bitters guide behind the bar)',
      'Luxardo maraschino cherry, for garnish'
    ],
    method: 'Stir with ice and serve over a large ice cube. Try maple syrup with black walnut bitters for an autumn twist.'
  },
{
  "name": "Crimson Hour",
  "note": "House signature · bittersweet · bright citrus",
  "ingredients": [
    "1½ oz gin",
    "½ oz Aperol",
    "¼ oz St-Germain",
    "1 oz fresh blood orange juice",
    "½ oz fresh lemon juice",
    "Blood orange wedge (optional)"
  ],
  "method": "Shake with ice and fine-strain into a coupe. Taste before adding any syrup."
}
]

const classics: Drink[] = [
  {
    name: 'Green Garden Gimlet',
    note: 'Herbal · tart · green juice',
    ingredients: ['1½ oz gin', '1½ oz Suja Mighty Dozen Green Juice', '½ oz fresh lime juice', '¼ oz simple syrup (optional)', '1 dash Scrappy’s celery bitters (optional)'],
    method: 'Shake with ice and strain into a chilled glass.'
  },
{
  "name": "Blood Orange Margarita",
  "note": "Tart · juicy · agave",
  "ingredients": [
    "2 oz reposado tequila",
    "½ oz triple sec",
    "1 oz blood orange juice",
    "¾ oz lime juice",
    "¼ oz simple syrup (optional)"
  ],
  "method": "Shake with ice and strain over fresh ice. Garnish with a blood orange wedge if desired."
},
{
  "name": "Blood Orange Whiskey Sour",
  "note": "Rich · tart · berry-like citrus",
  "ingredients": [
    "2 oz bourbon or rye",
    "1 oz blood orange juice",
    "½ oz lemon juice",
    "½ oz simple syrup",
    "1 dash aromatic bitters"
  ],
  "method": "Shake with ice and strain over a large cube."
},
{
  "name": "Bebbo",
  "note": "Botanical · honey · citrus",
  "ingredients": [
    "1½ oz gin",
    "½ oz blood orange juice",
    "½ oz lemon juice",
    "½ oz honey syrup"
  ],
  "method": "Shake with ice and strain into a coupe."
},
{
  "name": "Blood Orange Aperol Fizz",
  "note": "Light · bittersweet · sparkling",
  "ingredients": [
    "1½ oz Aperol",
    "1 oz blood orange juice",
    "¼ oz lemon juice",
    "3 oz club soda"
  ],
  "method": "Build over ice and stir gently."
},
  {
    name: 'Paper Plane',
    note: 'Bright · bittersweet · bourbon',
    ingredients: ['¾ oz bourbon', '¾ oz Aperol', '¾ oz Amaro Nonino', '¾ oz fresh lemon juice'],
    method: 'Shake with ice and strain into a coupe.'
  },
  {
    name: 'Broken Plane',
    note: 'Floral · citrusy · gin',
    ingredients: ['¾ oz gin', '¾ oz St-Germain', '¾ oz Aperol', '¾ oz fresh lemon juice'],
    method: 'Shake with ice and strain into a coupe.'
  },
  {
    name: 'Hot Toddy',
    note: 'Warm · comforting · honey & lemon',
    ingredients: ['1½ oz bourbon', '½ oz fresh lemon juice', '2 tsp honey', '4 oz hot English Breakfast tea'],
    method: 'Stir together in a warm mug.'
  },
  {
    name: 'Bee’s Knees',
    note: 'Botanical · citrusy · floral',
    ingredients: ['2 oz Bombay Sapphire gin', '¾ oz lemon juice', '¾ oz honey syrup'],
    method: 'Shake with ice and strain into a coupe.'
  },
  {
    name: 'Sweet & Spicy Rum Toddy',
    note: 'Warm · autumn spice',
    ingredients: ['1½ oz Myers’s dark rum', '4 oz hot Good Earth Sweet & Spicy caffeine-free tea', '½ oz lemon juice', '1–2 tsp honey, to taste'],
    method: 'Stir together in a warm mug.'
  },
  {
    name: 'Green Tea Elderflower Collins',
    note: 'Light · floral · refreshing',
    ingredients: ['1½ oz gin', '½ oz St-Germain', '2 oz chilled green tea', '½ oz lemon juice', '1 oz club soda'],
    method: 'Shake everything except the soda with ice. Pour over fresh ice and top with soda.'
  },
  {
    name: 'Espresso Martini',
    note: 'Rich · silky · caffeinated',
    ingredients: ['1½ oz Grey Goose vodka', '¾ oz Kahlúa', '1 oz freshly brewed espresso', '¼ oz simple syrup (optional, to taste)'],
    method: 'Brew the espresso and let it cool slightly. Shake all ingredients vigorously with ice for 15–20 seconds, then fine-strain into a chilled coupe for a foamy top.'
  },
  {
    name: 'Rye Sazerac-style',
    ingredients: ['2 oz rye', '¼ oz simple syrup', '3–4 dashes Peychaud’s or Scrappy’s Orleans bitters'],
    method: 'Stir with ice, strain into a chilled glass and finish with a lemon twist. No absinthe rinse.'
  },
  {
    name: 'Margarita',
    ingredients: ['2 oz reposado tequila', '¾ oz triple sec', '¾ oz fresh lime juice', '¼ oz simple syrup (optional)'],
    method: 'Shake with ice and serve over fresh ice. Lemon juice also works if limes run out.'
  },
  {
    name: 'Classic Daiquiri',
    ingredients: ['2 oz white rum', '¾ oz fresh lime juice', '½ oz simple syrup'],
    method: 'Shake with ice and strain into a chilled glass. Lemon juice also works if limes run out.'
  },
  {
    name: 'Gimlet',
    note: 'Crisp · botanical · lime',
    ingredients: ['2 oz Bombay Sapphire gin', '¾ oz fresh lime juice', '½ oz simple syrup'],
    method: 'Shake with ice and strain into a chilled coupe.'
  },
  {
    name: 'Canchánchara',
    note: 'Cuban-inspired · honey · lime',
    ingredients: ['2 oz Bacardi Gold', '¾ oz fresh lime juice', '¾ oz honey syrup'],
    method: 'Shake with ice and strain over fresh ice.'
  },
  {
    name: 'Tequila Ranch Water',
    note: 'Light · sparkling · citrus',
    ingredients: ['1½ oz reposado tequila', '½ oz fresh lime juice', '3–4 oz club soda or lime Spindrift'],
    method: 'Build over ice and stir gently.'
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
    name: 'Gold Rush',
    note: 'Rich · bright · honeyed',
    ingredients: ['2 oz bourbon', '¾ oz lemon juice', '¾ oz honey syrup'],
    method: 'Shake with ice and strain over a large ice cube.'
  },
  {
    name: 'Aperol Cider Spritz',
    ingredients: ['1½ oz Aperol', '3 oz sparkling cider', '1 oz club soda'],
    method: 'Build over ice and stir gently.'
  },
  {
    name: 'Bitters & Soda',
    note: 'Very low alcohol · dry · sparkling',
    ingredients: ['6 oz club soda', '2 dashes bitters of your choice', 'Lemon or lime wedge', '¼ oz simple syrup (optional)'],
    method: 'Build over ice and stir gently. Contains alcohol from cocktail bitters; not zero-proof.'
  }
]

const bloodOrangeSoda: Drink = { name: 'Blood Orange Soda', note: 'Alcohol-free · citrus · sparkling', ingredients: ['2 oz blood orange juice', '½ oz lime juice', '3 oz club soda', '¼ oz simple syrup (optional)'], method: 'Build over ice and stir gently.' }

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

type CoffeeLayer = 'coffee' | 'milk' | 'foam' | 'water'

type CoffeeDrink = {
  name: string
  description: string
  parts: Partial<Record<CoffeeLayer, number>>
}

const coffeeLayers: { key: CoffeeLayer; label: string }[] = [
  { key: 'coffee', label: 'Coffee' },
  { key: 'milk', label: 'Steamed milk' },
  { key: 'foam', label: 'Milk foam' },
  { key: 'water', label: 'Hot water' }
]

const coffeeMenu: CoffeeDrink[] = [
  { name: 'Espresso', description: 'A concentrated shot of coffee brewed under pressure.', parts: { coffee: 1 } },
  { name: 'Macchiato', description: 'Espresso marked with a small spoonful of milk foam.', parts: { coffee: 4, foam: 1 } },
  { name: 'Cortado', description: 'Equal parts espresso and warm steamed milk, with very little foam.', parts: { coffee: 1, milk: 1 } },
  { name: 'Cappuccino', description: 'Espresso, steamed milk and a generous layer of milk foam.', parts: { coffee: 1, milk: 1, foam: 1 } },
  { name: 'Latte', description: 'Espresso with plenty of steamed milk and a thin layer of foam.', parts: { coffee: 1, milk: 3, foam: 0.5 } },
  { name: 'Americano', description: 'Espresso diluted with hot water.', parts: { coffee: 1, water: 3 } },
  { name: 'Filter coffee', description: 'Hot water brewed through ground coffee and a filter.', parts: { coffee: 1 } }
]

const teaMenu = [
  {
    category: 'Green, black & pu-erh tea',
    items: [
      'Green tea',
      'Stash English Breakfast',
      'Smith Changwon 7801 Shu (ripe) Pu-erh',
      'Smith Mengsong Zheng (raw) Pu-erh'
    ],
    note: 'Contains caffeine.'
  },
  {
    category: 'Herbal tea & coffee alternatives',
    items: [
      'Celestial Seasonings Sleepytime (without valerian)',
      'Celestial Seasonings Sleepytime with valerian',
      'Good Earth Sweet & Spicy (caffeine-free)',
      'Smith No. 45 Peppermint',
      'Smith No. 54 Golden Light',
      'Dandy Blend'
    ],
    note: 'Honey available. Avoid combining valerian with alcohol.'
  }
]

const zeroProofDrinks = [
  {
    category: 'Mixers & juices',
    items: [
      'Lemonade',
      'Spindrift — Lemon, Lime, Blood Orange Tangerine',
      'Orange juice',
      'Fresh lemons, limes and blood oranges',
      'Suja Mighty Dozen Green Juice',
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
    category: 'Sweeteners & garnishes',
    bottles: [
      'Maple syrup',
      'Honey',
      'Honey syrup',
      'Simple syrup',
      'Luxardo maraschino cherries'
    ]
  }
]

const bittersGuide = [
  { name: 'Angostura aromatic', profile: 'Classic warm spice and herbal bitterness', pairings: ["Old-Fashioned","Harvest Rum Fizz","Hot Toddy"] },
  { name: 'Fee Brothers aromatic', profile: 'Cinnamon-forward baking spice', pairings: ["Old-Fashioned","Sweet & Spicy Rum Toddy"] },
  { name: 'Scrappy’s Aromatic', profile: 'Balanced spice and dry bitterness', pairings: ["Old-Fashioned","Harvest Rum Fizz","Bitters & Soda"] },
  { name: 'The Bitter Housewife Aromatic', profile: 'Dried cherry, ginger, walnut and warm baking spice', pairings: ["Old-Fashioned","Harvest Rum Fizz"] },
  { name: 'Angostura orange', profile: 'Spiced orange and citrus peel', pairings: ["Old-Fashioned","Margarita","Gimlet"] },
  { name: 'Scrappy’s Orange', profile: 'Fragrant fresh orange peel and gentian bitterness', pairings: ["Margarita","Gimlet","Broken Plane","Old-Fashioned"] },
  { name: 'Peychaud’s', profile: 'Floral, lightly sweet anise', pairings: ["Rye Sazerac-style","Bitters & Soda"] },
  { name: 'Scrappy’s Orleans', profile: 'Anise, citrus, cinnamon and floral finish', pairings: ["Rye Sazerac-style","Old-Fashioned","Harvest Rum Fizz"] },
  { name: 'Black walnut', profile: 'Earthy, toasted nuts', pairings: ["Old-Fashioned","Harvest Rum Fizz"] },
  { name: 'Scrappy’s Celery', profile: 'Dry, savory, green and vegetal', pairings: ["Green Garden Gimlet","Margarita","Tequila Ranch Water"] }
]

function CoffeeCard({ drink }: { drink: CoffeeDrink }) {
  const layers = coffeeLayers.filter(layer => (drink.parts[layer.key] ?? 0) > 0)
  const total = layers.reduce((sum, layer) => sum + (drink.parts[layer.key] ?? 0), 0)
  // The illustration normalizes the fill height to show ratios, not serving sizes.
  let bottom = 84
  const segments = layers.map(layer => {
    const height = 64 * (drink.parts[layer.key] ?? 0) / total
    bottom -= height
    return { ...layer, y: bottom, height }
  })
  const ratio = layers.map(layer => {
    const parts = drink.parts[layer.key] ?? 0
    return `${parts === 0.5 ? '½' : parts} ${layer.label.toLowerCase()}`
  }).join(' : ')

  return (
    <Card component="article" sx={{ height: '100%', breakInside: 'avoid' }}>
      <CardContent>
        <Stack spacing={1.5}>
          <Typography component="h4" variant="h3" color="secondary.main">{drink.name}</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', alignItems: 'center', gap: 2 }}>
            <Box component="svg" viewBox="0 0 110 104" aria-hidden="true" sx={{ width: '100%', height: 'auto', display: 'block' }}>
              <path d="M82 30 H92 A13 13 0 0 1 92 56 H82" fill="none" stroke="var(--coffee-outline)" strokeWidth="3" />
              {segments.map(segment => (
                <rect key={segment.key} x="14" y={segment.y} width="68" height={segment.height} fill={`var(--coffee-${segment.key})`} />
              ))}
              <path d="M14 12 V74 Q14 88 28 88 H68 Q82 88 82 74 V12" fill="none" stroke="var(--coffee-outline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 94 H89" stroke="var(--coffee-outline)" strokeWidth="2" strokeLinecap="round" />
            </Box>
            <Stack spacing={0.5}>
              <Typography variant="body2">{drink.description}</Typography>
              <Typography variant="caption" color="text.secondary">{ratio}</Typography>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default function CocktailsPage() {
  return (
    <Box component="main" sx={{ ...cocktailPageColors, minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', py: { xs: 3, sm: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 4, md: 6 }} sx={{ '& [id]': { scrollMarginTop: '72px' } }}>
          <Stack component="header" spacing={2} sx={{ alignItems: 'center', textAlign: 'center', borderBlock: 1, borderColor: 'divider', bgcolor: 'action.hover', px: 1, py: { xs: 4, md: 6 } }}>
            <Typography component="h1" variant="h1" sx={{ overflowWrap: 'anywhere', maxWidth: '100%', color: 'secondary.main' }}>Cocktail Menu</Typography>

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
                  '&:hover': { bgcolor: 'action.hover' },
                  '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 }
                }}
              >
                <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>{section.label}</Box>
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{section.fullLabel}</Box>
              </Link>
            ))}
          </Box>
          <CocktailFinder signatures={signatures} classics={classics} />
          <Stack component="section" aria-labelledby="zero-heading" spacing={2.5}>
            <Typography id="zero-heading" component="h2" variant="h2">Zero-proof</Typography>
            <RecipeCard drink={zeroProof} />
            <RecipeCard drink={bloodOrangeSoda} />
            <Stack component="section" aria-labelledby="coffee-heading" spacing={2}>
              <Box>
                <Typography id="coffee-heading" component="h3" variant="h3">Coffee &amp; espresso</Typography>
                <Typography variant="body2" color="text.secondary">Freshly made to order. Illustrations show approximate proportions, not cup sizes.</Typography>
                <Typography variant="body2"><Link color="secondary.main" href="#sweeteners-heading">Available syrups &amp; sweeteners</Link> · <Link color="secondary.main" href="#drink-espresso-martini">Espresso Martini</Link></Typography>
              </Box>
              <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
                {coffeeLayers.map(layer => (
                  <Stack key={layer.key} direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                    <Box aria-hidden="true" sx={{ width: 14, height: 14, border: 1, borderColor: 'var(--coffee-outline)', borderRadius: 0.5, bgcolor: `var(--coffee-${layer.key})` }} />
                    <Typography variant="caption">{layer.label}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
                {coffeeMenu.map(drink => <CoffeeCard key={drink.name} drink={drink} />)}
              </Box>
            </Stack>
            <Stack component="section" aria-labelledby="tea-heading" spacing={2}>
              <Typography id="tea-heading" component="h3" variant="h3">Tea &amp; herbal drinks</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
                {teaMenu.map(group => (
                  <Card component="section" key={group.category} sx={{ breakInside: 'avoid' }}>
                    <CardContent>
                      <Stack spacing={1.5}>
                        <Typography component="h4" variant="h3" color="secondary.main">{group.category}</Typography>
                        <Box component="ul" sx={{ m: 0, pl: 2.5, '& li + li': { mt: 1 } }}>
                          {group.items.map(item => (
                            <Typography component="li" variant="body2" key={item}>{item}</Typography>
                          ))}
                        </Box>
                        <Typography variant="body2" color="text.secondary">{group.note}</Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Stack>
            <Typography id="mixers-heading" component="h3" variant="h3">Available mixers &amp; non-alcoholic drinks</Typography>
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
                Our bottle selection, organized by spirit. <Link color="secondary.main" href="#bitters-heading">Bitters guide</Link> · <Link color="secondary.main" href="#sweeteners-heading">Sweeteners &amp; garnishes</Link>
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
              {inventory.map(group => (
                <Card component="section" key={group.category} sx={{ breakInside: 'avoid' }}>
                  <CardContent>
                    <Stack spacing={1.5}>
                      <Typography id={group.category === 'Sweeteners & garnishes' ? 'sweeteners-heading' : undefined} component="h3" variant="h3" color="secondary.main">{group.category}</Typography>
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
            <Stack component="section" aria-labelledby="bitters-heading" spacing={2}>
              <Box>
                <Typography id="bitters-heading" component="h3" variant="h3">Bitters guide</Typography>
                <Typography variant="body2" color="text.secondary">Start with 1–2 dashes. Try a few drops in plain soda to compare flavors.</Typography>
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
                {bittersGuide.map(bitter => (
                  <Card component="article" key={bitter.name} sx={{ breakInside: 'avoid' }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography component="h4" variant="h3" color="secondary.main">{bitter.name}</Typography>
                        <Typography variant="body2">{bitter.profile}</Typography>
                        <Typography variant="body2" color="text.secondary">Try in: {bitter.pairings.map((name, index) => (<Box component="span" key={name}>{index > 0 ? ', ' : ''}<Link color="secondary.main" href={`#${recipeId(name)}`}>{name}</Link></Box>))}</Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Stack>
          </Stack>
          <Stack component="footer" spacing={1} sx={{ textAlign: 'center', borderTop: 1, borderColor: 'divider', pt: 3 }}>
            <Typography variant="body1">Cheers!</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
