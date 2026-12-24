import { useEffect, useRef, useState } from 'react'
const tags = ['Registration', 'Online learning', 'Online round', 'Announcement', 'Final', 'Celebration']
const steps = [
  ['1 FEB 2027', 'Registration opens', 'Teams sign up and confirm their members.', 'dots'],
  ['13 FEB 2027', 'Workshops', 'Online sessions to help teams prepare.', 'bars'],
  ['28 FEB 2027', 'Online round', 'Teams build and submit a first version.', 'hours'],
  ['7 MAR 2027', 'Finalists announced', 'The strongest teams move to the final.', 'dots'],
  ['20 MAR 2027', 'Grand final', 'Finalists improve and demo their projects.', 'wave'],
  ['21 MAR 2027', 'Awards', 'Winners are announced and celebrated.', 'stars'],
]

function Extra({ type }) {
  const items = (n) => Array.from({ length: n }, (_, i) => i)
  const delay = (i) => ({ animationDelay: `${i * 0.15}s` })
  return (
    <div aria-hidden="true" className="mt-4 flex h-6 items-center gap-1.5">
      {type === 'dots' && items(8).map(i => <span key={i} style={delay(i)} className="size-3 rounded-full border border-cyan-300 bg-blue-900 animate-pulse" />)}
      {type === 'bars' && items(3).map(i => <span key={i} style={delay(i)} className="h-1.5 flex-1 rounded bg-gradient-to-r from-blue-500 to-cyan-300 animate-pulse" />)}
      {type === 'hours' && items(6).map(i => <span key={i} style={delay(i)} className="flex-1 rounded border border-blue-500 bg-blue-950 text-center text-xs animate-pulse">{i + 1}h</span>)}
      {type === 'wave' && items(24).map(i => <span key={i} style={delay(i)} className="h-5 w-1.5 rounded bg-sky-400 animate-pulse" />)}
      {type === 'stars' && items(5).map(i => <span key={i} style={delay(i)} className="flex-1 text-center text-cyan-300 animate-pulse">✦</span>)}
    </div>
  )
}
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = e.clientX - r.left
  const y = e.clientY - r.top
  el.style.setProperty('--x', `${x}px`)
  el.style.setProperty('--y', `${y}px`)
  el.style.transform = `perspective(700px) rotateX(${(0.5 - y / r.height) * 18}deg) rotateY(${(x / r.width - 0.5) * 18}deg) scale(1.08)`
}
const flat = (e) => { e.currentTarget.style.transform = '' }
const finalDate = new Date('2027-02-06T00:00:00+05:30')

function Countdown() {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const s = Math.max(0, Math.floor((finalDate - now) / 1000))
  const units = [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor(s / 3600) % 24],
    ['Minutes', Math.floor(s / 60) % 60],
    ['Seconds', s % 60],
  ]

  return (
    <div className="mt-8 text-center">
      <p className="text-xs text-gray-400">Grand final starts in</p>
      <div className="mt-3 flex justify-center gap-2 sm:gap-3">
        {units.map(([label, value]) => (
          <div key={label} className="w-16 rounded-lg border border-cyan-800 bg-zinc-950 py-3 shadow-[0_0_15px_#0e749055]">
            <p className="text-2xl font-black tabular-nums">{String(value).padStart(2, '0')}</p>
            <p className="text-[10px] text-gray-400">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
export default function Timeline() {
    const line = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const move = () => {
      const box = line.current.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (window.innerHeight / 2 - box.top) / box.height))
      dot.current.style.top = `${progress * 100}%`
    }
    move()
    window.addEventListener('scroll', move, { passive: true })
    window.addEventListener('resize', move)
    return () => {
      window.removeEventListener('scroll', move)
      window.removeEventListener('resize', move)
    }
  }, [])
  return (
    <div className="moving-grid scroll-mt-24 bg-black px-5 py-20 text-white bg-[linear-gradient(#1e3a8a33_1px,transparent_1px),linear-gradient(90deg,#1e3a8a33_1px,transparent_1px)] bg-[size:40px_40px]">
      <style>{`@keyframes travel { from { top: 0 } to { top: 100% } }`}</style>
      <h2 id="schedule" className="scroll-mt-32 !mb-2 text-center !text-4xl !font-black">Ready to <span className="text-sky-400">build?</span></h2>
      <p className="text-center text-sm text-gray-400">Follow the journey from registration to the final.</p>
      <Countdown />

      <div className="relative mx-auto mt-12 max-w-3xl">
        <div ref={line} className="absolute inset-y-0 left-4 w-px bg-cyan-400 md:left-1/2">
  <span ref={dot} className="absolute -left-1 size-2.5 rounded-full bg-white shadow-[0_0_15px_5px_#3b82f6]" />
</div>
        <ol className="space-y-6">
          {steps.map(([date, title, text, type], i) => (
            <li key={title} className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-10' : 'md:pr-10'}`}>
              <span className={`absolute left-0 top-4 grid size-8 place-items-center rounded-full bg-cyan-300 text-xs font-bold text-black ring-blink ${i % 2 ? 'md:-left-4' : 'md:left-auto md:-right-4'}`}>{i + 1}</span>
              <div onPointerMove={tilt} onPointerLeave={flat} className="card3d moving-border rounded-xl p-5">
                <p className="font-black text-cyan-300">{date}</p>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{text}</p>
                <Extra type={type} />
                <span className="mt-4 inline-block rounded-full border border-white/20 px-3 py-1 text-xs text-gray-300">{tags[i]}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}