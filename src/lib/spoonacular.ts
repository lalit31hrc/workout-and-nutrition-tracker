export const SPOONACULAR_API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY
const BASE_URL = 'https://api.spoonacular.com/recipes'

export type Recipe = {
    id: number
    title: string
    image: string
    readyInMinutes: number
    servings: number
    pricePerServing: number // In cents
    nutrition?: {
        nutrients: {
            name: string
            amount: number
            unit: string
        }[]
    }
}

export type ComplexSearchResponse = {
    results: Recipe[]
    offset: number
    number: number
    totalResults: number
}

export async function searchRecipesByBudget(budgetInDollars: number, number = 10): Promise<Recipe[]> {
    // Use budgetInDollars to log or filter if we add client-side filtering later
    console.log(`Searching for recipes with budget: $${budgetInDollars}`)

    if (!SPOONACULAR_API_KEY) {
        console.error('Missing Spoonacular API Key')
        return []
    }

    // Strategy: We can't strictly filter by "total price of cart" in one call easily without meal planning endpoints.
    // But we can filter by 'minCarbs', 'maxPrice' (if supported, docs vary), or just fetch cheap recipes.
    // 'minProtein', 'maxCarbs' for "High Protein / Low Carb".
    // Note: 'maxPrice' in complexSearch is not a standard documented filter for *total* price, but we can try sorting.
    // Actually, let's just search for high protein/low carb and sort by price.
    // Or use 'sort=price'.

    const url = new URL(`${BASE_URL}/complexSearch`)
    url.searchParams.append('apiKey', SPOONACULAR_API_KEY)
    url.searchParams.append('sort', 'price') // Cheapest first
    url.searchParams.append('sortDirection', 'asc')
    url.searchParams.append('addRecipeInformation', 'true') // To get pricePerServing
    url.searchParams.append('number', number.toString())

    // Custom nutritional goals
    url.searchParams.append('minProtein', '20')
    // url.searchParams.append('maxCarbs', '50') 

    try {
        const res = await fetch(url.toString())
        if (!res.ok) throw new Error('Failed to fetch recipes')
        const data: ComplexSearchResponse = await res.json()

        // Client-side filtering if needed to strictly fit budget per meal? 
        // Let's just return the results for now.
        return data.results
    } catch (error) {
        console.error(error)
        return []
    }
}
