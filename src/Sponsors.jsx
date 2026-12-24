import { event } from './data'

const sponsors = ['Vitalhub', 'Ideamart', 'Aqcellor', 'Atos', 'P&P Printers']
const steps = ['Plan', 'Code', 'Test', 'Ship']
const css = `
@keyframes slide { to { transform: translateX(-50%) } }
@keyframes flow { 10%, 12% { left: 0 } 87%, 100% { left: 100% } }
@keyframes step { 0%, 30%, 100% { border-color: #ffffff22; box-shadow: none } 12% { border-color: #67e8f9; box-shadow: 0 0 20px #3b82f6 } }
`

function Row({ reverse }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <ul className="flex w-max py-2" style={{ animation: `slide 25s linear infinite ${reverse ? 'reverse' : ''}` }}>
        {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((name, i) => (
          <li key={i} className="mr-3 rounded-xl border border-white/10 bg-zinc-950 px-6 py-4 text-sm font-bold text-gray-300">
            <span className="mr-2 text-cyan-300">◆</span>{name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Sponsors() {
  return (
    <div id="sponsors" className="scroll-mt-24 bg-[radial-gradient(ellipse_at_left,#05101a,#040a14_55%,#03070f)] px-5 py-20 text-white">
      <style>{css}</style>
      <div className="mx-auto max-w-4xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"><span className="text-cyan-300">— 05</span> / Our sponsors</p>
        <h2 className="!text-4xl sm:!text-5xl !font-semibold tracking-tight">
          Ideas grow
          <span className="block font-serif italic font-normal text-sky-300">with good partners.</span>
        </h2>

        <h3 className="mt-8 mb-4 text-center text-3xl font-black">Sponsors and partners</h3>
        <Row />
        <Row reverse />

        <div aria-hidden="true" className="relative mx-auto mt-16 size-40 overflow-hidden rounded-full border border-blue-700 bg-[repeating-radial-gradient(circle,transparent_0_25px,#1e40af66_26px)]">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_75%,#22d3ee88)] animate-[spin_4s_linear_infinite]" />
          <span className="absolute left-6 top-14 size-2.5 rounded-full bg-cyan-300 animate-pulse" />
        </div>
        <p className="mt-6 text-center text-3xl font-black">Building what comes next.</p>
        <p className="mt-2 text-center text-sm text-gray-400">Partner announcements coming soon.</p>

        <div className="moving-border mt-20 rounded-2xl px-5 py-10 text-center">
          <ol className="relative mx-auto flex w-fit gap-6 sm:gap-12">
  <li aria-hidden="true" className="absolute inset-x-6 top-1/2 h-px bg-blue-900">
    <span className="absolute -top-px h-[3px] w-10 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_12px_3px_#3b82f6] [animation:flow_4s_linear_infinite]" />
  </li>
  {steps.map((s, i) => (
    <li key={s} style={{ animation: `step 4s infinite ${i}s` }} className="relative rounded-lg border border-white/10 bg-zinc-950 px-3 py-1 text-xs font-bold">{s}</li>
  ))}
</ol>
          <p className="mt-6 text-3xl font-black">Be part of something new.</p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-400">CodeMania Version VII marks a new chapter in Sri Lanka's competitive programming landscape, introducing an Agentic AI-focused hackathon experience. Bringing together undergraduates from state and non-state universities, this edition challenges the next generation of innovators to move beyond traditional coding and build intelligent, autonomous solutions to real-world problems.
Be part of this journey and help shape the future of technology and innovation in Sri Lanka.
</p>
          <a href={`mailto:${event.email}`} className="cta-btn group mt-6 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:scale-105">
  Partner with us
  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
</a>
        </div>
      </div>
    </div>
  )
}