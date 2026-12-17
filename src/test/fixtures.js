const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

function make(id, name, price) {
  return {
    id: String(id),
    name,
    image: `${BASE}/other/official-artwork/${id}.png`,
    sprite: `${BASE}/${id}.png`,
    price,
    typeSlug: 'water',
  };
}

export const pikachu = make(25, 'pikachu', 45);
export const charmander = make(4, 'charmander', 88);
export const bulbasaur = make(1, 'bulbasaur', 37);
export const eevee = make(133, 'eevee', 61);
export const snorlax = make(143, 'snorlax', 78);
