import { useCallback, useMemo, useState } from 'react';
import PokemonCard from '../components/PokemonCard';
import PokemonModal from '../components/PokemonModal';
import SearchBar from '../components/SearchBar';
import useLocalStorage from '../hooks/useLocalStorage';
import usePokemon from '../hooks/usePokemon';
import { fetchPokemonDetails } from '../services/pokemonApi';
import { PokemonDetails, PokemonSummary } from '../utils/types';
import { getPokemonIdFromUrl } from '../utils/format';

const PAGE_LIMIT = 20;

const PokemonList = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const offset = (page - 1) * PAGE_LIMIT;
  const { pokemon, loading, error, count } = usePokemon(PAGE_LIMIT, offset);
  const [favorites, setFavorites] = useLocalStorage<string[]>('pokedex-favorites', []);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null);
  const [selectedLoading, setSelectedLoading] = useState(false);
  const [selectedError, setSelectedError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
  const filteredPokemon = useMemo(
    () => pokemon.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase())),
    [pokemon, search]
  );

  const totalPages = useMemo(() => Math.max(1, Math.ceil(count / PAGE_LIMIT)), [count]);
  const isFirstPage = page === 1;
  const isLastPage = page >= totalPages;

  const toggleFavorite = useCallback(
    (pokemonId: string) => {
      setFavorites((current) =>
        current.includes(pokemonId) ? current.filter((favorite) => favorite !== pokemonId) : [...current, pokemonId]
      );
    },
    [setFavorites]
  );

  const handleSelect = useCallback(async (item: PokemonSummary) => {
    setIsModalOpen(true);
    setSelectedLoading(true);
    setSelectedError(null);

    try {
      const details = await fetchPokemonDetails(item.name);
      setSelectedPokemon(details);
    } catch (err) {
      setSelectedError(err instanceof Error ? err.message : 'Unable to load Pokémon details');
      setSelectedPokemon(null);
    } finally {
      setSelectedLoading(false);
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
    setSelectedError(null);
  }, []);

  const handlePrevious = useCallback(() => {
    setPage((current) => Math.max(current - 1, 1));
  }, []);

  const handleNext = useCallback(() => {
    setPage((current) => Math.min(current + 1, totalPages));
  }, [totalPages]);

  return (
    <main className="page page--pokemon-list">
      <section className="hero">
        <h1>Pokedex</h1>
        <p>Explore Pokémon using paginated results from PokéAPI.</p>
      </section>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <div className="pagination">
          <button type="button" className="pagination-button" onClick={handlePrevious} disabled={isFirstPage || loading}>
            Previous
          </button>
          <span className="pagination-label">
            Page {page} of {totalPages}
          </span>
          <button type="button" className="pagination-button" onClick={handleNext} disabled={isLastPage || loading}>
            Next
          </button>
        </div>
      </div>

      {loading && <p>Loading Pokémon…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filteredPokemon.length === 0 && <p>No Pokémon found.</p>}

      <div className="grid">
        {filteredPokemon.map((item) => {
          const id = getPokemonIdFromUrl(item.url);

          return (
            <PokemonCard
              key={item.name}
              pokemon={item}
              isFavorite={favoriteSet.has(id)}
              onToggleFavorite={() => toggleFavorite(id)}
              onSelect={() => handleSelect(item)}
            />
          );
        })}
      </div>

      <PokemonModal
        open={isModalOpen}
        pokemon={selectedPokemon}
        loading={selectedLoading}
        error={selectedError}
        onClose={handleCloseModal}
      />
    </main>
  );
};

export default PokemonList;
