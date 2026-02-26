import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
    }
    document.addEventListener('mousemove', onMove)

    const animate = () => {
      const { mx, my } = pos.current
      pos.current.rx += (mx - pos.current.rx) * 0.12
      pos.current.ry += (my - pos.current.ry) * 0.12

      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px'
        dotRef.current.style.top = my + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = pos.current.rx + 'px'
        ringRef.current.style.top = pos.current.ry + 'px'
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', zIndex: 9999, pointerEvents: 'none',
        width: 10, height: 10,
        background: 'var(--gold)', borderRadius: '50%',
        transform: 'translate(-50%,-50%)',
        mixBlendMode: 'difference',
        transition: 'width 0.3s, height 0.3s',
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', zIndex: 9998, pointerEvents: 'none',
        width: 32, height: 32,
        border: '1.5px solid rgba(200,169,110,0.45)',
        borderRadius: '50%',
        transform: 'translate(-50%,-50%)',
        transition: 'width 0.15s, height 0.15s',
      }} />
    </>
  )
}
