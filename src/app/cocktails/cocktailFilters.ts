import type { Drink } from './RecipeCard'

export type FilterKey = 'spirit' | 'flavor' | 'ingredient'
export type Filters = Record<FilterKey, string[]>

export const filterGroups: { key: FilterKey; label: string; options: string[] }[] = [
  {
    "key": "spirit",
    "label": "Base spirit",
    "options": [
      "Bourbon",
      "Rye",
      "Gin",
      "Tequila",
      "Vodka",
      "Rum",
      "Aperol",
      "Campari",
      "Elderflower liqueur",
      "No base spirit"
    ]
  },
  {
    "key": "flavor",
    "label": "Flavor & style",
    "options": [
      "Refreshing",
      "Citrus",
      "Sweet",
      "Bittersweet",
      "Sour",
      "Floral",
      "Herbal",
      "Spiced",
      "Spirit-forward",
      "Sparkling",
      "Warm",
      "Coffee"
    ]
  },
  {
    "key": "ingredient",
    "label": "Fruit, mixers & ingredients",
    "options": [
      "Lemon",
      "Lime",
      "Green juice",
      "Orange juice",
      "Club soda",
      "Spindrift",
      "Honey",
      "Maple",
      "Simple syrup",
      "Elderflower",
      "Aperol",
      "Campari",
      "Amaro",
      "Triple sec",
      "Bitters",
      "Espresso",
      "Kahlúa",
      "Tea"
    ]
  }
]

export const emptyFilters: Filters = { spirit: [], flavor: [], ingredient: [] }

// Recipe-specific tags distinguish base spirits from modifiers (e.g. Aperol in a Paper Plane).
const tags: Record<string, Filters> = {
  "Garibaldi": { spirit: ["Campari"], flavor: ["Citrus","Bittersweet","Refreshing"], ingredient: ["Campari","Orange juice"] },
  "Campari & Soda": { spirit: ["Campari"], flavor: ["Bittersweet","Sparkling","Refreshing"], ingredient: ["Campari","Club soda"] },
  "Screwdriver": { spirit: ["Vodka"], flavor: ["Citrus","Sweet","Refreshing"], ingredient: ["Orange juice"] },
  "Jasmine": { spirit: ["Gin"], flavor: ["Citrus","Sour","Bittersweet"], ingredient: ["Campari","Triple sec","Lemon"] },
  "Campari Margarita": { spirit: ["Tequila"], flavor: ["Citrus","Sour","Bittersweet"], ingredient: ["Campari","Triple sec","Lime","Simple syrup"] },
  "Bitters & Soda": { spirit: ["No base spirit"], flavor: ["Refreshing","Sparkling","Bittersweet","Citrus"], ingredient: ["Bitters","Club soda","Lemon","Lime","Simple syrup"] },
  "Paper Plane": { spirit: ["Bourbon"], flavor: ["Citrus","Bittersweet"], ingredient: ["Lemon","Aperol","Amaro"] },
  "Old-Fashioned": { spirit: ["Bourbon","Rye"], flavor: ["Spirit-forward","Sweet","Spiced"], ingredient: ["Maple","Simple syrup","Bitters"] },
  "Broken Plane": { spirit: ["Gin"], flavor: ["Citrus","Floral","Bittersweet"], ingredient: ["Lemon","Elderflower","Aperol"] },
  "Hot Toddy": { spirit: ["Bourbon"], flavor: ["Warm","Citrus","Sweet"], ingredient: ["Lemon","Honey","Tea"] },
  "Gold Rush": { spirit: ["Bourbon"], flavor: ["Citrus","Sweet","Sour"], ingredient: ["Lemon","Honey"] },
  "Bee’s Knees": { spirit: ["Gin"], flavor: ["Citrus","Floral","Sweet","Sour"], ingredient: ["Lemon","Honey"] },
  "Sweet & Spicy Rum Toddy": { spirit: ["Rum"], flavor: ["Warm","Spiced","Sweet"], ingredient: ["Tea","Honey","Lemon"] },
  "Green Tea Elderflower Collins": { spirit: ["Gin"], flavor: ["Floral","Herbal","Refreshing","Sparkling","Citrus"], ingredient: ["Tea","Elderflower","Lemon","Club soda"] },
  "Espresso Martini": { spirit: ["Vodka"], flavor: ["Coffee","Sweet"], ingredient: ["Espresso","Kahlúa","Simple syrup"] },
  "Rye Sazerac-style": { spirit: ["Rye"], flavor: ["Spirit-forward","Spiced"], ingredient: ["Bitters","Simple syrup","Lemon"] },
  "Margarita": { spirit: ["Tequila"], flavor: ["Citrus","Refreshing","Sour"], ingredient: ["Lime","Lemon","Triple sec","Simple syrup"] },
  "Classic Daiquiri": { spirit: ["Rum"], flavor: ["Citrus","Refreshing","Sour"], ingredient: ["Lime","Lemon","Simple syrup"] },
  "Gimlet": { spirit: ["Gin"], flavor: ["Citrus","Refreshing","Herbal","Sour"], ingredient: ["Lime","Simple syrup"] },
  "Canchánchara": { spirit: ["Rum"], flavor: ["Citrus","Sweet","Sour"], ingredient: ["Lime","Honey"] },
  "Tequila Ranch Water": { spirit: ["Tequila"], flavor: ["Refreshing","Sparkling","Citrus"], ingredient: ["Lime","Club soda","Spindrift"] },
  "Green Garden Gimlet": { spirit: ["Gin"], flavor: ["Herbal","Citrus","Refreshing","Sour"], ingredient: ["Lime","Green juice","Simple syrup","Bitters"] },
  "Elderflower Spritz": { spirit: ["Elderflower liqueur"], flavor: ["Floral","Sparkling","Refreshing","Citrus"], ingredient: ["Elderflower","Lemon","Club soda","Spindrift"] },
}

function normalize(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

export function matchesCocktail(drink: Drink, query: string, filters: Filters) {
  const drinkTags = tags[drink.name] ?? emptyFilters
  const searchable = normalize([drink.name, drink.note ?? '', ...drink.ingredients, drink.method, ...drinkTags.spirit, ...drinkTags.flavor, ...drinkTags.ingredient].join(' '))
  return normalize(query).split(/\s+/).every(term => searchable.includes(term)) &&
    filterGroups.every(({ key }) => filters[key].length === 0 || filters[key].some(value => drinkTags[key].includes(value)))
}
