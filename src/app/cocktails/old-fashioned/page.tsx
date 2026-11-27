import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Metadata } from 'next'
import { withBasePath } from '@/app/paths'
import { cocktailPageColors } from '@/theme/cocktails'
import { RecipeCard, type Drink } from '../RecipeCard'

export const metadata: Metadata = {
  title: 'Old-Fashioned | Thanksgiving Cocktail Menu',
  description: 'Classic Old-Fashioned and autumn bitters combinations.',
  robots: { index: false, follow: false }
}

const method = 'Stir with ice for 20–30 seconds and strain over a large ice cube.'

const holm: Drink = {
  name: 'The Holm Old-Fashioned',
  note: 'Bold · rye spice · aromatic · orange',
  ingredients: ['2 oz rye whiskey', '¼ oz maple syrup', '5 dashes Angostura aromatic bitters', '2 dashes Angostura orange bitters'],
  method
}

const classic: Drink = {
  name: 'Classic Old-Fashioned',
  note: 'Timeless · balanced · whiskey-forward',
  ingredients: ['2 oz bourbon or rye', '¼ oz simple syrup', '2–3 dashes Angostura aromatic bitters'],
  method
}

const variations: Drink[] = [
  {
    name: 'Maple Black Walnut',
    note: 'Bright · nutty · balanced',
    ingredients: ['2 oz bourbon', '¼ oz maple syrup', '2 dashes black walnut bitters', '1 dash orange bitters'],
    method
  },
  {
    name: 'Walnut & Angostura',
    note: 'Traditional · complex · earthy',
    ingredients: ['2 oz bourbon or rye', '¼ oz simple syrup or maple syrup', '1 dash black walnut bitters', '2 dashes Angostura aromatic bitters'],
    method
  },
  {
    name: 'Walnut & Cinnamon',
    note: 'Toasted nuts · baking spices',
    ingredients: ['2 oz bourbon', '¼ oz maple syrup', '2 dashes black walnut bitters', '1 dash Fee Brothers aromatic bitters'],
    method
  },
  {
    name: 'Thanksgiving Old-Fashioned',
    note: 'House pick · balanced autumn spice',
    ingredients: ['2 oz Russell’s Reserve Private Barrel bourbon', '¼ oz maple syrup', '1 dash black walnut bitters', '1 dash orange bitters', '1 dash Fee Brothers aromatic bitters'],
    method
  }
]

export default function OldFashionedPage() {
  return (
    <Box component="main" sx={{ ...cocktailPageColors, minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary', py: { xs: 3, sm: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 3, md: 5 }}>
          <Link href={withBasePath('/cocktails/#signature-heading')} color="secondary.main" sx={{ alignSelf: 'flex-start', py: 1, fontWeight: 700 }}>
            ← Back to cocktail menu
          </Link>
          <Stack component="header" spacing={2} sx={{ alignItems: 'center', textAlign: 'center', borderBlock: 1, borderColor: 'var(--cocktail-gold)', bgcolor: 'var(--cocktail-header)', px: 2, py: { xs: 4, md: 6 } }}>
            <Typography component="h1" variant="h1" sx={{ color: 'secondary.main', overflowWrap: 'anywhere' }}>Old-Fashioned</Typography>
            <Typography variant="body2">All variations are garnished with a Luxardo maraschino cherry.</Typography>
          </Stack>
          <RecipeCard drink={holm} featured showMethod={false} />
          <Stack component="section" aria-labelledby="classic-heading" spacing={2}>
            <Typography id="classic-heading" component="h2" variant="h2">The classic</Typography>
            <RecipeCard drink={classic} featured showMethod={false} />
          </Stack>
          <Stack component="section" aria-labelledby="variations-heading" spacing={2.5}>
            <Typography id="variations-heading" component="h2" variant="h2">Black walnut bitters combinations</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
              {variations.map(drink => <RecipeCard key={drink.name} drink={drink} featured={drink.name === 'Thanksgiving Old-Fashioned'} showMethod={false} />)}
            </Box>
          </Stack>
          <Box component="footer" sx={{ textAlign: 'center', borderTop: 1, borderColor: 'divider', pt: 3 }}>
            <Link href={withBasePath('/cocktails/')} color="secondary.main">← Return to the full Thanksgiving menu</Link>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
