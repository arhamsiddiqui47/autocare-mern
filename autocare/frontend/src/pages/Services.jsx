import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const categoryIcons = {
  'Oil Change': '🛢️', 'Car Wash': '🚿',
  'Diagnostics': '🔬', 'Tire Service': '🔧', 'Other': '⚙️',
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const { user } = useAuth();

  const categories = ['All', 'Oil Change', 'Car Wash', 'Diagnostics', 'Tire Service', 'Other'];

  useEffect(() => {
    api.get('/services')
      .then(r => setServices(r.data))
      .finally(() => setLoading(false));
  }, []);

  const visible = filter === 'All' ? services : services.filter(s => s.category === filter);

  return (
    <>
      <style>{`
        .srv-hero {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 56px 32px 40px;
        }
        .srv-hero-inner { max-width: 1200px; margin: 0 auto; }

        .filter-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 28px;
        }
        .filter-btn {
          padding: 8px 20px;
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          color: #8888aa;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .filter-btn:hover  { border-color: rgba(233,69,96,0.4); color: #ffffff; }
        .filter-btn.active { background: #e94560; border-color: #e94560; color: white; }

        .srv-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 22px;
          margin-top: 36px;
        }

        .srv-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.25s, transform 0.2s, box-shadow 0.25s;
        }
        .srv-card:hover {
          border-color: rgba(233,69,96,0.3);
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.5);
        }
        .srv-card-top {
          padding: 28px 24px 20px;
        }
        .srv-card-icon-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .srv-icon-box {
          width: 52px; height: 52px;
          background: rgba(233,69,96,0.1);
          border: 1px solid rgba(233,69,96,0.2);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px;
        }
        .srv-category-tag {
          font-size: 10px;
          color: #666688;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 4px 10px;
          font-family: 'Rajdhani', sans-serif;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .srv-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }
        .srv-desc {
          color: #666688;
          font-size: 13.5px;
          line-height: 1.55;
          margin-bottom: 20px;
        }
        .srv-meta-row {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: #555577;
        }
        .srv-meta-item { display: flex; align-items: center; gap: 6px; }

        .srv-card-bottom {
          padding: 16px 24px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .srv-price {
          font-family: 'Rajdhani', sans-serif;
          font-size: 28px;
          font-weight: 700;
          color: #e94560;
        }
        .srv-price-label {
          font-size: 12px;
          color: #555577;
          margin-top: -2px;
        }
        .srv-book-btn {
          padding: 10px 22px;
          background: #e94560;
          color: white;
          border: none;
          border-radius: 8px;
          font-family: 'Rajdhani', sans-serif;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          text-decoration: none;
          display: inline-block;
        }
        .srv-book-btn:hover { background: #c73652; transform: translateY(-1px); }
        .srv-book-btn.disabled {
          background: rgba(255,255,255,0.06);
          color: #555577;
          cursor: default;
          transform: none;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .srv-loading {
          text-align: center;
          padding: 80px;
          color: #444466;
          font-size: 15px;
        }
        .srv-loading-dot {
          display: inline-block;
          width: 8px; height: 8px;
          background: #e94560;
          border-radius: 50%;
          margin: 0 4px;
          animation: bounce-dot 1s ease-in-out infinite;
        }
        .srv-loading-dot:nth-child(2) { animation-delay: 0.15s; }
        .srv-loading-dot:nth-child(3) { animation-delay: 0.30s; }
        @keyframes bounce-dot {
          0%,80%,100% { transform: scale(0.6); opacity: 0.4; }
          40%          { transform: scale(1.0); opacity: 1; }
        }
      `}</style>

      {/* Page Header */}
      <div className="srv-hero">
        <div className="srv-hero-inner">
          <p className="section-label">What We Offer</p>
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">Choose a service below and book your slot instantly.</p>

          <div className="filter-row">
            {categories.map(c => (
              <button
                key={c}
                className={`filter-btn${filter === c ? ' active' : ''}`}
                onClick={() => setFilter(c)}
              >{c}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="page-wrap">
        {loading ? (
          <div className="srv-loading">
            <span className="srv-loading-dot" />
            <span className="srv-loading-dot" />
            <span className="srv-loading-dot" />
          </div>
        ) : visible.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p>No services found in this category.</p>
          </div>
        ) : (
          <div className="srv-grid">
            {visible.map(s => (
              <div className="srv-card" key={s._id}>
                <div className="srv-card-top">
                  <div className="srv-card-icon-row">
                    <div className="srv-icon-box">{categoryIcons[s.category] || '⚙️'}</div>
                    <span className="srv-category-tag">{s.category}</span>
                  </div>
                  <div className="srv-name">{s.name}</div>
                  <p className="srv-desc">{s.description}</p>
                  <div className="srv-meta-row">
                    <span className="srv-meta-item">⏱ {s.duration}</span>
                  </div>
                </div>
                <div className="srv-card-bottom">
                  <div>
                    <div className="srv-price">Rs. {s.price?.toLocaleString()}</div>
                    <div className="srv-price-label">per service</div>
                  </div>
                  {user ? (
                    <Link to={`/book/${s._id}`} className="srv-book-btn">Book Now →</Link>
                  ) : (
                    <Link to="/login" className="srv-book-btn disabled">Login to Book</Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}