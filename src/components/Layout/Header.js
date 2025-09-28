import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const inApp = location.pathname.startsWith('/app');

  return (
    <header className="bg-white bg-opacity-70 backdrop-blur-xl shadow-sm px-6 py-2 border-b border-orange-100 z-30 relative">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center">
            <span className="text-white text-2xl">😊</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">Lovable AI Friends</span>
        </div>
        <nav className="flex items-center space-x-6">
          {!inApp && (
            <>
              <button className="text-gray-700 font-semibold" onClick={() => navigate('/login')}>Login</button>
              <button className="btn-primary" onClick={() => navigate('/register')}>Get Started</button>
            </>
          )}
          {inApp && user && (
            <>
              <div className="flex items-center space-x-2 pr-2">
                <span className="text-xl">{user.avatar || '😊'}</span>
                <span className="font-semibold">{user.username}</span>
                {user.isPremium && (
                  <span className="ml-2 px-3 py-1 rounded bg-gradient-to-r from-yellow-200 to-orange-100 text-yellow-900 text-xs font-bold premium-glow">Premium</span>
                )}
              </div>
              <button className="btn-outline" onClick={logout}>Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
