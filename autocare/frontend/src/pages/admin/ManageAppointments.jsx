import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const STATUSES = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];

export default function ManageAppointments() {
  const [appts, setAppts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(null);

  const fetchData = () =>
    api.get('/appointments/all')
      .then(r => setAppts(r.data))
      .finally(() => setLoading(false));

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try { await api.put(`/appointments/${id}/status`, { status }); toast.success('Status updated'); fetchData(); }
    catch { toast.error('Update failed'); }
    finally { setUpdating(null); }
  };

  const visible = filter === 'all' ? appts : appts.filter(a => a.status === filter);

  return (
    <>
      <style>{`
        .ma-hero {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 48px 32px 36px;
        }
        .ma-hero-inner { max-width: 1200px; margin: 0 auto; }
        .ma-back {
          display: inline-flex; align-items: center; gap: 6px;
          color: #444466; font-size: 13px;
          background: none; border: none;
          margin-bottom: 20px; padding: 0;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.2s; text-decoration: none;
        }
        .ma-back:hover { color: #e94560; }

        .ma-filter-row {
          display: flex; gap: 10px; flex-wrap: wrap;
          margin-top: 24px;
        }
        .ma-filter-btn {
          padding: 7px 18px;
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          color: #8888aa;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; cursor: pointer;
          transition: all 0.2s; text-transform: capitalize;
        }
        .ma-filter-btn:hover { border-color: rgba(233,69,96,0.4); color: #ffffff; }
        .ma-filter-btn.active { background: #e94560; border-color: #e94560; color: white; }

        .ma-body { max-width: 1200px; margin: 0 auto; padding: 36px 32px; }

        .ma-summary-bar {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 14px;
          margin-bottom: 28px;
        }
        .ma-stat {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 10px;
          padding: 16px;
          text-align: center;
        }
        .ma-stat-num {
          font-family: 'Rajdhani', sans-serif;
          font-size: 28px; font-weight: 700; color: #e94560;
        }
        .ma-stat-label { font-size: 12px; color: #555577; text-transform: capitalize; }

        /* Table */
        .ma-table-wrap { overflow-x: auto; }
        .ma-table {
          width: 100%; border-collapse: collapse;
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          overflow: hidden;
        }
        .ma-table th {
          padding: 14px 18px;
          text-align: left;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #555577;
          background: rgba(0,0,0,0.25);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
        }
        .ma-table td {
          padding: 14px 18px;
          font-size: 14px;
          color: #ccccdd;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          vertical-align: middle;
        }
        .ma-table tr:last-child td { border-bottom: none; }
        .ma-table tr:hover td { background: rgba(255,255,255,0.02); }

        .ma-customer-name {
          font-weight: 500; color: #ffffff;
          font-family: 'Rajdhani', sans-serif;
          font-size: 15px;
        }
        .ma-customer-email { font-size: 12px; color: #555577; margin-top: 2px; }

        .ma-status-select {
          background: #0d0d14;
          border: 1px solid #222233;
          border-radius: 8px;
          padding: 7px 12px;
          color: #ffffff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          outline: none;
          transition: border-color 0.2s;
          min-width: 130px;
        }
        .ma-status-select:focus { border-color: #e94560; }
        .ma-status-select:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      <div className="ma-hero">
        <div className="ma-hero-inner">
          <Link to="/admin" className="ma-back">← Back to Dashboard</Link>
          <p className="section-label">Admin Panel</p>
          <h1 className="page-title">All Appointments</h1>
          <p className="page-subtitle">Monitor and manage every booking on the platform.</p>

          <div className="ma-filter-row">
            {['all', ...STATUSES].map(s => (
              <button key={s}
                className={`ma-filter-btn${filter === s ? ' active' : ''}`}
                onClick={() => setFilter(s)}>
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ma-body">
        {/* Summary Stats */}
        <div className="ma-summary-bar">
          <div className="ma-stat">
            <div className="ma-stat-num">{appts.length}</div>
            <div className="ma-stat-label">Total</div>
          </div>
          {STATUSES.map(s => (
            <div className="ma-stat" key={s}>
              <div className="ma-stat-num">{appts.filter(a => a.status === s).length}</div>
              <div className="ma-stat-label">{s}</div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="empty-icon" style={{ fontSize: 32 }}>⏳</div>
            <p>Loading appointments...</p>
          </div>
        ) : visible.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No appointments found for this filter.</p>
          </div>
        ) : (
          <div className="ma-table-wrap">
            <table className="ma-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Vehicle</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(a => (
                  <tr key={a._id}>
                    <td>
                      <div className="ma-customer-name">{a.customer?.name}</div>
                      <div className="ma-customer-email">{a.customer?.email}</div>
                    </td>
                    <td>{a.service?.name}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {new Date(a.appointmentDate).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td>
                      {a.vehicleInfo?.make} {a.vehicleInfo?.model}
                      {a.vehicleInfo?.licensePlate && <div style={{ fontSize: 12, color: '#555577' }}>{a.vehicleInfo.licensePlate}</div>}
                    </td>
                    <td style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: 16, color: '#e94560', fontWeight: 600 }}>
                      Rs. {a.totalAmount?.toLocaleString()}
                    </td>
                    <td>
                      <span className={`badge ${a.paymentStatus === 'paid' ? 'badge-paid' : 'badge-unpaid'}`}>
                        {a.paymentStatus === 'paid' ? '✓ Paid' : 'Unpaid'}
                      </span>
                    </td>
                    <td>
                      <select
                        className="ma-status-select"
                        value={a.status}
                        disabled={updating === a._id}
                        onChange={e => updateStatus(a._id, e.target.value)}>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}