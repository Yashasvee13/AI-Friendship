import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/ChatContext';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, usage, api, getDailyUsagePercentage } = useAuth();
  const { setShowPaymentBoostModal } = useChat();
  const [aiFriends, setAiFriends] = useState([]);
  const [loadingFriends, setLoadingFriends] = useState(false);

  useEffect(() => {
    const fetchFriends = async () => {
      setLoadingFriends(true);
      try {
        const res = await api.get('/api/friends');
        setAiFriends(res.data);
      } catch (e) {
        setAiFriends([]);
      }
      setLoadingFriends(false);
    };
    fetchFriends();
  }, [api]);

  const usagePercentage = getDailyUsagePercentage();

  return (
    <div className="flex-1 p-6 bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user?.username || "Friend"}!</h1>
        <div className="bg-white rounded-2xl p-6 shadow mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold mb-1 text-gray-900">Daily Usage</div>
              <div className="flex items-center space-x-2 mb-3">
                <span className={`inline-block px-3 py-1 rounded-full text-sm ${usage.isPremium ? "bg-yellow-100 text-yellow-900" : usagePercentage > 80 ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-800"}`}>
                  {usage.isPremium ? "Premium: Unlimited" : `${usage.dailyMessagesUsed}/${usage.dailyMessageLimit} messages`}
                </span>
                {!usage.isPremium && usagePercentage >= 70 && (
                  <span className="text-orange-500 font-semibold">Daily limit approaching</span>
                )}
              </div>
              {!usage.isPremium && (
                <div className="relative w-full h-3 bg-gray-100 rounded-xl mb-3">
                  <div
                    className="absolute left-0 top-0 h-3 rounded-xl"
                    style={{
                      width: `${usagePercentage}%`,
                      background: usagePercentage >= 90 ? '#FF5555' : usagePercentage >= 75 ? '#FFB758' : 'linear-gradient(90deg, #FFB758, #F19CBB)'
                    }}
                  />
                </div>
              )}
            </div>
            {!usage.isPremium && (
              <button
                className="btn-outline px-6 py-2 text-base font-semibold"
                onClick={() => setShowPaymentBoostModal(true)}
              >
                Upgrade for Unlimited
              </button>
            )}
          </div>
        </div>
        <h2 className="text-xl font-bold mb-3 text-gray-900">Your AI Friends</h2>
        {loadingFriends ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiFriends.map(friend => (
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
            {aiFriends.length === 0 && (
              <div className="text-gray-500 italic col-span-2 text-center">No AI friends yet. Create one!</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
