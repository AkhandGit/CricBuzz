import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { seriesApi } from '../services/api';
import type { Series as SeriesType } from '../types';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const Series: React.FC = () => {
  const [series, setSeries] = useState<SeriesType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchSeries = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await seriesApi.getAllSeries();
      setSeries(response.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch series');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeries();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOngoing = (startDate: string, endDate: string) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    return now >= start && now <= end;
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={fetchSeries} />;
  if (series.length === 0) return <EmptyState message="No series available at the moment." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Cricket Series</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {series.map((s) => (
          <Link
            key={s.seriesId}
            to={`/series/${s.seriesId}`}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 cursor-pointer border border-gray-200"
          >
            {/* Series Status Badge */}
            {isOngoing(s.startDate, s.endDate) && (
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold mb-3">
                ● Ongoing
              </span>
            )}

            <h2 className="text-xl font-bold text-gray-800 mb-3">{s.name}</h2>

            <div className="flex items-center text-gray-600 mb-4">
              <span className="mr-2">📅</span>
              <span>
                {formatDate(s.startDate)} - {formatDate(s.endDate)}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {s.test > 0 && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                  {s.test} Test{s.test > 1 ? 's' : ''}
                </span>
              )}
              {s.odi > 0 && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                  {s.odi} ODI{s.odi > 1 ? 's' : ''}
                </span>
              )}
              {s.t20 > 0 && (
                <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
                  {s.t20} T20{s.t20 > 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-gray-600">
                <span className="font-semibold">{s.matches}</span> Total Matches
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Series;