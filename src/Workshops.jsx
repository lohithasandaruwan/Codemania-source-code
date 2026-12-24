const sessions = ['Getting started', 'Working as a team', 'Build and demo']
const title = '!mb-3 !text-4xl sm:!text-5xl !font-semibold tracking-tight'
const accent = 'font-serif italic font-normal text-sky-300'

export default function Workshops() {
  return (
    <div className="bg-black px-5 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <div id="workshops" className="scroll-mt-24">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-slate-400">
  <span className="h-px w-4 bg-cyan-100" />
  <span className="text-cyan-600">03</span> / Workshop series / 23 January 2027
</p>
          <h2 className={title}>Level up your <span className={accent}>skills.</span></h2>
          <p className="max-w-md text-sm leading-6 text-slate-400">Three online sessions to help you prepare before the competition.</p>

          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-4">
            {sessions.map((name, i) => (
              <li key={name} className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-cyan-300 text-xs font-bold text-black shadow-[0_0_20px_#22d3ee]">{i + 1}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-blue-500 to-cyan-300" />
                </div>
                <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-zinc-950 p-5 transition hover:-translate-y-1 hover:border-cyan-400">
                  <h3 className="font-bold">{name}</h3>
                  <p className="mt-2 text-xs text-gray-400">Online session, date to be announced</p>
                  <p className="mt-8 text-xs text-cyan-300">● Details coming soon</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
<p id="merchandise" className="mt-28 mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
  <span className="h-px w-4 bg-cyan-300" />
  <span className="text-cyan-300">04</span> / Event collection
</p>
        <h2 className={title}>Wear the <span className={accent}>challenge.</span></h2>
        <p className="text-sm text-slate-400">Our event merchandise is on its way.</p>

        <div className="shine mt-6 rounded-2xl border border-white/10 px-5 py-14 text-center bg-[radial-gradient(circle_at_top_left,#172554,transparent_50%),radial-gradient(circle_at_bottom_right,#083344,transparent_50%)]">
          <svg viewBox="0 0 140 140" aria-hidden="true" className="float-shirt mx-auto w-36 drop-shadow-[0_0_20px_#0891b2]">
            <path d="M45 8Q70 30 95 8l40 22-15 33-15-7v78H35V56l-15 7L5 30Z" fill="#09090b" stroke="#38bdf8" strokeWidth="3" />
            <text x="70" y="80" textAnchor="middle" fill="white" fontWeight="bold" fontSize="18">LOGO</text>
          </svg>
          <p className="mt-8 text-5xl font-black">Coming <span className="text-sky-400">soon</span></p>
          <p className="mt-3 text-sm text-gray-400">Stay tuned for the collection reveal.</p>
        </div>
      </div>
    </div>
  )
}