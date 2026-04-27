import { PokemonDetails, PokemonListResponse } from '../utils/types';

const API_BASE = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (limit: number, offset = 0): Promise<PokemonListResponse> => {
  const response = await fetch(`${API_BASE}/pokemon?limit=${limit}&offset=${offset}`);

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon list');
  }

  return response.json();
};

export const fetchPokemonDetails = async (nameOrId: string): Promise<PokemonDetails> => {
  const response = await fetch(`${API_BASE}/pokemon/${nameOrId}`);

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon details');
  }

  return response.json();
};
