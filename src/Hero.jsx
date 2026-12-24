import { useEffect, useRef, useState } from 'react'
import { event } from './data'
import Mascot from './Mascot'
import * as React from 'react'

const links = [['Timeline', '#schedule'], ['Workshops', '#workshops'], ['Rewards', '#rewards'], ['Sponsors', '#sponsors']]
const target = new Date('2027-01-15T18:00:00+05:30')

function WorkshopCountdown() {
  const [now, setNow] = React.useState(Date.now())

  React.useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.max(0, Math.floor((target - now) / 60000))
  const units = [
    ['Days', Math.floor(minutes / 1440)],
    ['Hours', Math.floor(minutes / 60) % 24],
    ['Minutes', minutes % 60],
  ]

  return (
    <div className="mt-10 text-center">
      <p className="text-xs text-gray-400">Workshop 01 starts in</p>
      <div className="mt-3 flex justify-center gap-2">
        {units.map(([label, value]) => (
          <div key={label} className="w-[72px] rounded-xl border border-blue-500/30 bg-slate-950/80 py-3 shadow-[inset_0_0_20px_#1d4ed833]">
            <p className="text-3xl font-black tabular-nums text-white">{String(value).padStart(2, '0')}</p>
            <p className="mt-1 text-[10px] text-gray-500">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
export default function Hero() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const bar = useRef(null)

useEffect(() => {
  const ids = ['about', 'schedule', 'rewards', 'workshops', 'merchandise', 'sponsors', 'faq', 'contact']
  const update = () => {
    const nav = bar.current
    const max = document.documentElement.scrollHeight - window.innerHeight
    let place = 'home'
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top < window.innerHeight / 2) place = id
    })
    nav.dataset.place = place
    nav.style.setProperty('--p', max > 0 ? window.scrollY / max : 0)
    nav.classList.toggle('code-nav-small', window.scrollY > 80)
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  return () => window.removeEventListener('scroll', update)
}, [])
  return (
    <header className="relative overflow-hidden bg-black text-white min-h-svh px-4 pt-3">
      {/* floating menu */}
      <nav ref={bar} className="code-nav fixed top-3 inset-x-4 z-50 mx-auto max-w-5xl rounded-3xl border border-white/15 bg-slate-950 px-5 py-2 flex flex-wrap items-center justify-between">  
        <a href="#top" className="font-black text-xl"><a href="#top"><img src="/logo.png" alt={event.name} className="h-16 w-auto origin-left scale-150" /></a></a>
        <button className="sm:hidden p-2" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-8`}>
          {links.map(([label, href]) => (
            <li key={href}><a href={href} onClick={close} className="block py-2 text-slate-300 hover:text-white">{label}</a></li>
          ))}
          <li><a href="#contact" onClick={close} className="block rounded-full bg-sky-400 px-5 py-2 text-center font-semibold text-black">Contact</a></li>
        </ul>
      </nav>

      {/* blue glow and floor grid */}
      <div aria-hidden="true" className="absolute right-0 top-1/4 size-96 rounded-full bg-blue-700/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -inset-x-1/2 bottom-0 h-48 origin-bottom [transform:perspective(300px)_rotateX(55deg)] bg-[linear-gradient(#1e3a8a66_1px,transparent_1px),linear-gradient(90deg,#1e3a8a66_1px,transparent_1px)] bg-[size:60px_40px]" />

      <div className="relative mx-auto max-w-4xl text-center pt-16 pb-24">
        <p aria-hidden="true" className="font-mono text-6xl sm:text-8xl text-sky-400"><Mascot /></p>
        <h1 className="mt-15 font-black leading-none tracking-tight text-[clamp(2.75rem,10vw,8rem)]">
          <span className="block [text-shadow:6px_-6px_0_#1e40af]">Think Twice.</span>
          <span className="block bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-500 bg-clip-text text-transparent">Code Once.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-slate-400 leading-7">{event.tagline}</p>
        <div className="mt-11 flex flex-col sm:flex-row justify-center gap-3">
          <a href="#contact" className="rounded-lg bg-white px-9 py-3 font-bold text-black">Register</a>
          <a href="#faq" className="rounded-lg border border-white/25 px-9 py-3 font-bold">Delegate Guide</a>
        </div>
        <WorkshopCountdown />
      </div>
    </header>
  )
}
