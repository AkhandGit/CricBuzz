import React from 'react';
import { Link } from 'react-router-dom';
import type { Match } from '../types';

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  // Determine match status color
  const getStatusColor = () => {
    if (match.matchEnded) return 'bg-gray-100 text-gray-700';
    if (match.matchStarted) return 'bg-green-100 text-green-700';
    return 'bg-blue-100 text-blue-700';
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    
    <Link to={`/match/${match.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-4 cursor-pointer border border-gray-200">
        {/* Match Type Badge */}
        <div className="flex justify-between items-start mb-3">
          <span className="px-3 py-1 bg-primary text-white text-xs rounded-full uppercase font-semibold">
            {match.matchType}
          </span>
          <span className={`px-3 py-1 text-xs rounded-full font-semibold ${getStatusColor()}`}>
            {match.matchStarted && !match.matchEnded ? '● LIVE' : match.matchEnded ? 'Ended' : 'Upcoming'}
          </span>
        </div>

        {/* Match Name */}
        <h3 className="font-bold text-lg mb-2 text-gray-800">{match.name}</h3>

        {/* Teams */}
        <div className="space-y-2 mb-3">
          {match.teamInfo && match.teamInfo.length >= 2 ? (
            <>
              {match.teamInfo.slice(0, 2).map((team, index) => {
                const teamScore = match.score?.find(
                  s => s.inning && team.name && s.inning.toLowerCase().includes(team.name.toLowerCase())
                );

                return (
                  <div key={index} className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-700">{team.shortname || team.name}</span>
                    </div>
                    {teamScore && (
                      <span className="text-gray-700 font-semibold">
                        {teamScore.r}/{teamScore.w} ({teamScore.o})
                      </span>
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <p className="text-gray-600">{match.teams?.join(' vs ')}</p>
          )}
        </div>

        {/* Status */}
        <div className="pt-3 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-1">{match.status}</p>
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span>📍 {match.venue}</span>
            <span>📅 {formatDate(match.date)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MatchCard;
