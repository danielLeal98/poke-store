import { toast } from 'react-toastify';
import { useCart } from '../cart/CartContext';
import {
  formatCurrency,
  formatName,
  formatPokedexNumber,
} from '../../shared/utils/format';
import {
  captureBallSrc,
  fallbackPokemonSrc,
} from '../../shared/constants/pokemonTypes';
import { Spinner } from '../../components/ui/Spinner';
import { FavoriteButton } from '../wishlist/FavoriteButton';

export function CatalogGrid({
  pokemons,
  isLoading,
  error,
  activeType,
  onSelectPokemon,
}) {
  const { addPokemon } = useCart();

  function capture(event, pokemon) {
    event.stopPropagation();
    addPokemon(pokemon);
    toast.success(`${formatName(pokemon.name)} adicionado ao carrinho!`);
  }

  if (isLoading) {
    return <Spinner color={activeType.color} />;
  }

  if (error) {
    return (
      <div className="mt-8 bg-white/90 border border-rose-200 rounded-2xl p-8 text-center shadow-xs">
        <p className="text-sm font-semibold text-rose-600">{error}</p>
      </div>
    );
  }

  if (pokemons.length === 0) {
    return (
      <div className="mt-8 bg-white/90 border border-slate-200 rounded-2xl p-10 text-center shadow-xs">
        <p className="text-base font-semibold text-slate-700">
          Nenhum Pokémon encontrado.
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Tente buscar outro nome ou selecione outro tipo acima.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Vitrine de Pokémon"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-5"
    >
      {pokemons.map((pokemon) => (
        <article
          key={pokemon.id}
          onClick={() => onSelectPokemon(pokemon)}
          className="group bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 p-3 flex flex-col cursor-pointer"
        >
          {/* Image Box */}
          <div
            className="relative rounded-xl h-36 sm:h-40 flex items-center justify-center overflow-hidden p-3"
            style={{ background: activeType.cardBg }}
          >
            <span
              style={{ backgroundColor: activeType.color }}
              className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white shadow-2xs"
            >
              <img
                src={activeType.iconSrc}
                alt=""
                className="w-2.5 h-2.5 object-contain brightness-0 invert"
              />
              {activeType.label}
            </span>

            <FavoriteButton
              pokemon={pokemon}
              className="absolute top-2 right-2 z-10"
            />

            <img
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-200 mt-3"
              src={pokemon.image}
              alt={formatName(pokemon.name)}
              loading="lazy"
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

          {/* Title & Price */}
          <div className="mt-3 px-0.5 flex-1">
            <div className="flex items-baseline justify-between gap-1.5">
              <h2 className="font-bold text-slate-900 text-sm truncate">
                {formatName(pokemon.name)}
              </h2>
              <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                {formatPokedexNumber(pokemon.id)}
              </span>
            </div>

            <p className="text-base font-extrabold text-slate-900 mt-0.5">
              {formatCurrency(pokemon.price)}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-3 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={(event) => capture(event, pokemon)}
              style={{ backgroundColor: activeType.color }}
              className="w-full py-2 px-3 rounded-lg text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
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
              onClick={(event) => {
                event.stopPropagation();
                onSelectPokemon(pokemon);
              }}
              className="w-full py-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Ver Detalhes
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
