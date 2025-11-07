import React from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { RefreshCw } from 'lucide-react';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterTable } from '../components/CharacterTable';
import { Pagination } from '../components/Pagination';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export const CharactersIndex: React.FC = () => {
  const navigate = useNavigate();
  const search = useSearch({ from: '/' });
  const currentPage = search.page || 1;

  const { data, isLoading, error, refetch, isFetching } = useCharacters(currentPage);
  console.log('Characters data:', data);

  const handlePageChange = (page: number) => {
    navigate({ 
      to: '/',
      search: { page },
      replace: true,
    });
  };

  const handleRefresh = () => {
    refetch();
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Failed to load characters'}
        onRetry={handleRefresh}
      />
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Characters</h1>
       
        </div>
        <button
          onClick={handleRefresh}
          disabled={isFetching}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <CharacterTable characters={data.results} />
         <p className="text-gray-600 mt-1">
            Showing {data.results.length} of {data.info.count} characters
          </p>

      <Pagination
        page={currentPage}
        pages={data.info.pages}
        onChange={handlePageChange}
        className="mt-6"
      />
    </div>
  );
};