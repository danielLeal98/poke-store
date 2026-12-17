const TYPE_URL = 'https://pokeapi.co/api/v2/type/';
const POKEMON_URL = 'https://pokeapi.co/api/v2/pokemon/';
const SPECIES_URL = 'https://pokeapi.co/api/v2/pokemon-species/';
const ARTWORK_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';
const SPRITE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

const catalogKey = (slug) => `pokestore.v2.catalog.${slug}`;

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
  return ((numericId * 17) % 180) + 20;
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
      typeSlug: type.slug,
    };
  });

  try {
    localStorage.setItem(catalogKey(type.slug), JSON.stringify(catalog));
  } catch {
    // Ignore storage quota errors
  }
  return catalog;
}

function pickFlavorText(entries = []) {
  const preferredVersions = ['emerald', 'firered', 'scarlet', 'shield', 'sword'];
  for (const version of preferredVersions) {
    const found = entries.find(
      (item) => item.language?.name === 'en' && item.version?.name === version
    );
    if (found?.flavor_text) {
      return found.flavor_text.replace(/[\f\n\r]+/g, ' ').trim();
    }
  }

  const anyEnglish = entries.find((item) => item.language?.name === 'en');
  return anyEnglish?.flavor_text?.replace(/[\f\n\r]+/g, ' ').trim() || 'Sem descrição disponível na Pokédex.';
}

function pickCategory(genera = []) {
  const english = genera.find((item) => item.language?.name === 'en');
  if (!english?.genus) return 'Pokémon';
  return english.genus.replace(/\s*Pokémon$/i, '').trim() || 'Pokémon';
}

export async function getPokemonDetails(id) {
  const pokemonResponse = await fetch(`${POKEMON_URL}${id}`);
  if (!pokemonResponse.ok) {
    throw new Error('Não foi possível carregar os detalhes desse Pokémon');
  }

  const pokemon = await pokemonResponse.json();
  const speciesUrl = pokemon.species?.url || `${SPECIES_URL}${id}`;

  let species = null;
  try {
    const speciesResponse = await fetch(speciesUrl);
    if (speciesResponse.ok) {
      species = await speciesResponse.json();
    }
  } catch {
    species = null;
  }

  const statsMap = Object.fromEntries(
    (pokemon.stats || []).map((entry) => [entry.stat.name, entry.base_stat])
  );

  return {
    id: pokemon.id,
    name: pokemon.name,
    height: pokemon.height,
    weight: pokemon.weight,
    types: (pokemon.types || []).map((entry) => entry.type.name),
    description: pickFlavorText(species?.flavor_text_entries),
    category: pickCategory(species?.genera),
    stats: {
      hp: statsMap.hp ?? 50,
      attack: statsMap.attack ?? 50,
      defense: statsMap.defense ?? 50,
      speed: statsMap.speed ?? 50,
    },
  };
}

export function clearCatalogCache() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith('pokestore.'))
    .forEach((key) => localStorage.removeItem(key));
}
