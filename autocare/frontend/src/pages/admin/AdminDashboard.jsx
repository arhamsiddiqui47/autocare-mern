import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const panels = [
  { to: '/admin/services',     icon: '🔧', title: 'Manage Services',     desc: 'Add, edit, or remove automobile services and pricing.',   color: '#e94560' },
  { to: '/admin/appointments', icon: '📋', title: 'All Appointments',    desc: 'View all bookings and update their service status.',       color: '#17a2b8' },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <>
      <style>{`
        .admin-hero {
          background: linear-gradient(135deg, #13131f 0%, #1a1a2e 100%);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 52px 32px 40px;
          position: relative;
          overflow: hidden;
        }
        .admin-hero::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 260px; height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(233,69,96,0.12) 0%, transparent 70%);
        }
        .admin-hero-inner { max-width: 1100px; margin: 0 auto; position: relative; }
        .admin-welcome {
          font-size: 13px; color: #666688;
          margin-bottom: 6px;
          font-family: 'DM Sans', sans-serif;
        }

        .admin-body { max-width: 1100px; margin: 0 auto; padding: 40px 32px; }

        .admin-panel-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 48px;
        }
        .admin-panel-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 28px;
          text-decoration: none;
          display: block;
          transition: border-color 0.25s, transform 0.2s, box-shadow 0.25s;
          position: relative;
          overflow: hidden;
        }
        .admin-panel-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
        }
        .admin-panel-card:nth-child(1)::before { background: #e94560; }
        .admin-panel-card:nth-child(2)::before { background: #17a2b8; }
        .admin-panel-card:hover {
          border-color: rgba(233,69,96,0.25);
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.5);
        }
        .apc-icon {
          font-size: 36px; margin-bottom: 16px; display: block;
        }
        .apc-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px; font-weight: 600;
          color: #ffffff; margin-bottom: 8px;
        }
        .apc-desc { color: #666688; font-size: 13.5px; line-height: 1.55; margin-bottom: 20px; }
        .apc-link {
          font-size: 13px; color: #e94560;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600; letter-spacing: 0.5px;
        }

        .admin-info-bar {
          background: rgba(233,69,96,0.06);
          border: 1px solid rgba(233,69,96,0.15);
          border-radius: 12px;
          padding: 18px 24px;
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 14px;
          color: #8888aa;
        }
        .admin-info-icon { font-size: 20px; flex-shrink: 0; }
      `}</style>

      <div className="admin-hero">
        <div className="admin-hero-inner">
          <p className="admin-welcome">Logged in as Admin</p>
          <p className="section-label">Control Panel</p>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Manage services and appointments for AutoCare.</p>
        </div>
      </div>

      <div className="admin-body">
        <div className="admin-panel-grid">
          {panels.map(p => (
            <Link to={p.to} className="admin-panel-card" key={p.to}>
              <span className="apc-icon">{p.icon}</span>
              <div className="apc-title">{p.title}</div>
              <p className="apc-desc">{p.desc}</p>
              <span className="apc-link">Open Panel →</span>
            </Link>
          ))}
        </div>

        <div className="admin-info-bar">
          <span className="admin-info-icon">ℹ️</span>
          <span>You are logged in as <strong style={{ color: '#ffffff' }}>{user?.name}</strong> with full admin privileges. Use the panels above to manage the AutoCare platform.</span>
        </div>
      </div>
    </>
  );
}