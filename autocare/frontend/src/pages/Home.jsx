import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: '🛢️', title: 'Oil Change', desc: 'Full synthetic engine oil replaced by certified technicians.' },
  { icon: '🚿', title: 'Car Wash',   desc: 'Complete exterior and deep interior detailing service.' },
  { icon: '🔬', title: 'Diagnostics', desc: 'OBD-II full scan with detailed report in under an hour.' },
  { icon: '🔧', title: 'Tire Service', desc: 'Rotation, balancing, alignment and pressure checks.' },
];

const stats = [
  { value: '2,400+', label: 'Cars Serviced' },
  { value: '98%',    label: 'Happy Customers' },
  { value: '4',      label: 'Core Services' },
  { value: '24hr',   label: 'Booking Window' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <style>{`
        /* ── Hero ── */
        .hero {
          position: relative;
          min-height: calc(100vh - 64px);
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 70% at 60% 50%, rgba(233,69,96,0.12) 0%, transparent 65%),
            radial-gradient(ellipse 40% 60% at 10% 80%, rgba(26,26,46,0.8) 0%, transparent 60%);
          z-index: 0;
        }
        .hero-grid-lines {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          z-index: 0;
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(233,69,96,0.1);
          border: 1px solid rgba(233,69,96,0.2);
          border-radius: 24px;
          padding: 6px 16px;
          font-size: 12px;
          color: #e94560;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }
        .hero-tag-dot {
          width: 6px; height: 6px;
          background: #e94560;
          border-radius: 50%;
          animation: pulse-dot 1.8s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        .hero-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 68px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.0;
          margin-bottom: 20px;
        }
        .hero-title .accent { color: #e94560; }
        .hero-desc {
          color: #8888aa;
          font-size: 16px;
          font-weight: 300;
          line-height: 1.7;
          margin-bottom: 36px;
          max-width: 420px;
        }
        .hero-cta-row {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        /* ── Hero Visual ── */
        .hero-visual {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .hero-circle-outer {
          width: 320px; height: 320px;
          border-radius: 50%;
          border: 1px solid rgba(233,69,96,0.12);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          animation: spin-slow 25s linear infinite;
        }
        .hero-circle-outer::before {
          content: '';
          position: absolute;
          width: 10px; height: 10px;
          background: #e94560;
          border-radius: 50%;
          top: -5px; left: 50%;
          box-shadow: 0 0 12px #e94560;
        }
        .hero-circle-inner {
          width: 230px; height: 230px;
          border-radius: 50%;
          border: 1px dashed rgba(233,69,96,0.2);
          display: flex; align-items: center; justify-content: center;
          animation: spin-slow 25s linear infinite reverse;
          background: radial-gradient(circle, rgba(233,69,96,0.08) 0%, transparent 70%);
        }
        .hero-car-emoji { font-size: 80px; animation: none; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .hero-orbit-badge {
          position: absolute;
          background: #13131f;
          border: 1px solid rgba(233,69,96,0.25);
          border-radius: 10px;
          padding: 8px 14px;
          font-size: 12px;
          color: #ccccdd;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .badge-tl { top: 10px;  left: -20px; }
        .badge-tr { top: 10px;  right: -30px; }
        .badge-bl { bottom: 10px; left: -10px; }

        /* ── Stats Bar ── */
        .stats-bar {
          background: #13131f;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .stats-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 28px 32px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .stat-item {
          text-align: center;
          padding: 0 24px;
          border-right: 1px solid rgba(255,255,255,0.05);
        }
        .stat-item:last-child { border-right: none; }
        .stat-value {
          font-family: 'Rajdhani', sans-serif;
          font-size: 36px;
          font-weight: 700;
          color: #e94560;
          line-height: 1;
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 12px;
          color: #666688;
          letter-spacing: 0.5px;
        }

        /* ── Services Section ── */
        .services-section { padding: 80px 32px; max-width: 1200px; margin: 0 auto; }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }
        .service-home-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 28px 24px;
          transition: border-color 0.25s, transform 0.2s, box-shadow 0.25s;
          cursor: default;
        }
        .service-home-card:hover {
          border-color: rgba(233,69,96,0.3);
          transform: translateY(-3px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .shc-icon {
          font-size: 36px;
          margin-bottom: 16px;
          display: block;
        }
        .shc-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }
        .shc-desc { color: #666688; font-size: 14px; line-height: 1.55; }

        /* ── CTA Section ── */
        .cta-section {
          background: #13131f;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .cta-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }
        .cta-text h2 {
          font-family: 'Rajdhani', sans-serif;
          font-size: 40px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 10px;
        }
        .cta-text p { color: #8888aa; font-size: 15px; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .hero-content { grid-template-columns: 1fr; gap: 40px; }
          .hero-title { font-size: 46px; }
          .hero-visual { display: none; }
          .stats-inner { grid-template-columns: 1fr 1fr; gap: 16px; }
          .stat-item { border-right: none; }
        }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-lines" />
        <div className="hero-content">
          <div>
            <div className="hero-tag">
              <span className="hero-tag-dot" />
              Karachi's Premier Auto Service
            </div>
            <h1 className="hero-title">
              Your Car.<br />
              Our <span className="accent">Expert</span><br />
              Care.
            </h1>
            <p className="hero-desc">
              Book professional automobile services online in under 60 seconds.
              Oil changes, car washes, diagnostics and more — all at your fingertips.
            </p>
            <div className="hero-cta-row">
              <Link to="/services">
                <button className="btn-primary" style={{ fontSize: 16, padding: '13px 32px' }}>
                  Book a Service →
                </button>
              </Link>
              {!user && (
                <Link to="/register">
                  <button className="btn-ghost" style={{ fontSize: 15, padding: '12px 24px' }}>
                    Create Account
                  </button>
                </Link>
              )}
            </div>
          </div>

          <div className="hero-visual">
            <div style={{ position: 'relative' }}>
              <div className="hero-circle-outer">
                <div className="hero-circle-inner">
                  <span className="hero-car-emoji">🚗</span>
                </div>
              </div>
              <div className="hero-orbit-badge badge-tl">⚡ Instant Booking</div>
              <div className="hero-orbit-badge badge-tr">🛡️ Certified Tech</div>
              <div className="hero-orbit-badge badge-bl">💳 Easy Payment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stats-inner">
          {stats.map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Preview */}
      <section className="services-section">
        <p className="section-label">What We Offer</p>
        <h2 className="page-title">Our Core Services</h2>
        <p className="page-subtitle" style={{ marginBottom: 40 }}>
          Every service performed by certified technicians using industry-grade equipment.
        </p>
        <div className="services-grid">
          {features.map(f => (
            <div className="service-home-card" key={f.title}>
              <span className="shc-icon">{f.icon}</span>
              <div className="shc-title">{f.title}</div>
              <p className="shc-desc">{f.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36 }}>
          <Link to="/services">
            <button className="btn-primary">View All Services & Pricing →</button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-text">
            <h2>Ready to book your service?</h2>
            <p>Join hundreds of AutoCare customers in Karachi. Takes less than a minute.</p>
          </div>
          <Link to={user ? '/services' : '/register'}>
            <button className="btn-primary" style={{ fontSize: 16, padding: '14px 36px', whiteSpace: 'nowrap' }}>
              {user ? 'Browse Services →' : 'Get Started Free →'}
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}