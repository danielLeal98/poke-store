import { fallbackPokemonSrc } from '../../shared/constants/pokemonTypes';

export const WISHLIST_KEY = 'pokestore.wishlist';
export const MAX_WISHLIST_ITEMS = 500;

const ALLOWED_IMAGE_PREFIX =
  'https://raw.githubusercontent.com/PokeAPI/sprites/';
const ID_PATTERN = /^\d{1,5}$/;
const NAME_PATTERN = /^[a-z0-9-]{1,40}$/;
const MAX_PRICE = 100000;

function safeImage(value, fallback) {
  return typeof value === 'string' && value.startsWith(ALLOWED_IMAGE_PREFIX)
    ? value
    : fallback;
}

/** Whitelist dos campos persistidos; retorna null se o item for inválido. */
export function toWishlistItem(pokemon) {
  if (!pokemon || typeof pokemon !== 'object') return null;
  const id = String(pokemon.id ?? '');
  const { name, price } = pokemon;
  if (!ID_PATTERN.test(id)) return null;
  if (typeof name !== 'string' || !NAME_PATTERN.test(name)) return null;
  if (typeof price !== 'number' || !Number.isFinite(price)) return null;
  if (price < 0 || price > MAX_PRICE) return null;

  return {
    id,
    name,
    image: safeImage(pokemon.image, fallbackPokemonSrc),
    sprite: safeImage(pokemon.sprite, null),
    price,
  };
}

export function sanitizeWishlist(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const result = [];
  for (const entry of value) {
    const item = toWishlistItem(entry);
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
    if (result.length >= MAX_WISHLIST_ITEMS) break;
  }
  return result;
}

export function parseWishlist(raw) {
  if (raw === null || raw === undefined) return [];
  try {
    return sanitizeWishlist(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function readWishlistRaw() {
  try {
    return window.localStorage.getItem(WISHLIST_KEY);
  } catch {
    return null;
  }
}

export function readWishlist() {
  return parseWishlist(readWishlistRaw());
}

export function writeWishlist(items) {
  try {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
