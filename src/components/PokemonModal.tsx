import Modal from './Modal';
import { PokemonDetails } from '../utils/types';
import { capitalize, getTypeColor } from '../utils/format';

type Props = {
  pokemon: PokemonDetails | null;
  open: boolean;
  loading: boolean;
  error: string | null;
  onClose: () => void;
};

const PokemonModal = ({ pokemon, open, loading, error, onClose }: Props) => {
  const stats = pokemon?.stats ?? [];
  const maxStat = 160;

  return (
    <Modal open={open} title={pokemon ? capitalize(pokemon.name) : 'Pokemon details'} onClose={onClose}>
      {loading && <p>Loading details…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && pokemon && (
        <div className="modal-card">
          <div className="modal-image-panel">
            <img src={pokemon.sprites.front_default ?? ''} alt={capitalize(pokemon.name)} />
            <div className="modal-type-list">
              {pokemon.types.map((item) => (
                <span key={item.type.name} className="type-badge" style={{ backgroundColor: getTypeColor(item.type.name) }}>
                  {capitalize(item.type.name)}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-details-panel">
            <div className="modal-section">
              <h3>Stats</h3>
              <div className="modal-stats">
                {stats.map((item) => (
                  <div className="stat-row" key={item.stat.name}>
                    <div className="stat-meta">
                      <span>{capitalize(item.stat.name)}</span>
                      <strong>{item.base_stat}</strong>
                    </div>
                    <div className="stat-bar">
                      <div className="stat-fill" style={{ width: `${Math.min((item.base_stat / maxStat) * 100, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <h3>Abilities</h3>
              <ul className="ability-list">
                {pokemon.abilities.map((item) => (
                  <li key={item.ability.name}>{capitalize(item.ability.name)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default PokemonModal;
