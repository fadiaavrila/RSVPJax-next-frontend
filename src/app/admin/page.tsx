'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface RSVP {
  id: number;
  memberType: 'VIP' | 'Reguler';
  nama: string;
  instansi: string;
  email: string;
  nomorTelepon: string;
  jumlahPax: number;
  createdAt: string;
}

function initials(name: string) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isLoggedIn) fetchRSVPs();
  }, [isLoggedIn]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) {
        setIsLoggedIn(true);
      } else {
        const data = await response.json();
        setLoginError(data.error || 'Login gagal');
      }
    } catch {
      setLoginError('Terjadi kesalahan server');
    }
  };

  const fetchRSVPs = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/rsvp');
      if (!response.ok) throw new Error('Gagal mengambil data');
      const data = await response.json();
      setRsvps(data);
    } catch {
      setError('Terjadi kesalahan saat memuat data.');
    } finally {
      setLoading(false);
    }
  };

  const totalPax = rsvps.reduce((sum, r) => sum + r.jumlahPax, 0);
  const totalVIP = rsvps.filter(r => r.memberType === 'VIP').length;
  const totalReguler = rsvps.filter(r => r.memberType === 'Reguler').length;

  const stats = [
    { label: 'Total RSVP', value: rsvps.length, color: '#22c55e', bg: 'rgba(34,197,94,0.1)', icon: '👥' },
    { label: 'Total Pax', value: totalPax, color: '#22d3ee', bg: 'rgba(34,211,238,0.1)', icon: '✅' },
    { label: 'Tamu VIP', value: totalVIP, color: '#a855f7', bg: 'rgba(168,85,247,0.1)', icon: '👑' },
    { label: 'Tamu Reguler', value: totalReguler, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', icon: '🎟️' },
  ];

  /* ─── styles ─── */
  const s = {
    page: {
      minHeight: '100vh',
      background: '#0f1117',
      color: '#f1f5f9',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    } as React.CSSProperties,

    /* LOGIN */
    loginWrap: {
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#0f1117', padding: '20px',
    } as React.CSSProperties,
    loginCard: {
      background: '#161b27', border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '20px', padding: '44px 40px', width: '100%', maxWidth: '400px',
      animation: 'fadeUp .4s ease',
    } as React.CSSProperties,
    loginLogo: {
      width: '44px', height: '44px', background: 'rgba(34,197,94,0.12)',
      borderRadius: '10px', display: 'flex', alignItems: 'center',
      justifyContent: 'center', margin: '0 auto 20px',
      border: '1px solid rgba(34,197,94,0.25)', fontSize: '20px',
    } as React.CSSProperties,
    loginTitle: { textAlign: 'center', fontSize: '22px', fontWeight: 800, marginBottom: '6px' } as React.CSSProperties,
    loginSub: { textAlign: 'center', fontSize: '13px', color: '#94a3b8', marginBottom: '32px' } as React.CSSProperties,
    fieldLabel: {
      fontSize: '11px', fontWeight: 700, color: '#94a3b8',
      textTransform: 'uppercase', letterSpacing: '.06em', display: 'block', marginBottom: '6px',
    } as React.CSSProperties,
    input: {
      width: '100%', background: '#1e2535', border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '10px', padding: '11px 14px', fontSize: '15px',
      color: '#f1f5f9', fontFamily: 'inherit', outline: 'none',
      marginBottom: '14px', display: 'block',
    } as React.CSSProperties,
    btnPrimary: {
      width: '100%', padding: '13px', background: '#22c55e', color: '#0a1205',
      fontSize: '15px', fontWeight: 700, borderRadius: '10px',
      fontFamily: 'inherit', cursor: 'pointer', border: 'none',
      marginTop: '8px', transition: 'background .2s',
    } as React.CSSProperties,
    errMsg: {
      fontSize: '13px', color: '#f87171', padding: '10px 14px',
      background: 'rgba(248,113,113,.08)', borderRadius: '8px',
      border: '1px solid rgba(248,113,113,.2)', textAlign: 'center',
      marginBottom: '10px',
    } as React.CSSProperties,

    /* DASHBOARD */
    dashboard: { padding: '32px 28px', maxWidth: '1080px', margin: '0 auto' } as React.CSSProperties,
    topbar: {
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px',
    } as React.CSSProperties,
    h1: {
      fontSize: '26px', fontWeight: 800, marginBottom: '4px',
      background: 'linear-gradient(135deg,#f1f5f9 50%,#94a3b8)',
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    } as React.CSSProperties,
    subTitle: { fontSize: '13px', color: '#94a3b8' } as React.CSSProperties,
    liveBadge: {
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      background: 'rgba(34,197,94,.1)', border: '1px solid rgba(34,197,94,.25)',
      borderRadius: '20px', padding: '3px 10px', fontSize: '11px',
      fontWeight: 600, color: '#22c55e', marginTop: '8px',
    } as React.CSSProperties,
    liveDot: {
      width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e',
    } as React.CSSProperties,
    btnGhost: {
      background: '#1e2535', border: '1px solid rgba(255,255,255,0.12)',
      color: '#94a3b8', padding: '9px 18px', borderRadius: '10px',
      fontFamily: 'inherit', fontSize: '13px', fontWeight: 600,
      cursor: 'pointer', transition: 'background .2s',
    } as React.CSSProperties,

    statsGrid: {
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px', marginBottom: '32px',
    } as React.CSSProperties,
    statCard: {
      background: '#161b27', border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '14px', padding: '20px 22px',
    } as React.CSSProperties,
    statIconBox: (bg: string) => ({
      width: '34px', height: '34px', borderRadius: '8px', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '16px', marginBottom: '14px',
    } as React.CSSProperties),
    statLabel: {
      fontSize: '11px', fontWeight: 700, color: '#94a3b8',
      textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px',
    } as React.CSSProperties,
    statVal: (color: string) => ({
      fontSize: '30px', fontWeight: 800, fontFamily: "'DM Mono', monospace",
      color, lineHeight: 1,
    } as React.CSSProperties),

    tableCard: {
      background: '#161b27', border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '14px', overflow: 'hidden',
    } as React.CSSProperties,
    tableHead: {
      padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    } as React.CSSProperties,
    tableTitle: { fontSize: '15px', fontWeight: 700 } as React.CSSProperties,
    tableCount: { fontSize: '12px', color: '#94a3b8', marginTop: '2px' } as React.CSSProperties,
    btnRefresh: {
      background: 'none', border: '1px solid rgba(255,255,255,0.12)',
      color: '#22c55e', fontFamily: 'inherit', fontSize: '12px', fontWeight: 600,
      padding: '6px 14px', borderRadius: '8px', cursor: 'pointer',
    } as React.CSSProperties,
    th: {
      padding: '12px 20px', fontSize: '11px', fontWeight: 700,
      color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.07em',
      whiteSpace: 'nowrap',
    } as React.CSSProperties,
    td: { padding: '14px 20px', verticalAlign: 'middle' as const },
    badgeVIP: {
      display: 'inline-flex', padding: '3px 10px', borderRadius: '20px',
      fontSize: '10px', fontWeight: 800, letterSpacing: '.04em',
      background: 'rgba(168,85,247,0.12)', color: '#a855f7',
      border: '1px solid rgba(168,85,247,.25)',
    } as React.CSSProperties,
    badgeReg: {
      display: 'inline-flex', padding: '3px 10px', borderRadius: '20px',
      fontSize: '10px', fontWeight: 800, letterSpacing: '.04em',
      background: 'rgba(59,130,246,0.12)', color: '#3b82f6',
      border: '1px solid rgba(59,130,246,.25)',
    } as React.CSSProperties,
    avatar: {
      width: '34px', height: '34px', borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '11px', fontWeight: 800, background: '#252d40',
      color: '#94a3b8', border: '1px solid rgba(255,255,255,0.12)',
      flexShrink: 0 as const,
    } as React.CSSProperties,
    namaText: { fontWeight: 600, fontSize: '14px' } as React.CSSProperties,
    instText: { fontSize: '12px', color: '#94a3b8', marginTop: '2px' } as React.CSSProperties,
    emailText: { fontSize: '12px', fontFamily: "'DM Mono', monospace" } as React.CSSProperties,
    phoneText: { fontSize: '11px', color: '#94a3b8', fontFamily: "'DM Mono', monospace", marginTop: '2px' } as React.CSSProperties,
    paxText: {
      fontSize: '15px', fontWeight: 800, fontFamily: "'DM Mono', monospace",
      color: '#22c55e', textAlign: 'center' as const,
    } as React.CSSProperties,
    timeText: { fontSize: '12px', color: '#94a3b8', fontFamily: "'DM Mono', monospace", whiteSpace: 'nowrap' as const } as React.CSSProperties,
    emptyState: { padding: '60px', textAlign: 'center' as const, color: '#94a3b8', fontSize: '14px' } as React.CSSProperties,
    footerLink: { marginTop: '28px', textAlign: 'center' as const, fontSize: '12px', color: '#475569' } as React.CSSProperties,
  };

  /* ─── LOGIN VIEW ─── */
  if (!isLoggedIn) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
          @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
          * { box-sizing: border-box; }
          input::placeholder { color: #475569; }
          input:focus { border-color: #22c55e !important; }
          button:hover { opacity: .9; }
        `}</style>
        <div style={{ ...s.page, ...s.loginWrap }}>
          <div style={s.loginCard}>
            <div style={s.loginLogo}>🛡️</div>
            <h2 style={s.loginTitle}>Admin Panel</h2>
            <p style={s.loginSub}>JaxLab RSVP Management</p>
            <form onSubmit={handleLogin}>
              <label style={s.fieldLabel}>Username</label>
              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                style={s.input}
                required
              />
              <label style={s.fieldLabel}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={s.input}
                required
              />
              {loginError && <p style={s.errMsg}>{loginError}</p>}
              <button type="submit" style={s.btnPrimary}>
                Masuk ke Dashboard →
              </button>
            </form>
            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <Link href="/" style={{ color: '#64748b', fontSize: '12px', textDecoration: 'none' }}>
                ← Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ─── DASHBOARD VIEW ─── */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        tbody tr:hover { background: rgba(255,255,255,0.025); }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.85)} }
      `}</style>
      <div style={{ ...s.page, animation: 'fadeUp .4s ease' }}>
        <div style={s.dashboard}>

          {/* Topbar */}
          <div style={s.topbar}>
            <div>
              <h1 style={s.h1}>Dashboard RSVP</h1>
              <p style={s.subTitle}>Monitoring tamu konfirmasi JaxLab</p>
              <div style={s.liveBadge}>
                <span style={{ ...s.liveDot, animation: 'pulse 1.5s infinite' }} />
                Live
              </div>
            </div>
            <button
              style={s.btnGhost}
              onClick={() => { setIsLoggedIn(false); setRsvps([]); }}
            >
              Logout
            </button>
          </div>

          {/* Stats */}
          <div style={s.statsGrid}>
            {stats.map((st, i) => (
              <div key={i} style={s.statCard}>
                <div style={s.statIconBox(st.bg)}>{st.icon}</div>
                <p style={s.statLabel}>{st.label}</p>
                <p style={s.statVal(st.color)}>{st.value}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div style={s.tableCard}>
            <div style={s.tableHead}>
              <div>
                <p style={s.tableTitle}>Daftar Kehadiran</p>
                <p style={s.tableCount}>{rsvps.length} tamu terdaftar</p>
              </div>
              <button style={s.btnRefresh} onClick={fetchRSVPs}>⟳ Refresh</button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              {loading ? (
                <div style={s.emptyState}>Memuat data…</div>
              ) : error ? (
                <div style={{ ...s.emptyState, color: '#f87171' }}>{error}</div>
              ) : rsvps.length === 0 ? (
                <div style={s.emptyState}>Belum ada data konfirmasi.</div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ background: '#1e2535' }}>
                      <th style={s.th}>Tipe</th>
                      <th style={s.th}>Tamu</th>
                      <th style={s.th}>Kontak</th>
                      <th style={{ ...s.th, textAlign: 'center' }}>Pax</th>
                      <th style={s.th}>Waktu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map(rsvp => (
                      <tr key={rsvp.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={s.td}>
                          <span style={rsvp.memberType === 'VIP' ? s.badgeVIP : s.badgeReg}>
                            {rsvp.memberType}
                          </span>
                        </td>
                        <td style={s.td}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={s.avatar}>{initials(rsvp.nama)}</div>
                            <div>
                              <div style={s.namaText}>{rsvp.nama}</div>
                              <div style={s.instText}>{rsvp.instansi}</div>
                            </div>
                          </div>
                        </td>
                        <td style={s.td}>
                          <div style={s.emailText}>{rsvp.email}</div>
                          <div style={s.phoneText}>{rsvp.nomorTelepon}</div>
                        </td>
                        <td style={{ ...s.td, ...s.paxText }}>{rsvp.jumlahPax}</td>
                        <td style={{ ...s.td, ...s.timeText }}>
                          {new Date(rsvp.createdAt).toLocaleString('id-ID', {
                            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <div style={s.footerLink}>
            <Link href="/" style={{ color: '#64748b', textDecoration: 'none', fontSize: '13px' }}>
              ← Kembali ke Form RSVP
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}