'use client'

import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'
import { withBasePath } from '@/app/paths'
import { recipeId, RecipeCard, type Drink } from './RecipeCard'
import { emptyFilters, filterGroups, matchesCocktail, type FilterKey, type Filters } from './cocktailFilters'

type CocktailFinderProps = { signatures: Drink[]; classics: Drink[] }

function detailHref(drink: Drink) {
  return drink.name === 'Old-Fashioned' ? withBasePath('/cocktails/old-fashioned/') : undefined
}

export function CocktailFinder({ signatures, classics }: CocktailFinderProps) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [expanded, setExpanded] = useState(false)
  const [pick, setPick] = useState<string | null>(null)
  const [surpriseOpen, setSurpriseOpen] = useState(false)
  const selectedCount = filterGroups.reduce((sum, group) => sum + filters[group.key].length, 0)
  const isFiltered = query.trim() !== '' || selectedCount > 0
  const featured = signatures.filter(drink => matchesCocktail(drink, query, filters))
  const other = classics.filter(drink => matchesCocktail(drink, query, filters))
  const results = [...featured, ...other]
  const chosen = results.find(drink => drink.name === pick)

  useEffect(() => {
    function revealRecipe() {
      const id = window.location.hash.slice(1)
      if (!classics.some(drink => recipeId(drink.name) === id)) return
      if (!document.getElementById(id)) {
        setQuery('')
        setFilters(emptyFilters)
        setPick(null)
        requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' })))
      }
    }
    window.addEventListener('hashchange', revealRecipe)
    revealRecipe()
    return () => window.removeEventListener('hashchange', revealRecipe)
  }, [classics])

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
    setSurpriseOpen(true)
  }

  const displayed = isFiltered ? results : classics

  return (
    <Stack spacing={{ xs: 4, md: 6 }}>
      <Stack component="section" aria-labelledby="signature-heading" spacing={2.5}>
        <Typography id="signature-heading" component="h2" variant="h2">Signature cocktails</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
          {signatures.map(drink => <RecipeCard key={drink.name} drink={drink} featured anchor href={detailHref(drink)} />)}
        </Box>
      </Stack>
      <Stack component="section" aria-labelledby="bar-heading" spacing={2.5}>
        <Typography id="bar-heading" component="h2" variant="h2">{isFiltered ? 'Matching cocktails' : 'More from the bar'}</Typography>
      <Accordion
        expanded={expanded}
        onChange={(_, next) => setExpanded(next)}
        disableGutters
        elevation={0}
        sx={{ bgcolor: 'background.paper', backgroundImage: 'none', border: 1, borderColor: 'divider', borderRadius: 1, '&::before': { display: 'none' }, '@media print': { display: 'none' } }}
      >
        <AccordionSummary
          id="finder-heading"
          aria-controls="finder-content"
          expandIcon={<ExpandMoreIcon sx={{ color: 'secondary.main' }} />}
        >
          <Stack spacing={0.5}>
            <Typography variant="h3" color="secondary.main">Find your cocktail</Typography>
            <Typography variant="body2" color="text.secondary">
              {isFiltered ? `${results.length} of ${signatures.length + classics.length} cocktails match` : 'Search, filter or surprise me'}
            </Typography>
          </Stack>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={2}>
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
              <Button variant="outlined" color="secondary" disabled={!results.length} onClick={surprise} sx={{ textTransform: 'none' }}>
                Surprise me
              </Button>
              {isFiltered && <Button color="secondary" onClick={clear} sx={{ textTransform: 'none' }}>Clear all</Button>}
            </Box>
            <Stack spacing={2}>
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
                              '&:hover, &.Mui-focusVisible': { bgcolor: selected ? 'secondary.main' : 'action.hover' }
                            }}
                          />
                        )
                      })}
                    </Box>
                  </Box>
                ))}
                <Typography variant="caption" color="text.secondary">Choose any options within a group; different groups narrow the results together.</Typography>
            </Stack>
            <Typography role="status" variant="body2" color="text.secondary">
              {results.length} of {signatures.length + classics.length} cocktails{isFiltered ? ' match' : ' available'}
            </Typography>
            {results.length === 0 && (
              <Typography variant="body2">No matching cocktails. Remove a filter or clear your search to see more options.</Typography>
            )}
          </Stack>
        </AccordionDetails>
      </Accordion>
      {isFiltered && !expanded && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
          {query.trim() && <Chip label={query} size="small" variant="outlined" onDelete={() => { setQuery(''); setPick(null) }} />}
          {filterGroups.flatMap(group => filters[group.key].map(value => (
            <Chip key={`${group.key}-${value}`} label={value} size="small" variant="outlined" onDelete={() => toggle(group.key, value)} />
          )))}
          <Button color="secondary" onClick={clear} sx={{ textTransform: 'none' }}>Clear all</Button>
        </Box>
      )}
        {displayed.length > 0 ? (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
            {displayed.map(drink => <RecipeCard key={drink.name} drink={drink} anchor={!signatures.some(signature => signature.name === drink.name)} featured={signatures.some(signature => signature.name === drink.name)} href={detailHref(drink)} />)}
          </Box>
        ) : (
          <Typography color="text.secondary" variant="body2">No matching cocktails. Remove a filter or clear your search.</Typography>
        )}
      </Stack>
      <Dialog open={surpriseOpen && Boolean(chosen)} onClose={() => setSurpriseOpen(false)} aria-labelledby="surprise-title" fullWidth maxWidth="xs" sx={{ '& .MuiDialog-paper': { m: { xs: 2, sm: 4 }, width: { xs: 'calc(100% - 32px)', sm: '100%' } } }}>
        <DialogTitle id="surprise-title">Your surprise pick</DialogTitle>
        <DialogContent dividers sx={{ p: { xs: 1.5, sm: 2 } }}>
          {chosen && <RecipeCard drink={chosen} featured href={detailHref(chosen)} />}
        </DialogContent>
        <DialogActions sx={{ px: 2, py: 1.5 }}>
          <Button color="secondary" onClick={surprise} disabled={results.length < 2} sx={{ textTransform: 'none' }}>Try another</Button>
          <Button color="secondary" variant="contained" onClick={() => setSurpriseOpen(false)} sx={{ textTransform: 'none' }}>Close</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
