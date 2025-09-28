import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AnalyticsPage = () => {
  const { api } = useAuth();
  const [moodHistory, setMoodHistory] = useState([]);
  const [trend, setTrend] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const [moodsRes, trendRes] = await Promise.all([
          api.get('/api/analytics/mood/history'),
          api.get('/api/analytics/mood/trends'),
        ]);
        setMoodHistory(moodsRes.data);
        setTrend(trendRes.data);
      } catch {
        setMoodHistory([]);
        setTrend(null);
      }
      setLoading(false);
    };
    fetchAnalytics();
  }, [api]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-2xl font-bold mb-3 text-gray-900">Mood Analytics</h2>
      {loading ? (
        <p className="text-gray-500">Loading mood data...</p>
      ) : (
        <>
          {trend && (
            <div className="mb-6 p-6 bg-orange-50 rounded-2xl border border-orange-100">
              <div className="font-semibold text-gray-800 mb-2">Mood Trends (Last {trend.period})</div>
              <div>Average Mood Score: <span className="font-bold text-orange-500">{trend.average_score}</span></div>
              <div>Trend: <span className="font-bold capitalize">{trend.trend_direction}</span></div>
              <div className="mt-2">
                {trend.insights && trend.insights.map((insight, idx) => (
                  <div key={idx} className="text-sm text-orange-700 mb-1">• {insight}</div>
                ))}
              </div>
            </div>
          )}
          <h3 className="font-bold mb-3 text-lg text-orange-700">Recent Mood Log</h3>
          {moodHistory.length === 0 && <p className="text-gray-500">No mood entries recorded yet.</p>}
          <ul className="space-y-3">
            {moodHistory.map((entry) => (
              <li key={entry.id} className="p-4 bg-white rounded-lg shadow border border-gray-100 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-semibold text-gray-800">{entry.mood}</span>
                  <span className="text-xs text-gray-400">{new Date(entry.created_at).toLocaleString()}</span>
                  {entry.notes && <span className="text-gray-500 mt-1">{entry.notes}</span>}
                </div>
                <div className="ml-4 text-xl font-bold text-orange-500">{entry.mood_score ?? "--"}</div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
