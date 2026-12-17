import bugIcon from '../../assets/bug.png';
import darkIcon from '../../assets/dark.png';
import dragonIcon from '../../assets/dragon.png';
import electricIcon from '../../assets/electric.png';
import fairyIcon from '../../assets/fairy.png';
import fightingIcon from '../../assets/fighting.png';
import fireIcon from '../../assets/fire.png';
import flyingIcon from '../../assets/flying.png';
import ghostIcon from '../../assets/ghost.png';
import grassIcon from '../../assets/grass.png';
import groundIcon from '../../assets/ground.png';
import iceIcon from '../../assets/ice.png';
import normalIcon from '../../assets/normal.png';
import poisonIcon from '../../assets/poison.png';
import psychicIcon from '../../assets/psychic.png';
import rockIcon from '../../assets/rock.png';
import steelIcon from '../../assets/steel.png';
import waterIcon from '../../assets/water.png';

import logo from '../../assets/logo.png';
import pokeballCart from '../../assets/pokeballCart.png';
import pokebola from '../../assets/pokebola.png';
import imageDefault from '../../assets/imageDefault.png';

export const POKEMON_TYPES = [
  {
    slug: 'water',
    label: 'Água',
    apiId: 11,
    iconSrc: waterIcon,
    color: '#2c7ec9',
    hoverColor: '#2469a8',
    cardBg: 'linear-gradient(135deg, #d7ecff 0%, #eaf4ff 100%)',
    heroBg: 'linear-gradient(135deg, #7cc6fe 0%, #b5d8ff 52%, #c9c8ff 100%)',
    ringColor: '#1d4ed8',
  },
  {
    slug: 'fire',
    label: 'Fogo',
    apiId: 10,
    iconSrc: fireIcon,
    color: '#df4e39',
    hoverColor: '#c43f2c',
    cardBg: 'linear-gradient(135deg, #ffe2dc 0%, #fff0eb 100%)',
    heroBg: 'linear-gradient(135deg, #ff8f6b 0%, #ffb78b 52%, #ffe0b2 100%)',
    ringColor: '#b91c1c',
  },
  {
    slug: 'grass',
    label: 'Planta',
    apiId: 12,
    iconSrc: grassIcon,
    color: '#54a24b',
    hoverColor: '#44893c',
    cardBg: 'linear-gradient(135deg, #dcf5dc 0%, #eefbeb 100%)',
    heroBg: 'linear-gradient(135deg, #74d378 0%, #a8e8a2 52%, #d4f5c7 100%)',
    ringColor: '#15803d',
  },
  {
    slug: 'electric',
    label: 'Elétrico',
    apiId: 13,
    iconSrc: electricIcon,
    color: '#d4a625',
    hoverColor: '#b88e1b',
    cardBg: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
    heroBg: 'linear-gradient(135deg, #fde047 0%, #fef08a 52%, #fef9c3 100%)',
    ringColor: '#a16207',
  },
  {
    slug: 'flying',
    label: 'Voador',
    apiId: 3,
    iconSrc: flyingIcon,
    color: '#6e94d6',
    hoverColor: '#587ec0',
    cardBg: 'linear-gradient(135deg, #e0ebff 0%, #f0f6ff 100%)',
    heroBg: 'linear-gradient(135deg, #8fb8f7 0%, #bfd8ff 52%, #e0ebff 100%)',
    ringColor: '#1d4ed8',
  },
  {
    slug: 'normal',
    label: 'Normal',
    apiId: 1,
    iconSrc: normalIcon,
    color: '#88909c',
    hoverColor: '#707884',
    cardBg: 'linear-gradient(135deg, #e8ecf0 0%, #f4f6f8 100%)',
    heroBg: 'linear-gradient(135deg, #aeb6c2 0%, #d2d7df 52%, #e8ecf0 100%)',
    ringColor: '#475569',
  },
  {
    slug: 'poison',
    label: 'Venenoso',
    apiId: 4,
    iconSrc: poisonIcon,
    color: '#8f3fb0',
    hoverColor: '#773096',
    cardBg: 'linear-gradient(135deg, #f3e0fb 0%, #faf0fe 100%)',
    heroBg: 'linear-gradient(135deg, #c07ae0 0%, #ddb2f2 52%, #f1d9fb 100%)',
    ringColor: '#7e22ce',
  },
  {
    slug: 'ground',
    label: 'Terra',
    apiId: 5,
    iconSrc: groundIcon,
    color: '#9e6b3b',
    hoverColor: '#84572d',
    cardBg: 'linear-gradient(135deg, #f4e6d6 0%, #fbf3ea 100%)',
    heroBg: 'linear-gradient(135deg, #cc9662 0%, #e5be96 52%, #f5dec6 100%)',
    ringColor: '#78350f',
  },
  {
    slug: 'rock',
    label: 'Pedra',
    apiId: 6,
    iconSrc: rockIcon,
    color: '#b09963',
    hoverColor: '#96804f',
    cardBg: 'linear-gradient(135deg, #f3ecd9 0%, #faf6eb 100%)',
    heroBg: 'linear-gradient(135deg, #d1be8a 0%, #e6d7ae 52%, #f5ecd6 100%)',
    ringColor: '#854d0e',
  },
  {
    slug: 'psychic',
    label: 'Psíquico',
    apiId: 14,
    iconSrc: psychicIcon,
    color: '#d9487b',
    hoverColor: '#bd3867',
    cardBg: 'linear-gradient(135deg, #ffe0ec 0%, #fff0f6 100%)',
    heroBg: 'linear-gradient(135deg, #ff7aa8 0%, #ffb0cd 52%, #ffd8e8 100%)',
    ringColor: '#be185d',
  },
  {
    slug: 'ice',
    label: 'Gelo',
    apiId: 15,
    iconSrc: iceIcon,
    color: '#53b7ba',
    hoverColor: '#419d9f',
    cardBg: 'linear-gradient(135deg, #d9f6f7 0%, #edfbfb 100%)',
    heroBg: 'linear-gradient(135deg, #74dce0 0%, #adeef0 52%, #daf8f9 100%)',
    ringColor: '#0e7490',
  },
  {
    slug: 'bug',
    label: 'Inseto',
    apiId: 7,
    iconSrc: bugIcon,
    color: '#7da137',
    hoverColor: '#67872a',
    cardBg: 'linear-gradient(135deg, #ebf5d5 0%, #f6faeb 100%)',
    heroBg: 'linear-gradient(135deg, #a8cc58 0%, #cae48c 52%, #e6f4c2 100%)',
    ringColor: '#4d7c0f',
  },
  {
    slug: 'dragon',
    label: 'Dragão',
    apiId: 16,
    iconSrc: dragonIcon,
    color: '#4f4dc2',
    hoverColor: '#3f3da8',
    cardBg: 'linear-gradient(135deg, #e0e1ff 0%, #f0f1ff 100%)',
    heroBg: 'linear-gradient(135deg, #7977eb 0%, #abaae8 52%, #d5d6ff 100%)',
    ringColor: '#3730a3',
  },
  {
    slug: 'ghost',
    label: 'Fantasma',
    apiId: 8,
    iconSrc: ghostIcon,
    color: '#6b53a6',
    hoverColor: '#57418c',
    cardBg: 'linear-gradient(135deg, #e8e1fa 0%, #f4f0fd 100%)',
    heroBg: 'linear-gradient(135deg, #957cd6 0%, #bdaae8 52%, #dfd5f7 100%)',
    ringColor: '#5b21b6',
  },
  {
    slug: 'dark',
    label: 'Sombrio',
    apiId: 17,
    iconSrc: darkIcon,
    color: '#474c57',
    hoverColor: '#343841',
    cardBg: 'linear-gradient(135deg, #dfe3ea 0%, #eff1f5 100%)',
    heroBg: 'linear-gradient(135deg, #737b8c 0%, #a0a8b8 52%, #d0d5df 100%)',
    ringColor: '#1e293b',
  },
  {
    slug: 'steel',
    label: 'Aço',
    apiId: 9,
    iconSrc: steelIcon,
    color: '#65859c',
    hoverColor: '#526f84',
    cardBg: 'linear-gradient(135deg, #e0ebf2 0%, #eff5f9 100%)',
    heroBg: 'linear-gradient(135deg, #8aaec7 0%, #b5cee0 52%, #dbe9f2 100%)',
    ringColor: '#334155',
  },
  {
    slug: 'fairy',
    label: 'Fada',
    apiId: 18,
    iconSrc: fairyIcon,
    color: '#d47cb5',
    hoverColor: '#bc649d',
    cardBg: 'linear-gradient(135deg, #fce2f3 0%, #fef0f9 100%)',
    heroBg: 'linear-gradient(135deg, #f29ed5 0%, #f8c3e6 52%, #fde3f4 100%)',
    ringColor: '#be185d',
  },
  {
    slug: 'fighting',
    label: 'Lutador',
    apiId: 2,
    iconSrc: fightingIcon,
    color: '#c9415f',
    hoverColor: '#ae324e',
    cardBg: 'linear-gradient(135deg, #fde0e7 0%, #fef0f3 100%)',
    heroBg: 'linear-gradient(135deg, #eb6e8a 0%, #f5a3b6 52%, #fbd4dd 100%)',
    ringColor: '#9f1239',
  },
];

export const DEFAULT_TYPE_SLUG = 'water';

export const logoSrc = logo;
export const pokeballSrc = pokeballCart;
export const captureBallSrc = pokebola;
export const fallbackPokemonSrc = imageDefault;

export function findPokemonType(slug) {
  return POKEMON_TYPES.find((type) => type.slug === slug) ?? null;
}
