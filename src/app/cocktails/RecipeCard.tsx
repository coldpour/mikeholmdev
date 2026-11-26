import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export type Drink = {
  name: string
  note?: string
  ingredients: string[]
  method: string
}

export function RecipeCard({ drink, featured = false }: { drink: Drink; featured?: boolean }) {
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
