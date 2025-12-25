import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamApi } from '../services/api';
import type { TeamInfo } from '../types';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const Teams: React.FC = () => {
  const [teams, setTeams] = useState<TeamInfo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchTeams = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await teamApi.getAllTeams();
      setTeams(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchTeams} />;
  if (teams.length === 0) return <EmptyState message="No teams available at the moment." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Cricket Teams</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {teams.map((team) => (
          <Link
            key={team.shortname}
            to={`/team/${team.shortname}`}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 cursor-pointer border border-gray-200 text-center"
          >
            
            {team.img && (
              <div className="flex justify-center mb-4">
                <img
                  src={team.img}
                  alt={team.name}
                  className="w-20 h-20 object-contain"
                />
              </div>
            )}

            
            <h2 className="text-xl font-bold text-gray-800 mb-2">{team.name}</h2>

            
            <p className="text-gray-600 font-semibold">{team.shortname}</p>

            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <span className="text-primary hover:text-blue-700 font-semibold">
                View Details →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Teams;