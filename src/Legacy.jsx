const editions = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const stats = [['03', 'Competition phases'], ['25+', 'Universities'], ['200+', 'Teams'], ['600+', 'Participants']]

export default function Legacy() {
  return (
    <div id="about" className="bg-black text-white px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="!mb-0 !text-4xl sm:!text-6xl !font-black tracking-tighter leading-tight">
          Six editions of excellence.
          <span className="block bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent">One legacy to build on.</span>
        </h2>

        <ol className="relative mt-14 flex items-center justify-between before:absolute before:inset-x-0 before:h-px before:bg-white/40">
          {editions.map((n, i) => (
            <li key={n} className={`relative grid place-items-center rounded-full text-xs font-bold ${i === editions.length - 1 ? 'size-12 bg-cyan-300 text-black shadow-[0_0_30px] shadow-cyan-400' : 'size-9 border border-blue-600 bg-black'}`}>{n}</li>
          ))}
        </ol>

        <div className="mt-12 grid gap-6 sm:grid-cols-[2fr_3fr]">
          <h3 className="text-lg font-bold">A distinguished benchmark. A new chapter.</h3>
          <p className="text-sm leading-7 text-gray-400">Codemania VI set a distinguished benchmark in competitive programming, uniting exceptional undergraduate talent across Sri Lanka. Now, Codemania Version VII stands poised to carry that legacy forward, ushering in a new era of innovation and excellence.</p>
        </div>

        <style>{`
  .holo { position: relative; border: 1px solid #22d3ee33; background: linear-gradient(160deg, #0b2545, #020617 70%); box-shadow: inset 0 0 30px #2563eb40, 0 0 24px #0891b233; }
  .holo { border-radius: 20px; }
.holo::before { border-top-left-radius: 20px; }
.holo::after { border-bottom-right-radius: 20px; }
  .holo::before, .holo::after { content: ""; position: absolute; width: 18px; height: 18px; border: 0 solid #67e8f9; filter: drop-shadow(0 0 6px #22d3ee); animation: holo-pulse 2s ease-in-out infinite; }
  .holo::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
  .holo::after { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; }
  @keyframes holo-pulse { 50% { opacity: .35; } }
  @media (prefers-reduced-motion: reduce) { .holo::before, .holo::after { animation: none; } }
`}</style>
<dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
  {stats.map(([number, label]) => (
    <div key={label} style={{ animationDelay: `${stats.findIndex(s => s[1] === label) * 0.4}s` }} className="holo flex flex-col-reverse items-center px-3 py-7 text-center">
      <dt className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/70">{label}</dt>
      <dd className="bg-gradient-to-b from-white via-cyan-200 to-blue-500 bg-clip-text font-mono text-4xl font-black text-transparent drop-shadow-[0_0_14px_#22d3ee] sm:text-5xl">
        {number}
      </dd>
    </div>
  ))}
</dl>
      </div>
    </div>
  )
}