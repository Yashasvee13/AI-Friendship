import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const CommunityPage = () => {
  const { api } = useAuth();
  const [personalities, setPersonalities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPersonalities = async () => {
      setLoading(true);
      try {
        const res = await api.get('/api/community/personalities', {
          params: { search }
        });
        setPersonalities(res.data);
      } catch {
        setPersonalities([]);
      }
      setLoading(false);
    };
    fetchPersonalities();
  }, [api, search]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-2xl font-bold mb-3 text-gray-900">Community Personalities</h2>
      <div className="mb-4">
        <input
          className="px-4 py-2 rounded-lg border border-gray-200 w-full"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search personalities, traits, etc..."
        />
      </div>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {personalities.map(personality => (
            <div key={personality.id} className="friend-card">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-2xl">
                  {personality.avatar}
                </div>
                <div>
                  <div className="font-semibold text-lg text-gray-900">{personality.name}</div>
                  <div className="text-sm text-gray-500 capitalize">{personality.personality_type}</div>
                </div>
              </div>
              <div className="text-gray-700">{personality.traits?.join(", ")}</div>
              <div className="mt-2 text-sm text-gray-400">{personality.description}</div>
              <div className="mt-2 flex items-center space-x-2">
                <span className="text-yellow-500">{personality.rating}★</span>
                <span className="text-xs text-gray-500">{personality.downloads} downloads</span>
                <span className="text-xs text-gray-400 italic">{personality.creator}</span>
              </div>
            </div>
          ))}
          {personalities.length === 0 && <div className="text-gray-400 italic col-span-2 text-center">No matches found.</div>}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
