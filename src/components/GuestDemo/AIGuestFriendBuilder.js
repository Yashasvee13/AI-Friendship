import React, { useState } from 'react';

const TRAITS = [
  { key: 'Empathetic', emoji: '💝' },
  { key: 'Ambitious', emoji: '🎯' },
  { key: 'Funny', emoji: '😄' },
  { key: 'Practical', emoji: '🧠' },
  { key: 'Creative', emoji: '🎨' },
  { key: 'Supportive', emoji: '🤗' },
];

export default function AIGuestFriendBuilder({ open, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [traits, setTraits] = useState([]);

  if (!open) return null;

  const toggleTrait = t =>
    setTraits(ts =>
      ts.includes(t) ? ts.filter(tt => tt !== t) : [...ts, t]
    );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-md w-full">
        <h3 className="text-xl font-bold mb-2">Create Your AI Friend</h3>
        <input
          className="w-full mb-3 px-3 py-2 border rounded"
          placeholder="Enter your friend's name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <div className="mb-3 grid grid-cols-2 gap-2">
          {TRAITS.map(trait => (
            <button
              key={trait.key}
              className={`p-3 rounded border ${traits.includes(trait.key) ? 'border-orange-400 bg-orange-50' : 'border-gray-200 bg-white'}`}
              type="button"
              onClick={() => toggleTrait(trait.key)}
            >
              <span className="text-xl mr-2">{trait.emoji}</span>
              {trait.key}
            </button>
          ))}
        </div>
        <button
          className="btn-primary w-full mt-3"
          disabled={!name || traits.length === 0}
          onClick={() => {
            onCreate({ name, traits });
            setName('');
            setTraits([]);
          }}
        >
          Start Chat Demo
        </button>
        <button className="text-xs text-gray-500 mt-2" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
