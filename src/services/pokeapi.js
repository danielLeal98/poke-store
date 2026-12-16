const TYPE_URL = 'https://pokeapi.co/api/v2/type/';
const POKEMON_URL = 'https://pokeapi.co/api/v2/pokemon/';
const SPECIES_URL = 'https://pokeapi.co/api/v2/pokemon-species/';
const ARTWORK_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';
const SPRITE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

const catalogKey = (slug) => `pokestore.catalog.${slug}`;

function readCache(slug) {
  try {
    const raw = localStorage.getItem(catalogKey(slug));
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function pokemonIdFromUrl(url) {
  return url.split('/').filter(Boolean).pop();
}

function priceFromId(id) {
  const numericId = Number(id) || 1;
  return (numericId * 17) % 180 + 20;
}

export async function getCatalogByType(type) {
  const cached = readCache(type.slug);
  if (cached) return cached;

  const response = await fetch(`${TYPE_URL}${type.apiId}`);
  if (!response.ok) {
    throw new Error('Não foi possível carregar os Pokémon desse tipo');
  }

  const data = await response.json();
  const catalog = data.pokemon.map(({ pokemon }) => {
    const id = pokemonIdFromUrl(pokemon.url);
    return {
      id,
      name: pokemon.name,
      image: `${ARTWORK_URL}/${id}.png`,
      sprite: `${SPRITE_URL}/${id}.png`,
      price: priceFromId(id),
    };
  });

  localStorage.setItem(catalogKey(type.slug), JSON.stringify(catalog));
  return catalog;
}

export async function getPokemonDetails(id) {
  const [pokemonResponse, speciesResponse] = await Promise.all([
    fetch(`${POKEMON_URL}${id}`),
    fetch(`${SPECIES_URL}${id}`),
  ]);

  if (!pokemonResponse.ok || !speciesResponse.ok) {
    throw new Error('Não foi possível carregar os detalhes desse Pokémon');
  }

  const pokemon = await pokemonResponse.json();
  const species = await speciesResponse.json();
  const entry = species.flavor_text_entries.find(
    (text) => text.language.name === 'en' && text.version.name === 'emerald'
  );

  return {
    height: pokemon.height,
    weight: pokemon.weight,
    description: entry?.flavor_text?.replace(/\f/g, ' ') || '...',
  };
}

export function clearCatalogCache() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith('pokestore.catalog.'))
    .forEach((key) => localStorage.removeItem(key));
}
