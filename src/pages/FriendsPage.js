import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const FriendsPage = () => {
  const { api } = useAuth();
  const navigate = useNavigate();
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFriends = async () => {
      setLoading(true);
      try {
        const res = await api.get('/api/friends');
        setFriends(res.data);
      } catch {
        setFriends([]);
      }
      setLoading(false);
    };
    fetchFriends();
  }, [api]);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Your AI Friends</h2>
      {loading ? (
        <p className="text-gray-600">Loading friends...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {friends.map(friend => (
            <div key={friend.id} className="friend-card cursor-pointer" onClick={() => navigate(`/app/chat/${friend.id}`)}>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-2xl">{friend.avatar}</div>
                <div>
                  <div className="font-semibold text-lg text-gray-900">{friend.name}</div>
                  <div className="text-sm text-gray-500 capitalize">{friend.personality_type}</div>
                </div>
              </div>
              <div className="text-gray-700">{friend.traits?.join(", ")}</div>
              <div className="mt-2 text-sm text-gray-400">{friend.knowledge_base}</div>
            </div>
          ))}
          {friends.length === 0 && (
            <div className="text-gray-500 italic col-span-2 text-center">No AI friends yet. Create one!</div>
          )}
        </div>
      )}
    </div>
  );
};

export default FriendsPage;
