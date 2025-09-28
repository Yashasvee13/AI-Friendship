import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';

const BOOST_OPTIONS = [
  { id: 1, messages: 20, price: 1.99 },
  { id: 2, messages: 50, price: 3.99 },
  { id: 3, messages: 100, price: 6.99 },
];

const PaymentBoostModal = () => {
  const { showPaymentBoostModal, setShowPaymentBoostModal } = useChat();
  const { usage } = useAuth();

  if (!showPaymentBoostModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-10 text-center">
        <h2 className="text-2xl font-bold mb-2 text-pink-600">Need More Messages?</h2>
        <div className="mb-4">
          <p className="font-semibold mb-2">You've sent {usage.dailyMessagesUsed}/{usage.dailyMessageLimit} messages today.</p>
          <p className="text-gray-500">Buy a boost to keep talking—or upgrade to Premium for unlimited messages!</p>
        </div>
        <div className="flex flex-col gap-3 mb-6">
          {BOOST_OPTIONS.map(option => (
            <button
              key={option.id}
              className="btn-primary w-full py-3 flex items-center justify-between"
              // Add your payment/boost logic here
            >
              <span>{option.messages} messages</span>
              <span className="ml-4 font-bold">${option.price.toFixed(2)}</span>
            </button>
          ))}
        </div>
        <button
          className="btn-outline w-full py-3 mb-4"
          onClick={() => window.location.href = "/app/subscription"}
        >
          Upgrade to Premium
        </button>
        <button
          className="mt-2 text-xs text-gray-400 hover:underline"
          onClick={() => setShowPaymentBoostModal(false)}
        >
          Maybe later
        </button>
      </div>
    </div>
  );
};

export default PaymentBoostModal;
