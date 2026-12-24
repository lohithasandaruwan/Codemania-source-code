const stars = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  animationDelay: `-${(i * 1.7) % 12}s`,
}))
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return
  const box = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width - 0.5
  const y = (e.clientY - box.top) / box.height - 0.5
  e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`
}

const flat = (e) => {
  e.currentTarget.style.transform = ''
}
export default function Rewards() {
  return (
    <div id="rewards" className="relative scroll-mt-24 overflow-hidden bg-black px-5 py-24 text-center text-white">
      {stars.map((style, i) => (
        <span key={i} aria-hidden="true" style={style} className="absolute size-1 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] star-rise" />
      ))}

      <div className="relative mx-auto max-w-2xl">
        <h2 className="!mb-0 !text-4xl !font-black tracking-tight">
          Bold ideas earn
          <span className="block text-sky-400">great rewards.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">Compete for prizes, recognition and new opportunities.</p>

        <div onPointerMove={tilt} onPointerLeave={flat} className="moving-border transition-transform duration-150 mt-8 rounded-2xl px-4 py-8 shadow-[0_0_60px_#1e40af99]">
          <p aria-hidden="true" className="text-4xl">🏆</p>
          <p className="mt-4 text-sm font-bold">Total prize pool</p>
          <div className="mt-4 flex items-center justify-center gap-1 sm:gap-2">
            <span className="mr-1 text-xl font-black text-cyan-300">LKR</span>
            {[0, 1, 2, 3, 4].map(n => (
              <span key={n} style={{ animationDelay: `${n * 0.2}s` }} className="mystery grid h-16 w-10 place-items-center rounded-md border border-blue-600/60 bg-gradient-to-b from-blue-950 to-slate-950 text-5xl font-black shadow-[inset_0_0_16px_#1d4ed866] sm:h-20 sm:w-14 sm:text-6xl">?</span>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-400">Prize details coming soon</p>
          <p className="mt-4 inline-block rounded-full border border-cyan-700 px-4 py-1 text-xs font-semibold text-cyan-300">Cash prizes and more</p>
        </div>

        <h3 className="mt-14 text-2xl font-black">Ready to try something new?</h3>
        <p className="mt-3 text-sm leading-6 text-gray-400">Join us, solve real problems and show what your team can build.</p>
        <p className="mt-8 text-3xl font-black">
  {['Code.', 'Compete.', 'Conquer'].map((word, i) => (
    <span key={word} className="word-glow mx-1 inline-block" style={{ animationDelay: `${i}s` }}>{word}</span>
  ))}
</p>
      </div>
    </div>
  )
}