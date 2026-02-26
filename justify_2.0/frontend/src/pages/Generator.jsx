import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styles from './Generator.module.css'

export default function Generator() {
  const [templates, setTemplates] = useState({})
  const [selected, setSelected] = useState('classic')
  const [inputText, setInputText] = useState('')
  const [qrImage, setQrImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState({ show: false, msg: '' })

  // Fetch templates from Flask API on mount
  useEffect(() => {
    fetch('/api/templates')
      .then(r => r.json())
      .then(data => {
        setTemplates(data)
        setSelected(Object.keys(data)[0])
      })
      .catch(() => showToast('⚠️ Could not load templates'))
  }, [])

  function showToast(msg) {
    setToast({ show: true, msg })
    setTimeout(() => setToast({ show: false, msg: '' }), 3000)
  }

  async function generateQR() {
    if (!inputText.trim()) { setError('Please enter a URL or text first.'); return }
    setError(''); setLoading(true); setQrImage(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: inputText.trim(), template: selected }),
      })
      const json = await res.json()
      if (!res.ok || json.error) throw new Error(json.error || 'Server error')
      setQrImage(json.image)
      showToast('✦  QR code ready')
    } catch (e) {
      setError(e.message || 'Generation failed. Try again.')
      showToast('✕  Generation failed')
    } finally {
      setLoading(false)
    }
  }

  async function downloadQR() {
    if (!inputText.trim()) return
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: inputText.trim(), template: selected, download: true }),
      })
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = `justify_${selected}.png`; a.click()
      URL.revokeObjectURL(url)
      showToast('✦  Downloaded')
    } catch (e) {
      showToast('✕  Download failed')
    }
  }

  const tmpl = templates[selected]

  return (
    <div className={styles.page}>
      <div className={styles.bgLines} />
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />

      <Navbar mode="studio" />

      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <div className={styles.eyebrow}>Generator Studio</div>
          <h1 className={styles.pageTitle}>Craft your <em>perfect</em> QR</h1>
        </div>
        <div className={styles.stepGuide}>
          {['Content','Template','Generate'].map((s, i) => (
            <div key={s} className={styles.stepPip}>
              <span className={styles.stepNum}>{i + 1}</span>
              {s}
              {i < 2 && <span className={styles.stepDiv} />}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.studio}>

        {/* ── LEFT ── */}
        <div>

          {/* Step 1 */}
          <div className={`${styles.panel} ${inputText ? styles.panelActive : ''}`}>
            <div className={styles.panelAccent} />
            <div className={styles.stepRow}>
              <span className={styles.stepBadge}>I</span>
              <div>
                <div className={styles.stepLabel}>Enter Your Content</div>
                <div className={styles.stepSub}>URL, text, phone, email — anything</div>
              </div>
            </div>
            <div className={styles.inpWrap}>
              <span className={styles.inpIcon}>🔗</span>
              <input
                className={styles.inp}
                type="text"
                placeholder="https://your-link.com or any text…"
                value={inputText}
                maxLength={500}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && generateQR()}
              />
            </div>
            <div className={styles.charRow}>
              <span style={{ color: inputText.length > 420 ? '#e07070' : 'var(--muted)' }}>
                {inputText.length} / 500
              </span>
            </div>
          </div>

          {/* Step 2 */}
          <div className={styles.panel}>
            <div className={styles.panelAccent} />
            <div className={styles.stepRow}>
              <span className={styles.stepBadge}>II</span>
              <div>
                <div className={styles.stepLabel}>Choose a Template</div>
                <div className={styles.stepSub}>9 curated design styles</div>
              </div>
            </div>
            <div className={styles.tmplGrid}>
              {Object.entries(templates).map(([key, t]) => (
                <div
                  key={key}
                  className={`${styles.tCard} ${selected === key ? styles.tCardActive : ''}`}
                  style={{ background: t.cardBg }}
                  onClick={() => setSelected(key)}
                >
                  {selected === key && <span className={styles.tCheck}>✓</span>}
                  <span className={styles.tIco}>{t.icon}</span>
                  <div className={styles.tName}>{t.name}</div>
                  <div className={styles.tDesc}>{t.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className={styles.panel}>
            <div className={styles.panelAccent} />
            <div className={styles.stepRow}>
              <span className={styles.stepBadge}>III</span>
              <div>
                <div className={styles.stepLabel}>Generate</div>
                <div className={styles.stepSub}>Instant high-quality output</div>
              </div>
            </div>
            <button
              className={styles.btnGen}
              onClick={generateQR}
              disabled={loading}
            >
              {loading ? 'Crafting…' : 'Generate QR Code →'}
            </button>
            {error && <div className={styles.errBox}>✕  {error}</div>}
          </div>
        </div>

        {/* ── RIGHT: PREVIEW ── */}
        <div className={styles.previewPanel}>
          <div className={styles.previewHeader}>
            <div className={styles.previewTitle}>
              <span className={styles.liveDot} />
              Live Preview
            </div>
            {tmpl && (
              <div className={styles.tmplChip}>{tmpl.icon} {tmpl.name}</div>
            )}
          </div>

          <div className={`${styles.qrFrame} ${qrImage ? styles.hasQr : ''}`}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerBR} />
            {qrImage && <div className={styles.scanBar} />}

            {!qrImage && !loading && (
              <div className={styles.emptyHint}>
                <div className={styles.emptyIconWrap}>▣</div>
                <p>Enter your content<br />then click <strong>Generate</strong></p>
              </div>
            )}

            {loading && (
              <div className={styles.loaderWrap}>
                <div className={styles.spinOuter}>
                  <div className={styles.spinRing} />
                  <div className={styles.spinInner} />
                </div>
                <p>Crafting your code…</p>
              </div>
            )}

            {qrImage && !loading && (
              <img
                src={qrImage}
                alt="Generated QR Code"
                className={styles.qrImg}
              />
            )}
          </div>

          <button
            className={styles.btnDl}
            onClick={downloadQR}
            disabled={!qrImage}
          >
            ↓ &nbsp; Download PNG
          </button>

          <div className={`${styles.statusBar} ${tmpl ? styles.statusActive : ''}`}>
            {tmpl ? `${tmpl.icon}  ${tmpl.name} — ${tmpl.desc}` : 'Select a template above'}
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className={`${styles.toast} ${toast.show ? styles.toastShow : ''}`}>
        {toast.msg}
      </div>
    </div>
  )
}
