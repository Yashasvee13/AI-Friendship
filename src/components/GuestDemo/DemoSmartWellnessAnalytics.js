import React from "react";

const demoAnalytics = [
  { date: "Mon", mood: "😊", note: "Feeling positive!" },
  { date: "Tue", mood: "😐", note: "Routine day." },
  { date: "Wed", mood: "😤", note: "Bit stressed at work." },
  { date: "Thu", mood: "😊", note: "Great workout!" },
  { date: "Fri", mood: "😴", note: "Tired after a busy week." },
  { date: "Sat", mood: "🤔", note: "Reflecting on goals..." },
  { date: "Sun", mood: "😊", note: "Family time, felt happy." },
];

export default function DemoSmartWellnessAnalytics() {
  return (
    <div className="bg-pink-100 rounded-2xl p-6 max-w-xl mx-auto mb-12 shadow">
      <h3 className="text-xl font-bold mb-3 text-pink-700">Wellness Analytics (Demo)</h3>
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex justify-between font-semibold text-gray-700">
          {demoAnalytics.map(a => (
            <span key={a.date}>{a.date}</span>
          ))}
        </div>
        <div className="flex justify-between text-2xl">
          {demoAnalytics.map(a => (
            <span key={a.date}>{a.mood}</span>
          ))}
        </div>
      </div>
      <ul className="text-sm text-gray-600 space-y-1">
        {demoAnalytics.map(a => (
          <li key={a.date}><span className="font-bold">{a.date}:</span> {a.note}</li>
        ))}
      </ul>
      <div className="mt-3 py-2 px-4 bg-white rounded shadow-sm text-center text-pink-600 font-semibold">
        Insights: You are happiest after self-care and family time.
      </div>
    </div>
  );
}
