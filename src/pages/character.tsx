import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft, MapPin, Calendar, Users } from 'lucide-react';
import { useCharacter } from '../hooks/useCharacters';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

 const CharacterPage = () => {
  const params = useParams({ from: '/character/$id' });
  const charId = parseInt(params.id);
  const { data: charData, isLoading, error, refetch } = useCharacter(charId);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Failed to load character'}
        onRetry={() => refetch()}
      />
    );
  }

  if (!charData) {
    return null;
  }

  const statusStyles = {
    Alive: 'bg-green-100 text-green-800 border-green-200',
    Dead: 'bg-red-100 text-red-800 border-red-200',
    unknown: 'bg-gray-100 text-gray-800 border-gray-200',
  };

   const handleBack = (e: React.MouseEvent) => {
   e.preventDefault();
   console.log("Back button clicked",window);
   if (window.history.length > 1) {
     window.history.back();
  } else {
     window.location.href = '/';
  }
 };

  return (
    <div className="max-w-4xl mx-auto">
     
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Characters</span>
      </button>

    
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:flex-shrink-0">
            <img
              className="h-64 w-full object-cover md:h-full md:w-64"
              src={charData.image}
              alt={charData.name}
            />
          </div>
          <div className="p-8">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{charData.name}</h1>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium border ${
                  statusStyles[charData.status]
                }`}
              >
                {charData.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Species
                  </h3>
                  <p className="text-lg text-gray-900">{charData.species}</p>
                </div>

                {charData.type && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                      Type
                    </h3>
                    <p className="text-lg text-gray-900">{charData.type}</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Gender
                  </h3>
                  <p className="text-lg text-gray-900">{charData.gender}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Origin
                  </h3>
                  <p className="text-lg text-gray-900">{charData.origin.name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Last Known Location
                  </h3>
                  <p className="text-lg text-gray-900">{charData.location.name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Created
                  </h3>
                  <p className="text-lg text-gray-900">
                    {new Date(charData.created).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-8 py-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Episodes ({charData.episode.length})</h3>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {charData.episode.map((episode) => (
              <li key={episode}>
                <Link
                  to={episode}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {episode} 
                </Link>
              </li>
            ))}
          </ul>
          </div>
      
      </div>
    </div>
  );
};

export default CharacterPage;