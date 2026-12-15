import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

/**
 * Login page component.
 * Defines: email/password login form and one-click guest demo login via services/api.js (authAPI).
 */
export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const getAuthErrorMessage = (err, fallback) => {
    if (err.response?.data?.error) return err.response.data.error;
    if (!err.response || err.response.status >= 500) {
      return 'Cannot reach the backend server. Please wait ~30s if Render is waking up, or ensure the backend is running.';
    }
    return fallback;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await authAPI.login(form);
      onLogin(res.data);
      navigate('/');
    } catch (err) {
      setError(getAuthErrorMessage(err, 'Login failed. Please check your credentials.'));
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authAPI.guest();
      onLogin(res.data);
      navigate('/');
    } catch (err) {
      setError(getAuthErrorMessage(err, 'Guest login failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card fade-in-up">
        <div className="auth-icon">💰</div>
        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">Log in to manage your finances 📊</p>

        {error && <div className="auth-alert error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? '⏳ Logging in...' : '🚀 Log In'}
          </button>
        </form>

        <div className="auth-divider">or</div>

        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={handleGuestLogin}
          disabled={loading}
        >
          👤 Try as Guest (with sample data)
        </button>

        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register">Sign up here ✨</Link>
        </div>
      </div>
    </div>
  );
}
