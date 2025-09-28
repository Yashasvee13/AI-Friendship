import React, { createContext, useContext, useState } from 'react';
// Only import Stripe if you'll use it
import { loadStripe } from '@stripe/stripe-js';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const PaymentContext = createContext();

let stripePromise = null;
const stripeKey = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
if (stripeKey && typeof stripeKey === 'string' && stripeKey !== '') {
  stripePromise = loadStripe(stripeKey);
}
// Stripe will only be initialized if a valid key exists.

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context) throw new Error('usePayment must be used within a PaymentProvider');
  return context;
};

export const PaymentProvider = ({ children }) => {
  const { api } = useAuth();
  const [loading, setLoading] = useState(false);

  // Payment upgrade/boost logic here

  const value = {
    loading,
    // stripePromise, // only add if needed elsewhere!
    // BOOST_PACKAGES, SUBSCRIPTION_PLANS, purchaseMessageBoost, etc.
  };

  return (
    <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>
  );
};
