import { useNavigate } from 'react-router-dom';
import { POKEMON_TYPES } from '../../shared/constants/pokemonTypes';

export function TypeFilterBar({ activeType, sortBy, onSortChange, totalCount }) {
  const navigate = useNavigate();

  return (
    <section
      aria-label="Filtro por tipo de Pokémon"
      className="bg-[#eef3f8]/95 border border-white rounded-2xl shadow-sm p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <h1 className="text-sm font-bold text-slate-800 tracking-tight">
            Filtro por Tipo
          </h1>
          {typeof totalCount === 'number' && (
            <span className="text-xs font-medium text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
              {totalCount} encontrados
            </span>
          )}
        </div>

        <label className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200/90 shadow-2xs cursor-pointer">
          <svg
            className="w-3.5 h-3.5 text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4h18M6 12h12M10 20h4"
            />
          </svg>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="bg-transparent text-slate-700 text-xs font-semibold focus:outline-none cursor-pointer"
            aria-label="Ordenar Pokémon"
          >
            <option value="pokedex">Ordenar: Pokédex</option>
            <option value="price-asc">Menor Preço</option>
            <option value="price-desc">Maior Preço</option>
            <option value="name-asc">Nome (A-Z)</option>
          </select>
        </label>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {POKEMON_TYPES.map((type) => {
          const isSelected = activeType?.slug === type.slug;
          return (
            <button
              key={type.slug}
              type="button"
              onClick={() => navigate(`/${type.slug}`)}
              style={{ backgroundColor: type.color }}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white transition-all cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-slate-800 shadow-md scale-[1.03]'
                  : 'opacity-90 hover:opacity-100 hover:shadow-sm'
              }`}
              aria-pressed={isSelected}
            >
              <span className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                <img
                  src={type.iconSrc}
                  alt=""
                  className="w-2.5 h-2.5 object-contain brightness-0 invert"
                />
              </span>
              <span>{type.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
