// src/pages/NotFound.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="text-center max-w-md px-6">
        
        <div className="text-9xl mb-4">🏏</div>
        
        
        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        
       
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Page Not Found
        </h2>
        
        <p className="text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        
        
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;