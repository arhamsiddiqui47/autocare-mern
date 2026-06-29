import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); setMenuOpen(false); };
  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <Link to={to} onClick={() => setMenuOpen(false)} style={{
      color: isActive(to) ? '#e94560' : '#8888aa',
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      fontWeight: 500,
      textDecoration: 'none',
      padding: '6px 0',
      borderBottom: isActive(to) ? '2px solid #e94560' : '2px solid transparent',
      transition: 'color 0.2s, border-color 0.2s',
    }}
    onMouseEnter={e => { if (!isActive(to)) e.target.style.color = '#ffffff'; }}
    onMouseLeave={e => { if (!isActive(to)) e.target.style.color = '#8888aa'; }}
    >{label}</Link>
  );

  return (
    <>
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(13,13,20,0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .nav-logo-icon {
          width: 36px; height: 36px;
          background: #e94560;
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }
        .nav-logo-text {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 1.5px;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .nav-user-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 5px 14px 5px 8px;
        }
        .nav-avatar {
          width: 26px; height: 26px;
          background: #e94560;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px;
          font-weight: 600;
          font-family: 'Rajdhani', sans-serif;
          color: white;
        }
        .nav-username {
          font-size: 13px;
          color: #ccccdd;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-admin-pill {
          font-size: 10px;
          background: rgba(233,69,96,0.2);
          color: #e94560;
          border: 1px solid rgba(233,69,96,0.3);
          border-radius: 10px;
          padding: 2px 8px;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .nav-logout-btn {
          background: none;
          border: none;
          color: #444466;
          cursor: pointer;
          font-size: 16px;
          padding: 2px 4px;
          transition: color 0.2s;
          line-height: 1;
        }
        .nav-logout-btn:hover { color: #e94560; }
        .nav-mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #8888aa;
          font-size: 22px;
          cursor: pointer;
          padding: 4px;
        }
        @media (max-width: 700px) {
          .nav-links { display: none; }
          .nav-mobile-toggle { display: block; }
          .nav-links.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 64px; left: 0; right: 0;
            background: #13131f;
            border-bottom: 1px solid rgba(255,255,255,0.06);
            padding: 20px 32px;
            gap: 16px;
            align-items: flex-start;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">🔧</div>
            <span className="nav-logo-text">AUTOCARE</span>
          </Link>

          <button className="nav-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>

          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            {navLink('/', 'Home')}
            {navLink('/services', 'Services')}

            {user ? (
              <>
                {navLink('/my-appointments', 'My Bookings')}
                {user.role === 'admin' && navLink('/admin', 'Admin')}

                <div className="nav-user-chip">
                  <div className="nav-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <span className="nav-username">{user.name.split(' ')[0]}</span>
                  {user.role === 'admin' && <span className="nav-admin-pill">ADMIN</span>}
                  <button className="nav-logout-btn" onClick={handleLogout} title="Logout">✕</button>
                </div>
              </>
            ) : (
              <>
                {navLink('/login', 'Login')}
                <Link to="/register" style={{
                  background: '#e94560', color: 'white',
                  padding: '8px 20px', borderRadius: 8,
                  fontFamily: "'Rajdhani', sans-serif",
                  fontWeight: 600, fontSize: 15,
                  letterSpacing: 0.5, transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.target.style.background = '#c73652'}
                onMouseLeave={e => e.target.style.background = '#e94560'}
                >Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}