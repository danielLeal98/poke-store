import { useEffect, useState } from 'react';
import { getCatalogByType } from '../../services/pokeapi';

export function useCatalog(type) {
  const [pokemons, setPokemons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!type) {
      setPokemons([]);
      setIsLoading(false);
      return undefined;
    }

    let active = true;
    setIsLoading(true);
    setError('');

    getCatalogByType(type)
      .then((catalog) => {
        if (active) setPokemons(catalog);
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
  }, [type]);

  return { pokemons, isLoading, error };
}
