import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { seriesApi, matchApi } from '../services/api';
import type { Match } from '../types';
import MatchCard from '../components/MatchCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const SeriesDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [seriesInfo, setSeriesInfo] = useState<any>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchSeriesDetails = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError('');
      
    
      const seriesResponse = await seriesApi.getSeriesDetails(id);
      setSeriesInfo(seriesResponse.data);

      const matchesResponse = await matchApi.getCurrentMatches();
      const seriesMatches = matchesResponse.data.filter(
        (match: Match) => match.seriesId === id
      );
      setMatches(seriesMatches);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch series details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeriesDetails();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchSeriesDetails} />;
  if (!seriesInfo) return <ErrorMessage message="Series not found" />;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link to="/series" className="inline-flex items-center text-primary hover:text-blue-700 mb-6">
        <span className="mr-2">←</span> Back to Series
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{seriesInfo.name}</h1>

        <div className="flex flex-wrap gap-6 text-gray-600 mb-6">
          <div className="flex items-center">
            <span className="mr-2">📅</span>
            <span>
              {formatDate(seriesInfo.startDate)} - {formatDate(seriesInfo.endDate)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {seriesInfo.test > 0 && (
            <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
              <span className="font-semibold">{seriesInfo.test}</span> Test Match{seriesInfo.test > 1 ? 'es' : ''}
            </div>
          )}
          {seriesInfo.odi > 0 && (
            <div className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg">
              <span className="font-semibold">{seriesInfo.odi}</span> ODI{seriesInfo.odi > 1 ? 's' : ''}
            </div>
          )}
          {seriesInfo.t20 > 0 && (
            <div className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg">
              <span className="font-semibold">{seriesInfo.t20}</span> T20{seriesInfo.t20 > 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Matches in this Series {matches.length > 0 && `(${matches.length})`}
        </h2>

        {matches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <MatchCard key={match.matchId} match={match} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">
              No matches available for this series yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeriesDetails;