import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

export default function BookAppointment() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    appointmentDate: '',
    vehicleInfo: { make: '', model: '', year: '', licensePlate: '' },
    notes: '',
  });

  useEffect(() => {
    api.get('/services').then(r => setService(r.data.find(s => s._id === serviceId)));
  }, [serviceId]);

  const setV = (field, val) =>
    setForm({ ...form, vehicleInfo: { ...form.vehicleInfo, [field]: val } });

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/appointments', { serviceId, ...form });
      toast.success('Appointment booked successfully!');
      navigate('/my-appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setLoading(false); }
  };

  return (
    <>
      <style>{`
        .book-root {
          min-height: calc(100vh - 64px);
          background: var(--bg-deep);
          padding: 48px 32px;
        }
        .book-inner {
          max-width: 680px;
          margin: 0 auto;
        }
        .book-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
          font-size: 13px;
          cursor: pointer;
          background: none;
          border: none;
          margin-bottom: 32px;
          padding: 0;
          transition: color 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .book-back:hover { color: #e94560; }

        .service-summary {
          background: #13131f;
          border: 1px solid rgba(233,69,96,0.2);
          border-radius: 14px;
          padding: 20px 24px;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .ss-left { display: flex; align-items: center; gap: 16px; }
        .ss-icon {
          width: 48px; height: 48px;
          background: rgba(233,69,96,0.1);
          border: 1px solid rgba(233,69,96,0.2);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 24px; flex-shrink: 0;
        }
        .ss-name {
          font-family: 'Rajdhani', sans-serif;
          font-size: 18px; font-weight: 600; color: #ffffff;
        }
        .ss-duration { font-size: 13px; color: #666688; margin-top: 2px; }
        .ss-price {
          font-family: 'Rajdhani', sans-serif;
          font-size: 26px; font-weight: 700; color: #e94560;
          white-space: nowrap;
        }

        .book-form-card {
          background: #13131f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          overflow: hidden;
        }
        .book-form-section {
          padding: 28px 28px 8px;
        }
        .book-section-head {
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px; font-weight: 600;
          color: #ffffff;
          margin-bottom: 20px;
          display: flex; align-items: center; gap: 10px;
        }
        .book-section-head::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.05);
        }

        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .book-form-footer {
          padding: 24px 28px;
          background: rgba(0,0,0,0.2);
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .bff-total { display: flex; flex-direction: column; gap: 2px; }
        .bff-label { font-size: 12px; color: #555577; text-transform: uppercase; letter-spacing: 1px; }
        .bff-amount {
          font-family: 'Rajdhani', sans-serif;
          font-size: 28px; font-weight: 700; color: #ffffff;
        }
        .bff-amount span { color: #e94560; }

        @media (max-width: 600px) {
          .two-col { grid-template-columns: 1fr; }
          .service-summary { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="book-root">
        <div className="book-inner">
          <button className="book-back" onClick={() => navigate(-1)}>← Back to Services</button>

          <p className="section-label">Book Appointment</p>
          <h1 className="page-title" style={{ marginBottom: 8 }}>Reserve Your Slot</h1>
          <p className="page-subtitle" style={{ marginBottom: 28 }}>Fill in the details below to confirm your booking.</p>

          {service && (
            <div className="service-summary">
              <div className="ss-left">
                <div className="ss-icon">🔧</div>
                <div>
                  <div className="ss-name">{service.name}</div>
                  <div className="ss-duration">⏱ {service.duration} · {service.category}</div>
                </div>
              </div>
              <div className="ss-price">Rs. {service.price?.toLocaleString()}</div>
            </div>
          )}

          <div className="book-form-card">
            <form onSubmit={handle}>
              {/* Date & Time */}
              <div className="book-form-section">
                <div className="book-section-head">📅 Appointment Date & Time</div>
                <div className="field-group">
                  <label className="field-label">Select Date & Time</label>
                  <div className="field-wrapper">
                    <span className="field-icon">🗓</span>
                    <input className="field-input" type="datetime-local" required
                      value={form.appointmentDate}
                      onChange={e => setForm({ ...form, appointmentDate: e.target.value })} />
                  </div>
                </div>
              </div>

              <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 28px' }} />

              {/* Vehicle Info */}
              <div className="book-form-section">
                <div className="book-section-head">🚗 Vehicle Information</div>
                <div className="two-col">
                  <div className="field-group">
                    <label className="field-label">Car Make</label>
                    <div className="field-wrapper">
                      <span className="field-icon">🏭</span>
                      <input className="field-input" placeholder="e.g. Toyota" required
                        value={form.vehicleInfo.make}
                        onChange={e => setV('make', e.target.value)} />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Car Model</label>
                    <div className="field-wrapper">
                      <span className="field-icon">🚙</span>
                      <input className="field-input" placeholder="e.g. Corolla"
                        value={form.vehicleInfo.model}
                        onChange={e => setV('model', e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="two-col">
                  <div className="field-group">
                    <label className="field-label">Year</label>
                    <div className="field-wrapper">
                      <span className="field-icon">📅</span>
                      <input className="field-input" type="number" placeholder="e.g. 2020"
                        value={form.vehicleInfo.year}
                        onChange={e => setV('year', e.target.value)} />
                    </div>
                  </div>
                  <div className="field-group">
                    <label className="field-label">License Plate</label>
                    <div className="field-wrapper">
                      <span className="field-icon">🔢</span>
                      <input className="field-input" placeholder="e.g. ABC-123"
                        value={form.vehicleInfo.licensePlate}
                        onChange={e => setV('licensePlate', e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 28px' }} />

              {/* Notes */}
              <div className="book-form-section" style={{ paddingBottom: 24 }}>
                <div className="book-section-head">📝 Additional Notes</div>
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <div className="field-wrapper">
                    <span className="field-icon" style={{ top: 18 }}>✏️</span>
                    <textarea className="field-textarea" placeholder="Anything we should know? (optional)"
                      value={form.notes}
                      onChange={e => setForm({ ...form, notes: e.target.value })} />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="book-form-footer">
                <div className="bff-total">
                  <span className="bff-label">Total Amount</span>
                  <span className="bff-amount">
                    Rs. <span>{service?.price?.toLocaleString() || '—'}</span>
                  </span>
                </div>
                <button type="submit" className="btn-primary"
                  style={{ fontSize: 16, padding: '13px 32px' }}
                  disabled={loading}>
                  {loading ? 'Booking...' : 'Confirm Booking →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}