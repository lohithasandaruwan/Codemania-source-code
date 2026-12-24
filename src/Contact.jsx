import { event } from './data'

const team = [
  ['A1', 'Ravishka Rathnayaka', 'Chairperson', '+94 71 358 1934', 'one@example.com'],
  ['B2', 'Nethum Muthugala', 'Project lead', '+94 76 915 4000', 'two@example.com'],
  ['C3', 'Himansa Alwis', 'Outreach lead', '+94 76 786 1217', 'three@example.com'],
  ['D4', 'Sihas Methdinu', 'Finance lead', '+94 71 375 7766', 'four@example.com'],
]
const links = [['About Codemania', '#about'], ['Event timeline', '#schedule'], ['Rewards', '#rewards'], ['Workshops', '#workshops'], ['Merchandise', '#merchandise'], ['Sponsors & partners', '#sponsors']]
const box = 'mt-2 flex items-center gap-2 text-left break-all rounded-lg border border-white/10 p-2 text-xs hover:border-cyan-400'
const icon = 'size-7 shrink-0 rounded-full bg-cyan-300/10 p-1.5 fill-none stroke-cyan-300 stroke-2'

export default function Contact() {
  return (
    <>
      <div id="contact" className="scroll-mt-24 bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"><span className="text-cyan-300">— 07</span> / Contact the team</p>
          <h2 className="!mb-3 !text-4xl sm:!text-5xl !font-semibold tracking-tight">
            Reach out <span className="font-serif italic font-normal text-sky-300">to us.</span>
          </h2>
          <p className="text-sm text-slate-400">Questions about the event? Get in touch with the organising team.</p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {team.map(([initials, name, role, phone, email]) => (
              <li key={name} className="rounded-2xl border border-white/10 bg-zinc-950 p-4 text-center transition hover:-translate-y-2 hover:border-blue-500">
                <div className="relative mx-auto grid size-16 place-items-center font-black">
                  <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-cyan-300 animate-[spin_3s_linear_infinite]" />
                  {initials}
                </div>
                <p className="mt-4 text-sm font-bold">{name}</p>
                <p className="mb-3 text-xs text-cyan-300">{role}</p>
                <a className={box} href={`tel:${phone.replaceAll(' ', '')}`}>
  <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
    <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
  {phone}
</a>
<a className={box} href={`mailto:${email}`}>
  <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
  {email}
</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-slate-950 px-5 py-10 text-sm text-gray-400">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
          <div>
            <img src="/logo.png" alt={event.name} className="h-20 w-auto -ml-4" />
            <p className="mt-3 leading-6">{event.tagline}</p>
            <p className="mt-4 font-mono text-xs font-bold text-cyan-300">
  <span className="typing">Think. Twice. Code Once.</span>
</p>
          </div>
          <nav aria-label="Footer" className="md:justify-self-center">
            <p className="font-bold text-white">Explore</p>
            {links.map(([label, href]) => (
  <a key={href} href={href} className="group relative mt-3 flex w-fit items-center text-xs text-gray-400 transition-all duration-300 [nav:hover_&]:opacity-40 hover:!opacity-100 hover:translate-x-3 hover:scale-110 hover:text-cyan-300 hover:[text-shadow:0_0_12px_#22d3ee]">
    <span aria-hidden="true" className="absolute -left-4 opacity-0 transition-opacity group-hover:opacity-100">▸</span>
    {label}
    <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-300 group-hover:w-full" />
  </a>
))}
          </nav>
         <div
  className="spot self-start rounded-xl border border-white/10 bg-white/5 p-4"
  onPointerMove={(e) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--x', `${x}px`)
    el.style.setProperty('--y', `${y}px`)
    el.style.transform = `perspective(600px) rotateX(${(0.5 - y / r.height) * 12}deg) rotateY(${(x / r.width - 0.5) * 12}deg)`
  }}
  onPointerLeave={(e) => { e.currentTarget.style.transform = '' }}
>
            <p className="text-xs font-bold text-cyan-300">Ready to build?</p>
            <p className="mt-2 font-bold text-white">Bring your ideas to {event.name}.</p>
            <a href="#schedule" className="mt-4 inline-block rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 px-4 py-2 text-xs font-bold text-black">Explore the event →</a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-gray-500">
  <p>© 2026 {event.name} v.07. All rights reserved. <span className="ml-2 border-l border-white/20 pl-2 font-semibold text-gray-400">Lohitha Sandaruwan</span></p>
  <a href="#" className="hover:text-white">Back to top ↑</a>
</div>
      </footer>
    </>
  )
}