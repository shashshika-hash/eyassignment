import { useQuery } from '@tanstack/react-query';
import { rickMortyApi } from '../api/rickMortyApi';

export const useCharacters = (page: number = 1, filters?: Record<string, string>) => {
  return useQuery({
    queryKey: ['characters', page, filters],
    queryFn: () => rickMortyApi.getCharacters(page, filters),
    staleTime: 5 * 60 * 1000, 
    gcTime: 10 * 60 * 1000, 
  });
};

export const useCharacter = (id: number) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => rickMortyApi.getCharacter(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};