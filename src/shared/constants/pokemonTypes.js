import pokeGrass from '../../assets/pokeGrass.png';
import pokePsychic from '../../assets/pokePsychic.png';
import pokeWater from '../../assets/pokeWater.png';
import pokeFire from '../../assets/pokeFire.png';
import pokeRock from '../../assets/pokeRock.png';
import pokeGhost from '../../assets/pokeGhost.png';
import pokeIce from '../../assets/pokeIce.png';
import pokeDragon from '../../assets/pokeDragon.png';
import pokeElectric from '../../assets/pokeEletric.png';
import pokeFlying from '../../assets/pokeFlying.png';
import pokeFighting from '../../assets/pokeFighting.png';
import pokePoison from '../../assets/pokePoison.png';
import grass from '../../assets/grass.png';
import psychic from '../../assets/psychic.png';
import water from '../../assets/water.png';
import fire from '../../assets/fire.png';
import rock from '../../assets/rock.png';
import ghost from '../../assets/ghost.png';
import ice from '../../assets/ice.png';
import dragon from '../../assets/dragon.png';
import electric from '../../assets/electric.png';
import flying from '../../assets/flying.png';
import fighting from '../../assets/fighting.png';
import poison from '../../assets/poison.png';
import logo from '../../assets/logo.png';
import pokeballCart from '../../assets/pokeballCart.png';
import pokebola from '../../assets/pokebola.png';
import imageDefault from '../../assets/imageDefault.png';

export const POKEMON_TYPES = [
  { slug: 'grass', label: 'Grass', apiId: 12, mascotSrc: pokeGrass, badgeSrc: grass },
  { slug: 'psychic', label: 'Psychic', apiId: 14, mascotSrc: pokePsychic, badgeSrc: psychic },
  { slug: 'water', label: 'Water', apiId: 11, mascotSrc: pokeWater, badgeSrc: water },
  { slug: 'fire', label: 'Fire', apiId: 10, mascotSrc: pokeFire, badgeSrc: fire },
  { slug: 'rock', label: 'Rock', apiId: 6, mascotSrc: pokeRock, badgeSrc: rock },
  { slug: 'ghost', label: 'Ghost', apiId: 8, mascotSrc: pokeGhost, badgeSrc: ghost },
  { slug: 'ice', label: 'Ice', apiId: 15, mascotSrc: pokeIce, badgeSrc: ice },
  { slug: 'dragon', label: 'Dragon', apiId: 16, mascotSrc: pokeDragon, badgeSrc: dragon },
  { slug: 'electric', label: 'Electric', apiId: 13, mascotSrc: pokeElectric, badgeSrc: electric },
  { slug: 'flying', label: 'Flying', apiId: 3, mascotSrc: pokeFlying, badgeSrc: flying },
  { slug: 'fighting', label: 'Fighting', apiId: 2, mascotSrc: pokeFighting, badgeSrc: fighting },
  { slug: 'poison', label: 'Poison', apiId: 4, mascotSrc: pokePoison, badgeSrc: poison },
].map((type) => ({
  ...type,
  surface: `var(--${type.slug})`,
  accent: `var(--button${type.label})`,
}));

export const logoSrc = logo;
export const pokeballSrc = pokeballCart;
export const captureBallSrc = pokebola;
export const fallbackPokemonSrc = imageDefault;

export function findPokemonType(slug) {
  return POKEMON_TYPES.find((type) => type.slug === slug) ?? null;
}
