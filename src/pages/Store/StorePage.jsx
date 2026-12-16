import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { CartDrawer } from '../../features/cart/CartDrawer';
import { CatalogGrid } from '../../features/catalog/CatalogGrid';
import { useCatalog } from '../../features/catalog/useCatalog';
import { findPokemonType } from '../../shared/constants/pokemonTypes';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';

export function StorePage() {
  const { type: slug } = useParams();
  const type = findPokemonType(slug);
  const [query, setQuery] = useState('');
  const { pokemons, isLoading, error } = useCatalog(type);

  useDocumentTitle(type ? `PokeStore ${type.label}` : 'PokeStore');

  useEffect(() => {
    setQuery('');
  }, [slug]);

  const visiblePokemons = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return pokemons;
    return pokemons.filter((pokemon) => pokemon.name.includes(term));
  }, [pokemons, query]);

  if (!type) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <Header type={type} query={query} onSearch={setQuery} />
      <CatalogGrid
        pokemons={visiblePokemons}
        isLoading={isLoading}
        error={error}
        accent={type.accent}
        accentValue={type.accent}
      />
      <CartDrawer accent={type.accent} />
      <Footer type={type} />
    </>
  );
}
