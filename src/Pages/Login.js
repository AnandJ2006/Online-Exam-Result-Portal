import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Common/AuthContext';
import '../Styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    // Try student login first
    let success = await login(email, password, 'student');
    if (success) {
      navigate('/student-dashboard');
      setLoading(false);
      return;
    }

    // Try faculty login
    success = await login(email, password, 'faculty');
    if (success) {
      navigate('/faculty-dashboard');
      setLoading(false);
      return;
    }

    // If neither worked
    setError('Invalid email or password');
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Academic Portal</h1>
        <p>Please sign in to continue</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;