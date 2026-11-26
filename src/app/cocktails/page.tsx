import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Metadata } from 'next'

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
    ingredients: ['2 oz bourbon or rye', '¼ oz simple syrup', '2–3 dashes Peychaud’s or Angostura bitters'],
    method: 'Stir with ice and serve over a large ice cube.'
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
    <Box component="main" sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', py: { xs: 3, sm: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 4, md: 6 }}>
          <Stack component="header" spacing={2} sx={{ alignItems: 'center', textAlign: 'center', borderBlock: 1, borderColor: 'divider', py: { xs: 4, md: 6 } }}>
            <Typography variant="overline">Gather &amp; give thanks</Typography>
            <Typography component="h1" variant="h1" sx={{ overflowWrap: 'anywhere', maxWidth: '100%' }}>Thanksgiving</Typography>
            <Typography component="p" variant="h2" color="secondary.main">Cocktail Menu</Typography>
            <Typography color="text.secondary" variant="body1">Good food. Good company. Something delicious to sip.</Typography>
          </Stack>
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
          </Stack>
          <Stack component="footer" spacing={1} sx={{ textAlign: 'center', borderTop: 1, borderColor: 'divider', pt: 3 }}>
            <Typography variant="body1">Cheers to good food &amp; good company.</Typography>
            <Typography variant="body2" color="text.secondary">All recipes are for one drink. Simple syrup: equal parts sugar and water.</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
