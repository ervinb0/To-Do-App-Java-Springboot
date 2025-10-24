import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';

interface LoginPageProps {
  login: (jwt: string) => void;
  token: string | null;
}

export default function LoginPage({ login, token }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  const handleLogin = async () => {
    try {
      const token = await loginUser(username, password);
      login(token);
      navigate('/');
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <div className="auth-container">
        <div className="auth-box">
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
          <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
    </div>
    );
}
