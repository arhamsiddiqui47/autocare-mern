import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const CATS = ['Oil Change', 'Car Wash', 'Diagnostics', 'Tire Service', 'Other'];
const catIcons = { 'Oil Change': '🛢️', 'Car Wash': '🚿', 'Diagnostics': '🔬', 'Tire Service': '🔧', 'Other': '⚙️' };

const emptyForm = { name: '', description: '', price: '', duration: '', category: 'Oil Change' };

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const fetchServices = () => api.get('/services/all').then(r => setServices(r.data));
  useEffect(() => { fetchServices(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/services', form);
      toast.success('Service added!');
      fetchServices();
      setForm(emptyForm);
    } catch { toast.error('Failed to add service'); }
    finally { setSubmitting(false); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this service permanently?')) return;
    setDeleting(id);
    try { await api.delete(`/services/${id}`); toast.success('Service deleted'); fetchServices(); }
    catch { toast.error('Delete failed'); }
    finally { setDeleting(null); }
  };

  return (
    <>
      <style>{`
        .ms-hero {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 48px 32px 36px;
        }
        .ms-hero-inner { max-width: 1100px; margin: 0 auto; }
        .ms-back {
          display: inline-flex; align-items: center; gap: 6px;
          color: #444466; font-size: 13px; cursor: pointer;
          background: none; border: none; margin-bottom: 20px;
          padding: 0; font-family: 'DM Sans', sans-serif;
          transition: color 0.2s; text-decoration: none;
        }
        .ms-back:hover { color: #e94560; }

        .ms-body { max-width: 1100px; margin: 0 auto; padding: 36px 32px; }
        .ms-layout { display: grid; grid-template-columns: 360px 1fr; gap: 28px; align-items: start; }

        /* Form card */
        .ms-form-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          overflow: hidden;
          position: sticky;
          top: 80px;
        }
        .ms-form-head {
          padding: 20px 24px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          margin-bottom: 0;
        }
        .ms-form-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px; font-weight: 600; color: #ffffff;
          padding-bottom: 16px;
        }
        .ms-form-body { padding: 24px; }

        /* Service list */
        .ms-services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }
        .ms-srv-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 20px;
          transition: border-color 0.2s;
        }
        .ms-srv-card:hover { border-color: rgba(233,69,96,0.2); }
        .ms-srv-icon-row {
          display: flex; align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .ms-srv-icon {
          width: 40px; height: 40px;
          background: rgba(233,69,96,0.08);
          border: 1px solid rgba(233,69,96,0.15);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .ms-srv-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 17px; font-weight: 600;
          color: #ffffff; margin-bottom: 4px;
        }
        .ms-srv-price {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px; font-weight: 700;
          color: #e94560; margin-bottom: 4px;
        }
        .ms-srv-meta { font-size: 12px; color: #555577; margin-bottom: 16px; }
        .ms-srv-desc { font-size: 13px; color: #555577; line-height: 1.5; margin-bottom: 16px; }

        @media (max-width: 900px) {
          .ms-layout { grid-template-columns: 1fr; }
          .ms-form-card { position: static; }
        }
      `}</style>

      <div className="ms-hero">
        <div className="ms-hero-inner">
          <Link to="/admin" className="ms-back">← Back to Dashboard</Link>
          <p className="section-label">Admin Panel</p>
          <h1 className="page-title">Manage Services</h1>
          <p className="page-subtitle">Add new services or remove existing ones from the platform.</p>
        </div>
      </div>

      <div className="ms-body">
        <div className="ms-layout">
          {/* Add Form */}
          <div className="ms-form-card">
            <div className="ms-form-head">
              <div className="ms-form-title">➕ Add New Service</div>
            </div>
            <div className="ms-form-body">
              <form onSubmit={create}>
                <div className="field-group">
                  <label className="field-label">Service Name</label>
                  <div className="field-wrapper">
                    <span className="field-icon">🏷️</span>
                    <input className="field-input" placeholder="e.g. Full Detailing" required
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">Description</label>
                  <div className="field-wrapper">
                    <span className="field-icon" style={{ top: 18 }}>📝</span>
                    <textarea className="field-textarea" placeholder="Short description of the service"
                      value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="field-group">
                    <label className="field-label">Price (Rs.)</label>
                    <div className="field-wrapper">
                      <span className="field-icon">💰</span>
                      <input className="field-input" type="number" placeholder="2500" required
                        value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Duration</label>
                    <div className="field-wrapper">
                      <span className="field-icon">⏱</span>
                      <input className="field-input" placeholder="30 mins"
                        value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">Category</label>
                  <div className="field-wrapper">
                    <span className="field-icon">📂</span>
                    <select className="field-select"
                      value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                      {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                  disabled={submitting}>
                  {submitting ? 'Adding...' : 'Add Service →'}
                </button>
              </form>
            </div>
          </div>

          {/* Services List */}
          <div>
            <h2 style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 20, color: '#ffffff', marginBottom: 20, fontWeight: 600 }}>
              All Services <span style={{ color: '#555577', fontSize: 15, fontWeight: 400 }}>({services.length})</span>
            </h2>
            {services.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔧</div>
                <p>No services yet. Add one using the form.</p>
              </div>
            ) : (
              <div className="ms-services-grid">
                {services.map(s => (
                  <div className="ms-srv-card" key={s._id}>
                    <div className="ms-srv-icon-row">
                      <div className="ms-srv-icon">{catIcons[s.category] || '⚙️'}</div>
                      <span style={{ fontSize: 11, color: '#444466', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '3px 8px', fontFamily: "'Rajdhani',sans-serif", textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {s.category}
                      </span>
                    </div>
                    <div className="ms-srv-name">{s.name}</div>
                    <div className="ms-srv-price">Rs. {Number(s.price).toLocaleString()}</div>
                    <div className="ms-srv-meta">⏱ {s.duration}</div>
                    <p className="ms-srv-desc">{s.description}</p>
                    <button className="btn-danger" style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => remove(s._id)}
                      disabled={deleting === s._id}>
                      {deleting === s._id ? 'Deleting...' : '🗑 Delete Service'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}