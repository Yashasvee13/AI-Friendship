import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [usage, setUsage] = useState({
    dailyMessagesUsed: 0,
    dailyMessageLimit: 50,
    monthlyMessagesUsed: 0,
    monthlyMessageLimit: 1000,
    isPremium: false,
    subscriptionType: 'free',
    subscriptionExpiresAt: null
  });

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
  const api = axios.create({ baseURL: API_BASE_URL });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        logout();
        toast.error('Session expired. Please login again.');
      }
      return Promise.reject(error);
    }
  );

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) validateToken();
    else setLoading(false);
  }, []);

  const validateToken = async () => {
    try {
      await api.get('/api/auth/verify-token');
      const userResponse = await api.get('/api/auth/me');
      // You'll want to fetch /api/analytics/usage for usage stats if backend provides it
      setUser(userResponse.data);
      // setUsage(usageResponse.data);
    } catch {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      const response = await api.post('/api/auth/login', { username, password });
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      const userResponse = await api.get('/api/auth/me');
      setUser(userResponse.data);
      toast.success('Welcome back! 😊');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed');
      return { success: false, error: error.response?.data?.detail };
    }
  };

  const register = async (userData) => {
    try {
      await api.post('/api/auth/register', userData);
      toast.success('Account created! Please login.');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Registration failed');
      return { success: false, error: error.response?.data?.detail };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setUsage({
      dailyMessagesUsed: 0,
      dailyMessageLimit: 50,
      monthlyMessagesUsed: 0,
      monthlyMessageLimit: 1000,
      isPremium: false,
      subscriptionType: 'free',
      subscriptionExpiresAt: null
    });
    toast.success('Logged out successfully');
  };

  const updateUsage = (increment = 1) => {
    setUsage(prev => ({
      ...prev,
      dailyMessagesUsed: prev.dailyMessagesUsed + increment,
      monthlyMessagesUsed: prev.monthlyMessagesUsed + increment
    }));
  };

  const canSendMessage = () =>
    usage.isPremium || usage.dailyMessagesUsed < usage.dailyMessageLimit;

  const isApproachingDailyLimit = () =>
    !usage.isPremium &&
    (usage.dailyMessagesUsed / usage.dailyMessageLimit) * 100 >= 75;

  const getDailyUsagePercentage = () =>
    usage.isPremium
      ? 0
      : Math.min(
          (usage.dailyMessagesUsed / usage.dailyMessageLimit) * 100,
          100
        );

  const value = {
    user,
    usage,
    loading,
    api,
    login,
    register,
    logout,
    updateUsage,
    canSendMessage,
    isApproachingDailyLimit,
    getDailyUsagePercentage
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};
