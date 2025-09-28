import React from 'react';
const DEMO_FRIENDS = [
  {name: 'Emma', traits: ['Empathetic', 'Supportive', 'Listener'], avatar: '💗'},
  {name: 'Alex', traits: ['Ambitious', 'Goal-Oriented'], avatar: '🎯'},
  {name: 'Finn', traits: ['Funny', 'Cheerful'], avatar: '😄'},
];
export default function AIDemoFriendsShowcase() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto my-10">
      {DEMO_FRIENDS.map(f => (
        <div key={f.name} className="bg-white p-4 rounded-2xl shadow friend-card">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{f.avatar}</span>
            <span className="font-bold">{f.name}</span>
          </div>
          <div className="text-xs text-gray-500">Traits: {f.traits.join(', ')}</div>
        </div>
      ))}
    </div>
  );
}
