import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styles from './Welcome.module.css'

const TEMPLATES_PREVIEW = [
  { key:'classic',  bg:'linear-gradient(135deg,#141414,#2a2a2a)', icon:'◼', name:'Classic',    desc:'Black & white',    nameColor:'#fff' },
  { key:'neon',     bg:'linear-gradient(135deg,#050518,#0a1628)', icon:'⚡', name:'Neon Pulse', desc:'Electric cyan',    nameColor:'#00fff0', popular:true },
  { key:'fire',     bg:'linear-gradient(135deg,#1a0500,#3d0f00)', icon:'🔥', name:'Inferno',    desc:'Blazing red',      nameColor:'#ff7043' },
  { key:'forest',   bg:'linear-gradient(135deg,#e8f5e9,#a5d6a7)', icon:'🌿', name:'Forest',     desc:'Nature green',     nameColor:'#1b5e20' },
  { key:'galaxy',   bg:'linear-gradient(135deg,#0d0221,#1a0533)', icon:'🌌', name:'Galaxy',     desc:'Cosmic purple',    nameColor:'#b388ff', fav:true },
  { key:'gold',     bg:'linear-gradient(135deg,#1c1200,#3d2b00)', icon:'✦',  name:'Gold Rush',  desc:'Luxury metallic',  nameColor:'#d4a017' },
  { key:'ocean',    bg:'linear-gradient(135deg,#03045e,#0077b6)', icon:'🌊', name:'Ocean',      desc:'Deep sea blue',    nameColor:'#90e0ef' },
  { key:'rose',     bg:'linear-gradient(135deg,#fce4ec,#f8bbd9)', icon:'🌸', name:'Rose Gold',  desc:'Elegant pink',     nameColor:'#c2185b' },
  { key:'midnight', bg:'linear-gradient(135deg,#0a0e1a,#0d1b2a)', icon:'🌙', name:'Midnight',   desc:'Dark elegance',    nameColor:'#90caf9' },
]

export default function Welcome() {
  const marqueeRef = useRef(null)
  const qrArtRef = useRef(null)
  const qrArtLRef = useRef(null)

  useEffect(() => {
    // Build marquee
    if (marqueeRef.current) {
      const words = ['Classic','Neon Pulse','Inferno','Forest','Galaxy','Gold Rush','Ocean','Rose Gold','Midnight']
      const all = [...words,...words,...words,...words]
      marqueeRef.current.innerHTML = all.map(w => `<span>${w}</span>`).join('')
    }
    // Build QR art grids
    ;[qrArtRef, qrArtLRef].forEach((ref, i) => {
      if (!ref.current) return
      const size = i === 0 ? 9 : 7
      ref.current.innerHTML = ''
      for (let j = 0; j < size * size; j++) {
        const d = document.createElement('div')
        d.className = styles.qrCell
        d.style.opacity = Math.random() > 0.45 ? String(Math.random() * 0.5 + 0.5) : '0'
        ref.current.appendChild(d)
      }
    })

    // Smooth scroll for hash links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault()
        document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' })
      })
    })
  }, [])

  return (
    <div className={styles.page}>
      {/* BG */}
      <div className={styles.bgNoise} />
      <div className={styles.bgGrid} />
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />

      <Navbar mode="home" />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.heroLines}>
            <div className={styles.hLine} />
            <div className={styles.hLine} />
            <div className={styles.hLine} />
          </div>

          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>QR Code Studio · Est. 2026</span>
          </div>

          <h1 className={styles.headline}>
            Design QR<br />
            Codes That<br />
            <span className={styles.italic}>Speak</span>{' '}
            <span className={styles.outline}>Louder</span>
          </h1>

          <p className={styles.sub}>
            Nine curated templates. Instant generation. Scannable perfection —
            crafted for brands that refuse to blend in.
          </p>

          <div className={styles.actions}>
            <Link to="/generator" className={styles.btnPrimary}>⚡ Open Studio</Link>
            <a href="#templates" className={styles.btnOutline}>Browse Templates</a>
          </div>

          <div className={styles.stats}>
            {[['9','Templates'],['∞','Generations'],['Free','Forever']].map(([n,l]) => (
              <div key={l} className={styles.stat}>
                <span className={styles.statNum}>{n}</span>
                <span className={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.blobWrap}><div className={styles.blob} /></div>
          <div className={styles.corners}>
            {['tl','tr','bl','br'].map(p => <div key={p} className={`${styles.corner} ${styles['corner_'+p]}`} />)}
          </div>
          {/* Floating QR cards */}
          <div className={styles.floatWrap}>
            <div className={styles.qrStack}>
              {[
                { cls: styles.card1, bg:'linear-gradient(135deg,#1c1200,#3d2b00)', color:'#d4a017', label:'Gold Rush', size:7 },
                { cls: styles.card2, bg:'linear-gradient(135deg,#0d0221,#1a0533)', color:'#b388ff', label:'Galaxy',   size:6 },
                { cls: styles.card3, bg:'linear-gradient(135deg,#050518,#0a1628)', color:'#00fff0', label:'Neon',     size:5 },
              ].map(({ cls, bg, color, label, size }) => (
                <div key={label} className={`${styles.qrMock} ${cls}`} style={{ background: bg }}>
                  <div className={styles.miniQr} style={{ '--dot-color': color }}>
                    {Array.from({ length: size * size }).map((_, i) => {
                      const r = Math.floor(i / size), c = i % size
                      const corner = (r < 2 && c < 2) || (r < 2 && c >= size-2) || (r >= size-2 && c < 2)
                      return <div key={i} className={styles.miniDot} style={{ opacity: corner || Math.random() > 0.45 ? 1 : 0, background: color }} />
                    })}
                  </div>
                  <span className={styles.mockLabel} style={{ color }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.scanOverlay}><div className={styles.scanLine} /></div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className={styles.marqueeBand}>
        <div className={styles.marqueeInner} ref={marqueeRef} />
      </div>

      {/* ── FEATURES ── */}
      <section className={styles.features} id="features">
        <div className={styles.featHeader}>
          <div>
            <div className={styles.featLabel}>Why Justify</div>
            <h2 className={styles.featTitle}>Built for<br /><em>craft &amp; quality</em></h2>
          </div>
          <div className={styles.featCount}>03</div>
        </div>
        <div className={styles.featGrid}>
          {[
            { n:'01', ico:'🎨', h:'9 Unique Templates', p:'Every template is a distinct visual world — from luxury Gold Rush to cosmic Galaxy, fresh Forest to electric Neon.' },
            { n:'02', ico:'⚡', h:'Instant & Reliable',  p:'Powered by Python\'s qrcode engine. Every code is guaranteed scannable. No visual noise, just clean data.' },
            { n:'03', ico:'💾', h:'Print-Ready PNG',     p:'High-resolution output — ready for business cards, posters, menus, or digital campaigns. No watermarks, ever.' },
          ].map(({ n, ico, h, p }, i) => (
            <div key={n} className={styles.featCard} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.featNum}>{n}</div>
              <span className={styles.featIco}>{ico}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TEMPLATES ── */}
      <section className={styles.templatesSection} id="templates">
        <div className={styles.tmplHeader}>
          <h2 className={styles.tmplTitle}>Choose your <em>aesthetic</em></h2>
          <Link to="/generator" className={styles.viewAll}>Open Studio →</Link>
        </div>
        <div className={styles.tmplScroll}>
          {TEMPLATES_PREVIEW.map(t => (
            <Link to="/generator" key={t.key} className={styles.tmplItem} style={{ background: t.bg }}>
              {t.popular && <span className={styles.badge}>Popular</span>}
              {t.fav && <span className={styles.badge}>Fan fav</span>}
              <span className={styles.tmplBigIcon}>{t.icon}</span>
              <div className={styles.tmplName} style={{ color: t.nameColor }}>{t.name}</div>
              <div className={styles.tmplDesc}>{t.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <div className={styles.ctaSection}>
        <div className={styles.ctaText}>
          <div className={styles.ctaEyebrow}>Start creating</div>
          <h2 className={styles.ctaTitle}>Your QR code deserves<br />to look <em>this good</em></h2>
          <p className={styles.ctaSub}>No account. No watermarks. No limits. Beautiful QR codes — generated in seconds.</p>
        </div>
        <Link to="/generator" className={styles.ctaBtn}>
          Open Studio <span className={styles.ctaArrow}>→</span>
        </Link>
      </div>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>Just<span>ify</span></div>
        <div className={styles.footerCopy}>
          Crafted by{' '}
          <a href="https://www.linkedin.com/in/harshil-kholiya-036937271" className={styles.footerLink} target="_blank" rel="noreferrer">
            Harshil Kholiya
          </a>
          {' '}
        </div>
      </footer>
    </div>
  )
}
