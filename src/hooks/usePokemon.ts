import { useEffect, useState } from 'react';
import { fetchPokemonList } from '../services/pokemonApi';
import { PokemonSummary } from '../utils/types';

type UsePokemonResult = {
  pokemon: PokemonSummary[];
  loading: boolean;
  error: string | null;
  count: number;
};

const usePokemon = (limit = 20, offset = 0): UsePokemonResult => {
  const [pokemon, setPokemon] = useState<PokemonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let active = true;

    const loadPokemon = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchPokemonList(limit, offset);

        if (!active) {
          return;
        }

        setPokemon(response.results);
        setCount(response.count);
      } catch (err) {
        if (!active) {
          return;
        }

        setError(err instanceof Error ? err.message : 'Unable to load Pokémon');
        setPokemon([]);
        setCount(0);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPokemon();

    return () => {
      active = false;
    };
  }, [limit, offset]);

  return { pokemon, loading, error, count };
};

export default usePokemon;
