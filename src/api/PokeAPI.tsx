import type { Pokemon } from "../interfaces/Pokemon";
import type { GridContent } from "../interfaces/GridContent";

const BASE_URL: string = "https://pokeapi.co/api/v2/pokemon/";
const MAX_POKEMON_ID: number = 1025; // original 1025 pokemons without variants

interface APIResponse {
  count: number;
  results: {
    name: string;
    url: string;
  }[];
}

interface PokemonDetailResponse {
  sprites: {
    front_default: string | null;
  };
  name: string;
  id: number;
  types: {
    type: {
      name: string;
    };
  }[];
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API Failed: (${response.status})`);
  }

  return response.json();
}

export async function getPokemonsFromAPI(
  limit: number,
  offset: number,
): Promise<GridContent> {
  const list = await fetchJson<APIResponse>(
    `${BASE_URL}?limit=${Math.min(limit, MAX_POKEMON_ID - offset)}&offset=${offset}`,
  );

  const details = await Promise.all(
    list.results.map((item) => fetchJson<PokemonDetailResponse>(item.url)),
  );

  const pokemons: Pokemon[] = details.map((detail) => ({
    image: detail.sprites.front_default ?? "",
    name: detail.name,
    id: detail.id,
    types: detail.types.map((t) => t.type.name),
  }));

  return { slicedPokedex: pokemons, totalPokemons: MAX_POKEMON_ID };
}
