import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const glow = useRef(null)
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let x = 0, y = 0, rx = 0, ry = 0, scale = 1, frame, started = false
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const show = (on) => {
      for (const el of [glow, dot, ring]) el.current.style.opacity = on ? 1 : 0
      document.documentElement.classList.toggle('no-cursor', on)
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      if (!started) { rx = x; ry = y; started = true }
      show(true)
      scale = e.target.closest('a, button, summary') ? 1.6 : 1
      dot.current.style.transform = `translate(${x}px, ${y}px)`
      glow.current.style.transform = `translate(${x - 60}px, ${y - 60}px)`
    }
    const follow = () => {
      const speed = calm ? 1 : 0.18
      rx += (x - rx) * speed
      ry += (y - ry) * speed
      ring.current.style.transform = `translate(${rx}px, ${ry}px) scale(${scale})`
      frame = requestAnimationFrame(follow)
    }
    const hide = () => show(false)

    follow()
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('mouseleave', hide)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', hide)
      hide()
    }
  }, [])

  const base = 'pointer-events-none fixed left-0 top-0 opacity-0'
  return (
    <div aria-hidden="true">
      <style>{`.no-cursor, .no-cursor * { cursor: none !important; }`}</style>
      <div ref={glow} className={`${base} z-40 size-[120px] mix-blend-screen bg-[radial-gradient(circle,rgba(30,80,200,0.3),transparent_70%)]`} />
      <div ref={ring} className={`${base} z-[100] -ml-3.5 -mt-3.5 size-7 rounded-full border border-cyan-300/80 shadow-[0_0_10px_#22d3ee]`} />
      <div ref={dot} className={`${base} z-[100] -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-white`} />
    </div>
  )
}