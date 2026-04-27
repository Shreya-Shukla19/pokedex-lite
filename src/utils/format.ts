export const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const getPokemonIdFromUrl = (url: string) => {
  const segments = url.split('/').filter(Boolean);
  return segments[segments.length - 1] ?? '0';
};

export const getPokemonImage = (id: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

const typeColorMap: Record<string, string> = {
  grass: '#4caf50',
  fire: '#f97316',
  water: '#0ea5e9',
  electric: '#facc15',
  psychic: '#ec4899',
  ice: '#38bdf8',
  dragon: '#7c3aed',
  dark: '#334155',
  fairy: '#f9a8d4',
  ghost: '#6366f1',
  normal: '#a3a3a3',
  fighting: '#ef4444',
  flying: '#60a5fa',
  poison: '#8b5cf6',
  ground: '#eab308',
  rock: '#a8a29e',
  bug: '#84cc16',
  steel: '#94a3b8',
};

export const getTypeColor = (type: string) => typeColorMap[type] ?? '#64748b';
