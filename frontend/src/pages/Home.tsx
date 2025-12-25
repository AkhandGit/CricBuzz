import React, { useEffect, useState } from 'react';
import { matchApi } from '../services/api';
import type { Match } from '../types';
import MatchCard from '../components/MatchCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const Home: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchMatches = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await matchApi.getCurrentMatches();
      setMatches(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch matches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const liveMatches = matches.filter(m => m.matchStarted && !m.matchEnded);
  const upcomingMatches = matches.filter(m => !m.matchStarted);
  const completedMatches = matches.filter(m => m.matchEnded);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchMatches} />;
  if (matches.length === 0) return <EmptyState message="No matches available at the moment. Check back later!" />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">CricBUZZ</h1>

      {liveMatches.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></span>
            <h2 className="text-2xl font-bold text-gray-800">Live Matches</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveMatches.map((match) => (
              <MatchCard key={match.matchId} match={match} />
            ))}
          </div>
        </section>
      )}

      {upcomingMatches.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming Matches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.map((match) => (
              <MatchCard key={match.matchId} match={match} />
            ))}
          </div>
        </section>
      )}

      {completedMatches.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recently Completed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedMatches.map((match) => (
              <MatchCard key={match.matchId} match={match} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;