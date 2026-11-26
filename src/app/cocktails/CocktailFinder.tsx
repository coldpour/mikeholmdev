'use client'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { RecipeCard, type Drink } from './RecipeCard'
import { emptyFilters, filterGroups, matchesCocktail, type FilterKey, type Filters } from './cocktailFilters'

type CocktailFinderProps = { signatures: Drink[]; classics: Drink[] }

export function CocktailFinder({ signatures, classics }: CocktailFinderProps) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [expanded, setExpanded] = useState(false)
  const [pick, setPick] = useState<string | null>(null)
  const selectedCount = filterGroups.reduce((sum, group) => sum + filters[group.key].length, 0)
  const isFiltered = query.trim() !== '' || selectedCount > 0
  const featured = signatures.filter(drink => matchesCocktail(drink, query, filters))
  const other = classics.filter(drink => matchesCocktail(drink, query, filters))
  const results = [...featured, ...other]
  const chosen = results.find(drink => drink.name === pick)

  function toggle(key: FilterKey, value: string) {
    setFilters(current => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter(item => item !== value)
        : [...current[key], value]
    }))
    setPick(null)
  }

  function clear() {
    setQuery('')
    setFilters(emptyFilters)
    setPick(null)
  }

  function surprise() {
    if (!results.length) return
    const pool = results.length > 1 ? results.filter(drink => drink.name !== pick) : results
    setPick(pool[Math.floor(Math.random() * pool.length)].name)
  }

  const groups = [
    { id: 'signature-heading', title: 'The signature three', drinks: featured, featured: true },
    { id: 'bar-heading', title: 'More from the bar', drinks: other, featured: false }
  ]

  return (
    <Stack spacing={{ xs: 4, md: 6 }}>
      <Card component="section" aria-labelledby="finder-heading" sx={{ '@media print': { display: 'none' } }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography id="finder-heading" component="h2" variant="h3" color="secondary.main">Find your cocktail</Typography>
            <Stack spacing={0.75}>
              <Typography component="label" htmlFor="cocktail-search" variant="body2" sx={{ fontWeight: 600 }}>
                Search cocktails or ingredients
              </Typography>
              <TextField
                id="cocktail-search"
                fullWidth
                size="small"
                type="search"
                placeholder="e.g. gin, lime, honey"
                value={query}
                onChange={event => { setQuery(event.target.value); setPick(null) }}
                sx={{ '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
              />
            </Stack>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
              <Button
                variant="outlined"
                color="secondary"
                aria-expanded={expanded}
                aria-controls="cocktail-filter-options"
                onClick={() => setExpanded(current => !current)}
                sx={{ textTransform: 'none' }}
              >
                {expanded ? 'Hide filters' : 'Filters'}{selectedCount ? ` (${selectedCount})` : ''}
              </Button>
              <Button variant="outlined" color="secondary" disabled={!results.length} onClick={surprise} sx={{ textTransform: 'none' }}>
                Surprise me
              </Button>
              {isFiltered && <Button color="secondary" onClick={clear} sx={{ textTransform: 'none' }}>Clear all</Button>}
            </Box>
            <Collapse in={expanded}>
              <Stack id="cocktail-filter-options" spacing={2}>
                {filterGroups.map(group => (
                  <Box key={group.key} role="group" aria-labelledby={`filter-${group.key}`}>
                    <Typography id={`filter-${group.key}`} variant="body2" sx={{ fontWeight: 700, mb: 1 }}>{group.label}</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {group.options.map(option => {
                        const selected = filters[group.key].includes(option)
                        return (
                          <Chip
                            key={option}
                            label={option}
                            clickable
                            aria-pressed={selected}
                            onClick={() => toggle(group.key, option)}
                            variant={selected ? 'filled' : 'outlined'}
                            sx={{
                              color: selected ? 'background.paper' : 'text.primary',
                              bgcolor: selected ? 'secondary.main' : 'background.paper',
                              borderColor: 'divider',
                              '&:hover, &.Mui-focusVisible': { bgcolor: selected ? 'secondary.main' : 'var(--cocktail-header)' }
                            }}
                          />
                        )
                      })}
                    </Box>
                  </Box>
                ))}
                <Typography variant="caption" color="text.secondary">Choose any options within a group; different groups narrow the results together.</Typography>
              </Stack>
            </Collapse>
            {!expanded && selectedCount > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {filterGroups.flatMap(group => filters[group.key].map(value => (
                  <Chip key={`${group.key}-${value}`} label={value} size="small" variant="outlined" onDelete={() => toggle(group.key, value)} />
                )))}
              </Box>
            )}
            <Typography role="status" variant="body2" color="text.secondary">
              {results.length} of {signatures.length + classics.length} cocktails{isFiltered ? ' match' : ' available'}
            </Typography>
            {chosen && (
              <Stack spacing={1}>
                <Typography role="status" variant="overline">Your surprise pick</Typography>
                <RecipeCard drink={chosen} featured />
              </Stack>
            )}
            {results.length === 0 && (
              <Typography variant="body2">No matching cocktails. Remove a filter or clear your search to see more options.</Typography>
            )}
          </Stack>
        </CardContent>
      </Card>
      {groups.map(group => (
        <Stack key={group.id} component="section" aria-labelledby={group.id} spacing={2.5}>
          <Typography id={group.id} component="h2" variant="h2">{group.title}</Typography>
          {group.drinks.length > 0 ? (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: group.featured ? 'repeat(3, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
              {group.drinks.map(drink => <RecipeCard key={drink.name} drink={drink} featured={group.featured} />)}
            </Box>
          ) : (
            <Typography color="text.secondary" variant="body2">No matches in this section.</Typography>
          )}
        </Stack>
      ))}
    </Stack>
  )
}
