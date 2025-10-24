import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodoPage from './pages/TodoPage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function AppWrapper() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem('token');
    if (stored) setToken(stored);
  }, []);

  const login = (jwt: string) => {
    localStorage.setItem('token', jwt);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  // Redirect from root if not registered
    if (!token && location.pathname === '/') {
      return <Navigate to="/register" />;
    }

  return (
      <Routes>
        <Route path="/login" element={<LoginPage login={login} token={token} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
           path="/"
           element={
             <ProtectedRoute token={token}>
                <TodoPage logout={logout} token={token} />
              </ProtectedRoute>
            }
         />
      </Routes>
  );
}

export default function App(){
    return(
        <Router>
          <AppWrapper />
        </Router>
    );
}
