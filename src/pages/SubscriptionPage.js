import React from 'react';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    features: ['50 daily messages', '3 AI friends', 'Basic personalities', 'Mood tracking'],
    limit: 50,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 9.99,
    period: 'month',
    features: [
      'Unlimited messages',
      'All AI personalities',
      'Custom traits',
      'Voice messages',
      'Advanced analytics',
    ],
    limit: -1,
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19.99,
    period: 'month',
    features: [
      'Everything in Premium',
      'Unlimited custom friends',
      'Group conversations',
      'API access',
      'Priority support',
    ],
    limit: -1,
  },
];

const SubscriptionPage = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Choose Your Plan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map(plan => (
          <div
            key={plan.id}
            className={`rounded-2xl p-8 border ${
              plan.popular
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white border-transparent shadow-xl relative'
                : 'bg-white border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
            )}
            <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
            <div className={`text-3xl font-bold mb-6 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
              ${plan.price}
              <span className={`text-lg ${plan.popular ? 'opacity-90' : 'text-gray-600'}`}>/{plan.period}</span>
            </div>
            <ul className={`space-y-3 mb-8 ${plan.popular ? 'text-white' : 'text-gray-700'}`}>
              {plan.features.map((feature, i) => (
                <li key={i}>• {feature}</li>
              ))}
            </ul>
            <button
              className={`w-full ${
                plan.popular
                  ? 'bg-white text-purple-600 font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors'
                  : 'btn-secondary'
              }`}
              onClick={() => alert(`Selected plan: ${plan.name}`)}
            >
              {plan.price === 0 ? 'Get Started' : 'Choose Plan'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionPage;
