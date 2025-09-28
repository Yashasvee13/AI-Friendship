import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};

export const ChatProvider = ({ children }) => {
  const { user, usage, updateUsage, canSendMessage, isApproachingDailyLimit } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDailyLimitModal, setShowDailyLimitModal] = useState(false);
  const [showPaymentBoostModal, setShowPaymentBoostModal] = useState(false);

  // Simulate AI "tired" responses:
  const getTiredResponse = (aiName, usagePercentage) => {
    if (usagePercentage >= 90) {
      return ["I'm feeling quite tired today... 😴 Maybe we can continue our conversation tomorrow?"];
    }
    return ["I'm starting to feel a bit tired... 😅 We're chatting so much today!"];
  };

  // (You would expand with chat logic; stub for demo)

  const value = {
    conversations,
    activeConversation,
    messages,
    loading,
    showDailyLimitModal,
    showPaymentBoostModal,
    setShowDailyLimitModal,
    setShowPaymentBoostModal,
    setActiveConversation,
    setMessages,
    // ...rest of chat methods
  };

  return (
    <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
  );
};
