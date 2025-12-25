import React from 'react';

interface EmptyStateProps {
  message: string;
  icon?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, icon = '🏏' }) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md p-6">
        <div className="text-6xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No Data Available
        </h3>
        <p className="text-gray-500">{message}</p>
      </div>
    </div>
  );
};

export default EmptyState;