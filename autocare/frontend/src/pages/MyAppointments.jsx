import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';

const statusMap = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  'in-progress':{ label: 'In Progress', cls: 'badge-inprogress' },
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
};

export default function MyAppointments() {
  const [appts, setAppts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(null);

  const fetchData = () =>
    api.get('/appointments/my')
      .then(r => setAppts(r.data))
      .finally(() => setLoading(false));

  useEffect(() => { fetchData(); }, []);

  const pay = async (id) => {
    setPaying(id);
    try {
      await api.put(`/appointments/${id}/pay`);
      toast.success('Payment successful!');
      fetchData();
    } catch { toast.error('Payment failed'); }
    finally { setPaying(null); }
  };

  return (
    <>
      <style>{`
        .myappt-hero {
          background: #13131f;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 48px 32px 36px;
        }
        .myappt-hero-inner { max-width: 1100px; margin: 0 auto; }
        .myappt-body { max-width: 1100px; margin: 0 auto; padding: 40px 32px; }

        .appt-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 20px;
          transition: border-color 0.2s;
        }
        .appt-card:hover { border-color: rgba(233,69,96,0.2); }

        .appt-card-top {
          padding: 22px 24px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .appt-service-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 20px; font-weight: 600;
          color: #ffffff;
          margin-bottom: 6px;
        }
        .appt-meta {
          display: flex; flex-wrap: wrap;
          gap: 16px;
          font-size: 13px;
          color: #555577;
        }
        .appt-meta-item { display: flex; align-items: center; gap: 5px; }
        .appt-badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

        .appt-card-bottom {
          padding: 14px 24px;
          background: rgba(0,0,0,0.2);
          border-top: 1px solid rgba(255,255,255,0.04);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .appt-amount {
          font-family: 'Rajdhani', sans-serif;
          font-size: 22px; font-weight: 700;
          color: #e94560;
        }
        .appt-amount-label {
          font-size: 11px; color: #555577;
          text-transform: uppercase; letter-spacing: 1px;
        }

        .pay-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 10px 22px;
          background: rgba(0,123,255,0.15);
          color: #4da6ff;
          border: 1px solid rgba(0,123,255,0.25);
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        }
        .pay-btn:hover:not(:disabled) { background: rgba(0,123,255,0.25); }
        .pay-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .appt-skeleton {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          height: 120px;
          margin-bottom: 20px;
          position: relative;
          overflow: hidden;
        }
        .appt-skeleton::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%);
          animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
          from { transform: translateX(-100%); }
          to   { transform: translateX(100%); }
        }
      `}</style>

      <div className="myappt-hero">
        <div className="myappt-hero-inner">
          <p className="section-label">My Account</p>
          <h1 className="page-title">My Appointments</h1>
          <p className="page-subtitle">Track your bookings and manage payments here.</p>
        </div>
      </div>

      <div className="myappt-body">
        {loading ? (
          <>
            <div className="appt-skeleton" />
            <div className="appt-skeleton" />
            <div className="appt-skeleton" />
          </>
        ) : appts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>No appointments yet. Book your first service!</p>
            <a href="/services"><button className="btn-primary">Browse Services →</button></a>
          </div>
        ) : (
          appts.map(a => {
            const s = statusMap[a.status] || { label: a.status, cls: '' };
            return (
              <div className="appt-card" key={a._id}>
                <div className="appt-card-top">
                  <div>
                    <div className="appt-service-name">{a.service?.name}</div>
                    <div className="appt-meta">
                      <span className="appt-meta-item">📅 {new Date(a.appointmentDate).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                      <span className="appt-meta-item">🚗 {a.vehicleInfo?.make} {a.vehicleInfo?.model}</span>
                      {a.vehicleInfo?.licensePlate && <span className="appt-meta-item">🔢 {a.vehicleInfo.licensePlate}</span>}
                      {a.notes && <span className="appt-meta-item">📝 {a.notes}</span>}
                    </div>
                  </div>
                  <div className="appt-badges">
                    <span className={`badge ${s.cls}`}>{s.label}</span>
                    <span className={`badge ${a.paymentStatus === 'paid' ? 'badge-paid' : 'badge-unpaid'}`}>
                      {a.paymentStatus === 'paid' ? '✓ Paid' : 'Unpaid'}
                    </span>
                  </div>
                </div>
                <div className="appt-card-bottom">
                  <div>
                    <div className="appt-amount-label">Total</div>
                    <div className="appt-amount">Rs. {a.totalAmount?.toLocaleString()}</div>
                  </div>
                  {a.paymentStatus === 'unpaid' && a.status !== 'cancelled' && (
                    <button className="pay-btn" onClick={() => pay(a._id)} disabled={paying === a._id}>
                      💳 {paying === a._id ? 'Processing...' : 'Pay Now (Mock)'}
                    </button>
                  )}
                  {a.paymentStatus === 'paid' && (
                    <span style={{ fontSize: 13, color: '#28a745' }}>✓ Payment complete</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}