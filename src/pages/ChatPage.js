import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/ChatContext';

const ChatPage = () => {
  const { friendId } = useParams();
  const navigate = useNavigate();
  const { user, usage, isApproachingDailyLimit, getDailyUsagePercentage, api } = useAuth();
  const { messages, loading, showDailyLimitModal, setShowDailyLimitModal } = useChat();
  const [input, setInput] = useState('');
  const [friend, setFriend] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Fetch AI friend info
    const fetchFriend = async () => {
      try {
        const res = await api.get(`/api/friends/${friendId}`);
        setFriend(res.data);
      } catch {
        setFriend(null);
      }
    };
    fetchFriend();
  }, [api, friendId]);

  useEffect(() => {
    // Fetch chat messages
    const fetchMessages = async () => {
      try {
        const res = await api.get(`/api/conversations/${friendId}/messages`);
        setChatMessages(res.data || []);
      } catch {
        setChatMessages([]);
      }
    };
    fetchMessages();
  }, [api, friendId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const canSendMessage = usage.isPremium || usage.dailyMessagesUsed < usage.dailyMessageLimit;

  const send = async () => {
    if (!input.trim() || !canSendMessage) return;
    // Optimistically add user message
    setChatMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender_type: 'user',
        sender_name: user.username,
        content: input,
        created_at: new Date().toISOString(),
      }
    ]);
    setInput('');
    // Send to backend
    const res = await api.post('/api/chat/send', {
      message: input,
      ai_friend_id: friend.id,
      conversation_id: chatMessages[0]?.conversation_id,
    });
    setChatMessages(prev => [
      ...prev,
      {
        id: Date.now() + 1,
        sender_type: 'ai',
        sender_name: friend.name,
        content: res.data.message,
        created_at: new Date().toISOString(),
      }
    ]);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      <div className="p-6 border-b flex items-center space-x-3">
        <button className="btn btn-outline mr-4" onClick={() => navigate("/app/dashboard")}>← Friends</button>
        {friend && (
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{friend.avatar}</span>
            <span className="font-semibold text-lg">{friend.name}</span>
            <span className="text-xs text-gray-400 capitalize">{friend.personality_type}</span>
          </div>
        )}
      </div>
      {/* Usage warning at top */}
      {!usage.isPremium && isApproachingDailyLimit() && (
        <div className="limit-warning text-center px-4 py-2 font-semibold">
          {usage.dailyMessagesUsed}/{usage.dailyMessageLimit} messages used today. AI friends get tired when limits are near.
        </div>
      )}
      {/* Limit Modal */}
      {showDailyLimitModal && (
        <div className="limit-reached text-center px-4 py-4 font-bold">
          Daily limit reached! Upgrade or come back tomorrow. 
          <button className="btn-primary ml-4" onClick={() => setShowDailyLimitModal(false)}>Close</button>
        </div>
      )}
      {/* Messages */}
      <div className="px-4 py-2 flex-1 overflow-y-auto custom-scrollbar" style={{ maxHeight: '70vh', minHeight: '350px' }}>
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.sender_type === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'} mb-3`}>
            <div className="flex items-center">
              {msg.sender_type === 'ai' && <span className="mr-2 text-2xl">{friend?.avatar}</span>}
              <span>{msg.content}</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">{msg.sender_name}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      {/* Chat input */}
      <form
        className="flex items-center gap-2 px-4 py-3 border-t bg-white"
        onSubmit={e => { e.preventDefault(); send(); }}
      >
        <input
          type="text"
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
          placeholder={!canSendMessage ? "Daily limit reached — upgrade for unlimited" : "Type your message..."}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={!canSendMessage}
        />
        <button type="submit" className="btn-primary px-6 py-3" disabled={!canSendMessage || loading}>
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatPage;
