
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { matchApi } from '../services/api';
import type{ Match } from '../types';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const MatchDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchMatchDetails = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError('');
      const response = await matchApi.getMatchDetails(id);
      setMatch(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch match details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('Fetching match ID:', id);
    fetchMatchDetails();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchMatchDetails} />;
  if (!match) return <ErrorMessage message="Match not found" />;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center text-primary hover:text-blue-700 mb-6">
        <span className="mr-2">←</span> Back to Matches
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="px-3 py-1 bg-primary text-white text-sm rounded-full uppercase font-semibold">
              {match.matchType}
            </span>
            {match.seriesName && (
              <p className="text-gray-600 mt-2">{match.seriesName}</p>
            )}
          </div>
          <span className={`px-4 py-2 rounded-lg font-semibold ${
            match.matchStarted && !match.matchEnded
              ? 'bg-green-100 text-green-700'
              : match.matchEnded
              ? 'bg-gray-100 text-gray-700'
              : 'bg-blue-100 text-blue-700'
          }`}>
            {match.matchStarted && !match.matchEnded ? '● LIVE' : match.matchEnded ? 'Match Ended' : 'Upcoming'}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-4">{match.name}</h1>

        <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
          <div className="flex items-center">
            <span className="mr-2">📍</span>
            <span>{match.venue}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2">📅</span>
            <span>{formatDate(match.dateTimeGMT)}</span>
          </div>
        </div>

        {/* Match Status */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-lg font-semibold text-gray-800">{match.status}</p>
        </div>
      </div>

      {match.score && match.score.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Scorecard</h2>
          <div className="space-y-4">
            {match.score.map((score, index) => (
              <div key={index} className="border-l-4 border-primary pl-4 py-2">
                <h3 className="font-semibold text-lg text-gray-800">{score.inning}</h3>
                <div className="flex items-center space-x-6 mt-2">
                  <div>
                    <span className="text-gray-600">Runs: </span>
                    <span className="font-bold text-2xl text-primary">{score.r}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Wickets: </span>
                    <span className="font-bold text-2xl text-red-600">{score.w}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Overs: </span>
                    <span className="font-bold text-xl">{score.o}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      
      {match.teamInfo && match.teamInfo.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {match.teamInfo.map((team, index) => (
              <Link
                key={index}
                to={`/team/${team.shortname}`}
                className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition cursor-pointer"
              >
                {team.img && (
                  <img src={team.img} alt={team.name} className="w-16 h-16 object-contain" />
                )}
                <div>
                  <h3 className="font-bold text-lg">{team.name}</h3>
                  <p className="text-gray-600">{team.shortname}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchDetails;