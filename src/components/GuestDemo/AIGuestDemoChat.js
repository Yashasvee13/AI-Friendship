import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AIGuestDemoChat({ open, friend, onClose }) {
  const [messages, setMessages] = useState(
    friend
      ? [{ sender: 'ai', content: `Hi! I'm ${friend.name}, your ${friend.traits.join(', ')} friend.` }]
      : []
  );
  const [timer, setTimer] = useState(60);
  const [showPrompt, setShowPrompt] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setMessages([
      { sender: 'ai', content: `Hi! I'm ${friend.name}, your ${friend.traits.join(', ')} friend.` }
    ]);
    setTimer(60);
    setShowPrompt(false);
  }, [friend, open]);

  useEffect(() => {
    if (open && !showPrompt && timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && open) {
      setShowPrompt(true);
    }
  }, [open, timer, showPrompt]);

  useEffect(() => {
    if (messagesEndRef.current) messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 shadow-lg max-w-md w-full">
        <h4 className="font-bold text-lg mb-1">Demo Chat with {friend.name}</h4>
        <div className="text-xs mb-2 text-gray-500">Time left: {timer}s</div>
        <div className="h-48 overflow-y-auto border rounded p-2 mb-2 bg-gray-50">
          {messages.map((msg, i) => (
            <div key={i} className={`mb-2 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-3 py-2 rounded-lg ${msg.sender === 'ai' ? 'bg-pink-100 text-gray-900' : 'bg-blue-100 text-blue-900'}`}>{msg.content}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        {!showPrompt ? (
          <form
            className="flex gap-2"
            onSubmit={e => {
              e.preventDefault();
              const input = e.target.elements.ginput.value;
              if (input.trim()) {
                setMessages(m => [
                  ...m,
                  { sender: 'user', content: input },
                  { sender: 'ai', content: `${friend.name}: "${input}" (demo response)` }
                ]);
                e.target.reset();
              }
            }}
          >
            <input name="ginput" className="flex-1 border px-2 rounded" placeholder="Type a message..." autoFocus />
            <button className="btn-primary px-4">Send</button>
          </form>
        ) : (
          <div className="mt-4 text-center">
            <div className="text-orange-600 font-bold mb-2">Demo ended. <br />Please sign up or log in to continue.</div>
            <button className="btn-primary mr-3" onClick={() => navigate('/register')}>Sign Up</button>
            <button className="btn-outline" onClick={() => navigate('/login')}>Login</button>
            <button className="block mx-auto mt-2 text-xs text-gray-400" onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
