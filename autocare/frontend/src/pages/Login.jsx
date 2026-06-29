import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success('Welcome back!');
      navigate(data.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        .auth-root {
          min-height: 100vh;
          background: #0d0d14;
          display: flex;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* ── Left panel ── */
        .auth-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 60px 48px;
          position: relative;
          z-index: 1;
        }
        .auth-left::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(233,69,96,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(26,26,46,0.9) 0%, transparent 70%);
          z-index: -1;
        }

        .brand-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 48px;
          align-self: flex-start;
        }
        .brand-icon {
          width: 40px;
          height: 40px;
          background: #e94560;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        .brand-name {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 700;
          font-size: 22px;
          color: #ffffff;
          letter-spacing: 1px;
        }

        .auth-headline {
          font-family: 'Rajdhani', sans-serif;
          font-size: 52px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.1;
          align-self: flex-start;
          margin-bottom: 16px;
        }
        .auth-headline span {
          color: #e94560;
        }
        .auth-sub {
          color: #8888aa;
          font-size: 15px;
          font-weight: 300;
          align-self: flex-start;
          margin-bottom: 48px;
          line-height: 1.6;
          max-width: 340px;
        }

        /* ── Decorative car graphic ── */
        .deco-ring {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          border: 1px solid rgba(233,69,96,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          animation: spin-slow 20s linear infinite;
        }
        .deco-ring::before {
          content: '';
          position: absolute;
          width: 8px;
          height: 8px;
          background: #e94560;
          border-radius: 50%;
          top: -4px;
          left: 50%;
        }
        .deco-ring-inner {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          border: 1px dashed rgba(233,69,96,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 72px;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .deco-ring-inner { animation: spin-slow-rev 20s linear infinite; }
        @keyframes spin-slow-rev {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }

        /* ── Right panel (form card) ── */
        .auth-right {
          width: 460px;
          min-height: 100vh;
          background: #13131f;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 40px;
          position: relative;
          border-left: 1px solid rgba(255,255,255,0.05);
        }
        .auth-right::before {
          content: '';
          position: absolute;
          top: 0; right: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, transparent, #e94560, transparent);
        }

        .form-card {
          width: 100%;
        }
        .form-title {
          font-family: 'Rajdhani', sans-serif;
          font-size: 32px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 6px;
        }
        .form-subtitle {
          color: #666688;
          font-size: 14px;
          margin-bottom: 36px;
        }

        /* ── Input groups ── */
        .field-group {
          margin-bottom: 20px;
          position: relative;
        }
        .field-label {
          display: block;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #666688;
          margin-bottom: 8px;
        }
        .field-wrapper {
          position: relative;
        }
        .field-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #444466;
          font-size: 16px;
          pointer-events: none;
          transition: color 0.2s;
        }
        .field-input {
          width: 100%;
          background: #0d0d14;
          border: 1px solid #222233;
          border-radius: 10px;
          padding: 14px 16px 14px 44px;
          color: #ffffff;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.25s, box-shadow 0.25s;
          box-sizing: border-box;
        }
        .field-input::placeholder { color: #333355; }
        .field-input:focus {
          border-color: #e94560;
          box-shadow: 0 0 0 3px rgba(233,69,96,0.12);
        }
        .field-input:focus + .field-icon-right,
        .field-input:focus ~ .field-icon { color: #e94560; }

        .toggle-pass {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #444466;
          cursor: pointer;
          font-size: 16px;
          padding: 4px;
          transition: color 0.2s;
        }
        .toggle-pass:hover { color: #e94560; }

        /* ── Submit button ── */
        .submit-btn {
          width: 100%;
          padding: 15px;
          background: #e94560;
          color: white;
          border: none;
          border-radius: 10px;
          font-family: 'Rajdhani', sans-serif;
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 1px;
          cursor: pointer;
          margin-top: 8px;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          position: relative;
          overflow: hidden;
        }
        .submit-btn:hover:not(:disabled) {
          background: #c73652;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(233,69,96,0.35);
        }
        .submit-btn:active:not(:disabled) { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        /* ── Divider ── */
        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
        }
        .divider-line { flex: 1; height: 1px; background: #1e1e2e; }
        .divider-text { color: #333355; font-size: 12px; }

        /* ── Footer link ── */
        .form-footer {
          text-align: center;
          color: #444466;
          font-size: 14px;
        }
        .form-footer a {
          color: #e94560;
          text-decoration: none;
          font-weight: 500;
        }
        .form-footer a:hover { text-decoration: underline; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .auth-left { display: none; }
          .auth-right { width: 100%; border-left: none; padding: 40px 24px; }
        }
      `}</style>

      <div className="auth-root">
        {/* Left Panel */}
        <div className="auth-left">
          <div className="brand-badge">
            <div className="brand-icon">🔧</div>
            <span className="brand-name">AUTOCARE</span>
          </div>
          <h1 className="auth-headline">Drive in.<br /><span>We've got</span><br />the rest.</h1>
          <p className="auth-sub">Book your automobile service in seconds. Professional care, zero hassle.</p>
          <div className="deco-ring">
            <div className="deco-ring-inner">🚗</div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="auth-right">
          <div className="form-card">
            <h2 className="form-title">Welcome back</h2>
            <p className="form-subtitle">Sign in to manage your appointments</p>

            <form onSubmit={handle}>
              <div className="field-group">
                <label className="field-label">Email Address</label>
                <div className="field-wrapper">
                  <span className="field-icon">✉</span>
                  <input
                    className="field-input"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Password</label>
                <div className="field-wrapper">
                  <span className="field-icon">🔒</span>
                  <input
                    className="field-input"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    className="toggle-pass"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? '🙈' : '👁'}
                  </button>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">NEW HERE?</span>
              <div className="divider-line" />
            </div>

            <p className="form-footer">
              Don't have an account? <Link to="/register">Create one free</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}