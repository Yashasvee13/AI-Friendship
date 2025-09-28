import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';

const DailyLimitModal = () => {
  const { showDailyLimitModal, setShowDailyLimitModal } = useChat();
  const { usage } = useAuth();

  if (!showDailyLimitModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-10 text-center">
        <h2 className="text-2xl font-bold mb-4 text-red-600">Daily Limit Reached</h2>
        <div className="mb-5">
          <p className="mb-2 text-lg font-semibold">You've used all your daily messages!</p>
          <p className="text-gray-600">Upgrade to Premium for unlimited conversations, or purchase a message boost to keep chatting today.</p>
          <div className="my-4 text-orange-500 text-lg font-bold">
            {usage.dailyMessagesUsed}/{usage.dailyMessageLimit} messages
          </div>
        </div>
        <button
          className="btn-primary w-full py-3 mb-4"
          onClick={() => window.location.href = "/app/subscription"}
        >
          Upgrade to Premium
        </button>
        <button
          className="btn-outline w-full py-3 mb-4"
          onClick={() => window.location.href = "/app/boost"}
        >
          Buy More Messages
        </button>
        <button
          className="mt-2 text-xs text-gray-400 hover:underline"
          onClick={() => setShowDailyLimitModal(false)}
        >
          Maybe later
        </button>
      </div>
    </div>
  );
};

export default DailyLimitModal;
