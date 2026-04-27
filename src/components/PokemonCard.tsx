import { KeyboardEvent, MouseEvent, useEffect, useState } from 'react';
import { PokemonSummary } from '../utils/types';
import { capitalize, getPokemonIdFromUrl, getPokemonImage, getTypeColor } from '../utils/format';
import { fetchPokemonDetails } from '../services/pokemonApi';

type Props = {
  pokemon: PokemonSummary;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelect: () => void;
};

const PokemonCard = ({ pokemon, isFavorite, onToggleFavorite, onSelect }: Props) => {
  const id = getPokemonIdFromUrl(pokemon.url);
  const [types, setTypes] = useState<string[]>([]);

  useEffect(() => {
    let active = true;

    fetchPokemonDetails(pokemon.name)
      .then((details) => {
        if (active) {
          setTypes(details.types.map((item) => item.type.name));
        }
      })
      .catch(() => {
        if (active) {
          setTypes([]);
        }
      });

    return () => {
      active = false;
    };
  }, [pokemon.name]);

  const handleFavoriteClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggleFavorite();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <article className="card card--interactive" onClick={onSelect} onKeyDown={handleKeyDown} role="button" tabIndex={0}>
      <button
        className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
        type="button"
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        ❤
      </button>
      <div className="card-top">
        <img src={getPokemonImage(id)} alt={capitalize(pokemon.name)} />
        <div className="type-badges">
          {types.map((type) => (
            <span key={type} className="type-badge" style={{ backgroundColor: getTypeColor(type) }}>
              {capitalize(type)}
            </span>
          ))}
        </div>
      </div>
      <div className="card-body">
        <h2>{capitalize(pokemon.name)}</h2>
        <p>#{id}</p>
      </div>
    </article>
  );
};

export default PokemonCard;
