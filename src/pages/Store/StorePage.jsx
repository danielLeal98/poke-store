import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { CartDrawer } from '../../features/cart/CartDrawer';
import { CatalogGrid } from '../../features/catalog/CatalogGrid';
import { PokemonDetailsModal } from '../../features/catalog/PokemonDetailsModal';
import { WishlistDrawer } from '../../features/wishlist/WishlistDrawer';
import { TypeFilterBar } from '../../features/catalog/TypeFilterBar';
import { useCatalog } from '../../features/catalog/useCatalog';
import {
  DEFAULT_TYPE_SLUG,
  findPokemonType,
} from '../../shared/constants/pokemonTypes';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';

export function StorePage() {
  const { type: slug } = useParams();
  const resolvedSlug = slug || DEFAULT_TYPE_SLUG;
  const activeType = findPokemonType(resolvedSlug);

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('pokedex');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const { pokemons, isLoading, error } = useCatalog(activeType);

  useDocumentTitle(
    activeType ? `PokéStore | ${activeType.label}` : 'PokéStore'
  );

  useEffect(() => {
    setQuery('');
    setSelectedPokemon(null);
  }, [resolvedSlug]);

  const visiblePokemons = useMemo(() => {
    const term = query.trim().toLowerCase().replace('#', '');
    const filtered = term
      ? pokemons.filter(
          (pokemon) =>
            pokemon.name.toLowerCase().includes(term) ||
            String(pokemon.id).padStart(4, '0').includes(term) ||
            String(pokemon.id).includes(term)
        )
      : pokemons;

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(a.id) - Number(b.id));
    }
    return sorted;
  }, [pokemons, query, sortBy]);

  if (!activeType) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeType={activeType} query={query} onSearch={setQuery} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <TypeFilterBar
          activeType={activeType}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={!isLoading && !error ? visiblePokemons.length : undefined}
        />

        <CatalogGrid
          pokemons={visiblePokemons}
          isLoading={isLoading}
          error={error}
          activeType={activeType}
          onSelectPokemon={setSelectedPokemon}
        />
      </main>

      <PokemonDetailsModal
        pokemon={selectedPokemon}
        activeType={activeType}
        onClose={() => setSelectedPokemon(null)}
      />

      <CartDrawer accent={activeType.color} />
      <WishlistDrawer accent={activeType.color} />
      <Footer />
    </div>
  );
}
