import React, { useEffect, useState } from 'react';
import { X, LogOut, Award, Send, Shield } from 'lucide-react';
import {
  fetchAppreciationLeaderboard,
  fetchMe,
  loginMember,
  registerMember,
  sendAppreciation,
  setAuthToken,
} from '../../services/api/interactupClient';

export default function MemberPortalModal({ isOpen, onClose, currentUser, onUserChange, onOpenAdmin }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMsg, setAuthMsg] = useState('');
  const [board, setBoard] = useState({ connected: false, leaderboard: [], logs: [] });
  const [toName, setToName] = useState('');
  const [note, setNote] = useState('');
  const [kudosMsg, setKudosMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    fetchAppreciationLeaderboard().then((res) => {
      if (res.connected && res.ok) {
        setBoard({ connected: true, leaderboard: res.data.leaderboard || [], logs: res.data.logs || [] });
      } else {
        setBoard({ connected: false, leaderboard: [], logs: [] });
      }
    });
    if (!currentUser) {
      fetchMe().then((res) => {
        if (res.ok && res.data?.user) onUserChange(res.data.user);
      });
    }
  }, [isOpen, currentUser, onUserChange]);

  if (!isOpen) return null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthMsg('');
    const res =
      mode === 'register'
        ? await registerMember({ name, email, password })
        : await loginMember({ email, password });
    if (res.ok && res.data?.token) {
      setAuthToken(res.data.token);
      onUserChange(res.data.user);
      setPassword('');
    } else {
      setAuthMsg(res.message || 'Authentication failed.');
    }
  };

  const handleLogout = () => {
    setAuthToken('');
    onUserChange(null);
  };

  const handleKudos = async (e) => {
    e.preventDefault();
    const res = await sendAppreciation({ toName, note });
    if (res.ok) {
      setToName('');
      setNote('');
      setKudosMsg('Appreciation logged.');
      const refreshed = await fetchAppreciationLeaderboard();
      if (refreshed.ok) {
        setBoard({ connected: true, leaderboard: refreshed.data.leaderboard || [], logs: refreshed.data.logs || [] });
      }
    } else {
      setKudosMsg(res.message || 'Unable to log appreciation.');
    }
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Member Portal">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">RBAC Member Portal & Recognition</div>
            <h2 className="drawer-title">{currentUser ? `Welcome, ${currentUser.name}` : 'Member Sign In'}</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close portal">
            <X size={16} />
          </button>
        </div>

        {!currentUser ? (
          <form onSubmit={handleAuth} style={{ display: 'grid', gap: 10 }}>
            <div className="chip-row">
              <button type="button" className={`chip-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
                Sign In
              </button>
              <button type="button" className={`chip-btn ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>
                Create Account
              </button>
            </div>
            {mode === 'register' && (
              <div className="feature-field">
                <label htmlFor="mp-name">Full Name</label>
                <input id="mp-name" className="feature-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div className="feature-field">
              <label htmlFor="mp-email">Email</label>
              <input id="mp-email" type="email" className="feature-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="feature-field">
              <label htmlFor="mp-pass">Password (8+ chars)</label>
              <input id="mp-pass" type="password" minLength={8} className="feature-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
              {mode === 'register' ? 'Register Member' : 'Sign In'}
            </button>
            {authMsg && <div className="drawer-notice" style={{ marginBottom: 0 }}>{authMsg}</div>}
          </form>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="chip-btn active" style={{ cursor: 'default' }}>
              Role: {currentUser.role}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {currentUser.role === 'admin' && (
                <button type="button" className="btn-primary" onClick={onOpenAdmin}>
                  <Shield size={14} /> Open Admin CMS
                </button>
              )}
              <button type="button" className="btn-secondary" onClick={handleLogout}>
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid rgba(34,41,35,0.1)', paddingTop: 12, display: 'grid', gap: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--terracotta)' }}>
            Team Appreciation Leaderboard
          </div>
          {!board.connected ? (
            <div className="drawer-notice" style={{ marginBottom: 0 }}>
              Connect `VITE_API_BASE_URL` (e.g. `http://localhost:4000` with `npm run server`) for live accounts and
              appreciation records. Zero fake leaderboard entries shown.
            </div>
          ) : board.leaderboard.length === 0 ? (
            <p style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>No appreciations logged yet.</p>
          ) : (
            <div style={{ display: 'grid', gap: 6 }}>
              {board.leaderboard.map((row) => (
                <div key={row.name} className="ladder-row" style={{ padding: '8px 12px' }}>
                  <strong style={{ fontSize: 13 }}>{row.name}</strong>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--forest)' }}>
                    <Award size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {row.points} pts
                  </span>
                </div>
              ))}
            </div>
          )}

          {currentUser && (
            <form onSubmit={handleKudos} style={{ display: 'grid', gap: 8 }}>
              <input className="feature-input" placeholder="Peer name to appreciate" value={toName} onChange={(e) => setToName(e.target.value)} required />
              <input className="feature-input" placeholder="What did they help accomplish?" value={note} onChange={(e) => setNote(e.target.value)} required />
              <button type="submit" className="btn-secondary" style={{ justifySelf: 'start' }}>
                <Send size={13} /> Log Peer Appreciation
              </button>
              {kudosMsg && <span style={{ fontSize: 11.5, color: 'var(--forest)' }}>{kudosMsg}</span>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
