import { Link, useLocation, useNavigate } from 'react-router-dom';

/**
 * Top navigation bar for authenticated users.
 * Defines: links to Home (`/`) and Reports (`/reports`), user avatar/greeting, and logout action.
 */
export default function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">💰</span>
          Expense Tracker
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            🏠 Home
          </Link>
          <Link
            to="/reports"
            className={`nav-link ${location.pathname === '/reports' ? 'active' : ''}`}
          >
            📊 Reports
          </Link>
        </div>

        <div className="navbar-user">
          <span className="user-name">Hi, {user?.name || 'Guest'} 👋</span>
          <div className="user-avatar">{initial}</div>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
