import { useEffect, useState } from 'react'

const logs = [[5, 'booting system'], [30, 'loading modules'], [60, 'compiling ideas'], [90, 'access granted']]

export default function Loader() {
  const [p, setP] = useState(0)
  const [gone, setGone] = useState(() => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const done = p >= 100

  useEffect(() => {
    const id = setInterval(() => setP((v) => Math.min(100, v + 4)), 10)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!done) return
    const id = setTimeout(() => setGone(true), 300)
    return () => clearTimeout(id)
  }, [done])

  if (gone) return null

  const door = 'cyber-bg absolute inset-x-0 h-1/2 transition-transform duration-700 delay-150 border-transparent.'

  return (
    <div onClick={() => setP(100)} className="fixed inset-0 z-[100] overflow-hidden text-white">
      <div className={`${door} top-0 ${done ? '-translate-y-full' : ''}`} />
<div className={`${door} bottom-0 ${done ? 'translate-y-full' : ''}`} />

      <div className={`relative flex h-full flex-col items-center justify-center transition duration-300 ${done ? 'scale-150 opacity-0' : ''}`}>
        <p className="mb-10 bg-gradient-to-r from-white via-cyan-300 to-blue-500 bg-clip-text text-4xl sm:text-6xl font-black uppercase tracking-[0.2em] text-transparent drop-shadow-[0_0_18px_#2563eb]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
  Codemania VII
</p>
        <div className="relative grid size-44 place-items-center">
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-y-cyan-300 shadow-[0_0_30px_#2563eb] animate-spin" />
          <span className="absolute inset-3 rounded-full border-2 border-dashed border-blue-500 animate-[spin_4s_linear_infinite_reverse]" />
          <span className="absolute inset-8 rounded-full border border-transparent border-x-sky-300 animate-[spin_0.7s_linear_infinite]" />
          <span className="font-mono text-3xl font-black [text-shadow:0_0_15px_#22d3ee]">{p}%</span>
        </div>

        <div className="mt-8 h-1 w-64 overflow-hidden rounded bg-white/10">
          <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-300" style={{ width: `${p}%` }} />
        </div>

        <ul className="mt-5 h-24 w-64 font-mono text-xs leading-6 text-cyan-300">
          {logs.filter(([at]) => p >= at).map(([at, text]) => <li key={at}>&gt; {text}</li>)}
        </ul>
      </div>
    </div>
  )
}