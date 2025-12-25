import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { teamApi } from '../services/api';
import type { TeamDetails as TeamDetailsType } from '../types';
import MatchCard from '../components/MatchCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const TeamDetails: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [teamData, setTeamData] = useState<TeamDetailsType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchTeamDetails = async () => {
    if (!name) return;
    try {
      setLoading(true);
      setError('');
      const response = await teamApi.getTeamDetails(name);
      setTeamData(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch team details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamDetails();
  }, [name]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchTeamDetails} />;
  if (!teamData) return <ErrorMessage message="Team not found" />;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link to="/teams" className="inline-flex items-center text-primary hover:text-blue-700 mb-6">
        <span className="mr-2">←</span> Back to Teams
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-center space-x-6">
          {/* Team Image */}
          {teamData.teamInfo.img && (
            <img
              src={teamData.teamInfo.img}
              alt={teamData.teamInfo.name}
              className="w-24 h-24 object-contain"
            />
          )}

          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {teamData.teamInfo.name}
            </h1>
            <p className="text-xl text-gray-600 font-semibold">
              {teamData.teamInfo.shortname}
            </p>
          </div>
        </div>
      </div>

      
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Recent Matches {teamData.recentMatches.length > 0 && `(${teamData.recentMatches.length})`}
        </h2>

        {teamData.recentMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamData.recentMatches.map((match) => (
              <MatchCard key={match.matchId} match={match} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">
              No recent matches available for this team.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamDetails;