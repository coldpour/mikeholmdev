import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export type Drink = {
  name: string
  note?: string
  ingredients: string[]
  method: string
}

export function recipeId(name: string) {
  return 'drink-' + name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
}

export function RecipeCard({ drink, featured = false, href, showMethod = true, anchor = false }: { drink: Drink; featured?: boolean; href?: string; showMethod?: boolean; anchor?: boolean }) {
  const content = (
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
          {showMethod && (
            <Typography variant="body2" color="text.secondary" sx={{ borderTop: 1, borderColor: 'divider', pt: 1.5 }}>
              {drink.method}
            </Typography>
          )}
          {href && <Typography variant="body2" color="secondary.main" sx={{ fontWeight: 700 }}>Explore Old-Fashioned variations →</Typography>}
        </Stack>
      </CardContent>
  )
  return (
    <Card component="article" id={anchor ? recipeId(drink.name) : undefined} sx={{ height: '100%', borderTop: featured ? 3 : 1, borderTopColor: featured ? 'secondary.main' : 'divider', breakInside: 'avoid' }}>
      {href ? (
        <CardActionArea component="a" href={href} sx={{ height: '100%', display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start', textAlign: 'left', color: 'inherit', '& .MuiCardContent-root': { width: '100%' }, '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: -2 } }}>
          {content}
        </CardActionArea>
      ) : content}
    </Card>
  )
}
