import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ChatProvider } from './contexts/ChatContext';
import { PaymentProvider } from './contexts/PaymentContext';
import { Toaster } from 'react-hot-toast';
import Header from './components/Layout/Header';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
// Add more pages as you need
import ProtectedRoute from './components/Auth/ProtectedRoute';
import DailyLimitModal from './components/Chat/DailyLimitModal';
import PaymentBoostModal from './components/Payment/PaymentBoostModal';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <PaymentProvider>
        <ChatProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50">
              <Toaster position="top-right" />

              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Protected Routes */}
                <Route path="/app/*" element={
                  <ProtectedRoute>
                    <div className="flex flex-col h-screen">
                      <Header />
                      <div className="flex-1 overflow-hidden">
                        <Routes>
                          <Route path="dashboard" element={<DashboardPage />} />
                          <Route path="chat/:friendId?" element={<ChatPage />} />
                          {/* Add more app routes here */}
                          <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
                        </Routes>
                      </div>
                    </div>
                  </ProtectedRoute>
                } />

                {/* Redirect to landing page for unknown routes */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>

              {/* Global Modals */}
              <DailyLimitModal />
              <PaymentBoostModal />
            </div>
          </Router>
        </ChatProvider>
      </PaymentProvider>
    </AuthProvider>
  );
}

export default App;
