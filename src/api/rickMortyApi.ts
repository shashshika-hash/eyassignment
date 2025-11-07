import { ApiResponse, Character, Episode } from '../types/api';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const rickMortyApi = {
  getCharacters: async (page: number = 1, filters?: Record<string, string>): Promise<ApiResponse<Character>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      ...filters,
    });
    
    const response = await fetch(`${BASE_URL}/character?${params}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch characters: ${response.status}`);
    }
    
    return response.json();
  },

  getCharacter: async (id: number): Promise<Character> => {
    const response = await fetch(`${BASE_URL}/character/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch character: ${response.status}`);
    }
    
    return response.json();
  },

  getEpisodes: async (urls: string[]): Promise<Episode[]> => {
    if (urls.length === 0) return [];
    
    const ids = urls.map(url => url.split('/').pop()).join(',');
    const response = await fetch(`${BASE_URL}/episode/${ids}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch episodes: ${response.status}`);
    }
    
    const data = await response.json();
    return Array.isArray(data) ? data : [data];
  },
};