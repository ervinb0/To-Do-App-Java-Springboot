import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  token: string | null;
}

export default function ProtectedRoute({ children, token }: ProtectedRouteProps) {
  const [isValidating, setIsValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (!token) {
      setIsValidating(false);
      setIsValid(false);
      return;
    }

    // Validate token with backend
    const validateToken = async () => {
      try {
        // Replace with your actual backend endpoint
        const response = await fetch('http://localhost:8080/api/auth/validate-token', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          setIsValid(true);
        } else {
          // Token is invalid, clear it
          localStorage.removeItem('token');
          setIsValid(false);
        }
      } catch (error) {
        // Network error or backend down, clear token
        console.error('Token validation failed:', error);
        localStorage.removeItem('token');
        setIsValid(false);
      } finally {
        setIsValidating(false);
      }
    };

    validateToken();
  }, [token]);

  // Show loading while validating
  if (isValidating) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        Loading...
      </div>
    );
  }

  // If no token or invalid token, redirect to register
  if (!token || !isValid) {
    return <Navigate to="/register" replace />;
  }

  return <>{children}</>;
}