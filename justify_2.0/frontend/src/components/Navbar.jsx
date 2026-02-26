import { Link } from 'react-router-dom'

export default function Navbar({ mode = 'home' }) {
  const s = {
    nav: {
      position: 'sticky', top: 0, zIndex: 200,
      padding: '18px 52px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      backdropFilter: 'blur(24px)',
      background: 'rgba(10,10,15,0.82)',
      borderBottom: '1px solid var(--border-gold)',
    },
    logo: {
      fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: '1.5rem',
      color: 'var(--white)', letterSpacing: '-0.5px',
    },
    logoAccent: { color: 'var(--gold)', fontStyle: 'italic' },
    pill: {
      display: 'flex', alignItems: 'center', gap: 7,
      background: 'rgba(200,169,110,0.08)',
      border: '1px solid var(--border-gold)',
      color: 'var(--gold)',
      padding: '6px 16px', borderRadius: 50,
      fontSize: '0.72rem', fontWeight: 500, letterSpacing: '1px',
    },
    dot: {
      width: 6, height: 6, borderRadius: '50%', background: 'var(--teal)',
      animation: 'blink 2s infinite',
    },
  }

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.7)} }
        .back-btn { display:flex;align-items:center;gap:8px;color:var(--muted);font-size:0.8rem;font-weight:500;padding:8px 18px;border-radius:50px;border:1px solid var(--border);transition:all 0.3s; }
        .back-btn:hover { color:var(--gold);border-color:var(--border-gold);background:rgba(200,169,110,0.06); }
        .nav-cta { background:var(--gold);color:var(--ink);padding:9px 22px;border-radius:50px;font-size:0.78rem;font-weight:600;letter-spacing:0.5px;transition:all 0.3s; }
        .nav-cta:hover { background:var(--gold2);transform:translateY(-1px); }
      `}</style>
      <nav style={s.nav}>
        <Link to="/" style={s.logo}>
          Just<span style={s.logoAccent}>ify</span>
        </Link>

        {mode === 'studio' ? (
          <>
            <div style={s.pill}>
              <span style={s.dot} />
              Studio Mode
            </div>
            <Link to="/" className="back-btn">← Home</Link>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
              <a href="#features" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 500, transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
              >Features</a>
              <a href="#templates" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 500, transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
              >Templates</a>
              <Link to="/generator" className="nav-cta">Launch Studio →</Link>
            </div>
          </>
        )}
      </nav>
    </>
  )
}
