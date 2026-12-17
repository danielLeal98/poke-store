import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useCart } from '../cart/CartContext';
import { getPokemonDetails } from '../../services/pokeapi';
import { FavoriteButton } from '../wishlist/FavoriteButton';
import {
  captureBallSrc,
  fallbackPokemonSrc,
  findPokemonType,
} from '../../shared/constants/pokemonTypes';
import {
  formatCurrency,
  formatHeight,
  formatName,
  formatPokedexNumber,
  formatWeight,
} from '../../shared/utils/format';

function StatBar({ label, value, barColor }) {
  const percent = Math.min(100, Math.max(8, Math.round((value / 150) * 100)));
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-medium text-slate-500 tabular-nums">{value}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}

export function PokemonDetailsModal({ pokemon, activeType, onClose }) {
  const { addPokemon, openCart } = useCart();
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!pokemon) return undefined;

    let active = true;
    setIsLoading(true);
    setError('');
    setDetails(null);

    getPokemonDetails(pokemon.id)
      .then((data) => {
        if (active) setDetails(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pokemon]);

  useEffect(() => {
    if (!pokemon) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pokemon, onClose]);

  if (!pokemon) return null;

  const pokemonTypes = (details?.types || [])
    .map((slug) => findPokemonType(slug))
    .filter(Boolean);
  const badges = pokemonTypes.length > 0 ? pokemonTypes : [activeType];
  const primaryType = badges[0] || activeType;

  function handleCapture() {
    addPokemon(pokemon);
    toast.success(`${formatName(pokemon.name)} capturado!`);
  }

  function handleAddToCart() {
    addPokemon(pokemon);
    toast.success('Adicionado ao carrinho!');
    onClose();
    openCart();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pokemon-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200/80 animate-[fadeIn_0.16s_ease-out]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 pt-4 pb-2 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <h2
                id="pokemon-modal-title"
                className="text-xl font-extrabold text-slate-900 tracking-tight"
              >
                {formatName(pokemon.name)}
              </h2>
              <span className="text-sm font-semibold text-slate-400">
                {formatPokedexNumber(pokemon.id)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              {badges.map((badge) => (
                <span
                  key={badge.slug}
                  style={{ backgroundColor: badge.color }}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white shadow-2xs"
                >
                  <img
                    src={badge.iconSrc}
                    alt=""
                    className="w-3 h-3 object-contain brightness-0 invert"
                  />
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
          <FavoriteButton
            pokemon={pokemon}
            size="md"
            className="border border-slate-200"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Fechar detalhes"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          </div>
        </div>

        {/* Hero Artwork */}
        <div className="px-5 py-2">
          <div
            className="relative rounded-xl h-52 flex items-center justify-center overflow-hidden"
            style={{ background: primaryType.heroBg }}
          >
            {/* Decorative bubbles */}
            <span className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-white/20" />
            <span className="absolute top-6 right-8 w-8 h-8 rounded-full bg-white/25" />
            <span className="absolute bottom-5 left-10 w-6 h-6 rounded-full bg-white/25" />
            <span className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-white/15" />

            <div className="relative w-40 h-40 rounded-full bg-white/35 border border-white/60 shadow-inner flex items-center justify-center">
              <img
                src={pokemon.image}
                alt={formatName(pokemon.name)}
                className="w-36 h-36 object-contain drop-shadow-md"
                onError={(event) => {
                  if (
                    pokemon.sprite &&
                    event.currentTarget.src !== pokemon.sprite
                  ) {
                    event.currentTarget.src = pokemon.sprite;
                  } else {
                    event.currentTarget.src = fallbackPokemonSrc;
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 pb-5 pt-2">
          {/* Price + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-2xl font-extrabold text-slate-900">
              {formatCurrency(pokemon.price)}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCapture}
                style={{ backgroundColor: primaryType.color }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-white text-xs font-semibold shadow-xs hover:brightness-110 transition cursor-pointer"
              >
                <img
                  src={captureBallSrc}
                  alt=""
                  className="w-4 h-4 object-contain"
                />
                Capturar
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#fde047] hover:bg-[#facc15] text-slate-900 border border-amber-400 text-xs font-bold shadow-xs transition cursor-pointer"
              >
                Adicionar ao Carrinho
              </button>
            </div>
          </div>

          {isLoading && (
            <div className="mt-4 space-y-3 animate-pulse">
              <div className="h-3.5 bg-slate-200 rounded w-full" />
              <div className="h-3.5 bg-slate-200 rounded w-5/6" />
              <div className="h-9 bg-slate-100 rounded-xl w-full" />
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="h-6 bg-slate-200 rounded" />
                <div className="h-6 bg-slate-200 rounded" />
                <div className="h-6 bg-slate-200 rounded" />
              </div>
            </div>
          )}

          {error && (
            <p className="mt-4 text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-3">
              {error}
            </p>
          )}

          {!isLoading && !error && details && (
            <>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {details.description}
              </p>

              <div className="mt-4 bg-slate-100 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                <span>
                  <strong className="text-slate-900">Altura:</strong>{' '}
                  {formatHeight(details.height)}
                </span>
                <span>
                  <strong className="text-slate-900">Peso:</strong>{' '}
                  {formatWeight(details.weight)}
                </span>
                <span>
                  <strong className="text-slate-900">Categoria:</strong>{' '}
                  {details.category}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-3">
                <StatBar label="HP" value={details.stats.hp} barColor="#22c55e" />
                <StatBar
                  label="Attack"
                  value={details.stats.attack}
                  barColor="#ef4444"
                />
                <StatBar
                  label="Defense"
                  value={details.stats.defense}
                  barColor="#eab308"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
