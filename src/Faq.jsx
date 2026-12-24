const questions = [
  ['Is there a registration fee?', 'Registration fee details have not yet been confirmed. Please follow our official announcements for updates.'],
  ['Can I join alone, or do I need a team?', 'Team formation and individual participation rules will be announced by the organizing committee.'],
  ['Can students from different universities form a team?', 'Please refer to the official registration guidelines for team eligibility and cross-university participation rules.'],
  ['Which programming languages can we use?', 'You can use any programming language of your choice.'],
  ['Can we use AI tools and external APIs?', 'Yes, you can use AI tools and external APIs during the competition.'],
  ['Will participants receive certificates?', 'Yes, participants will receive certificates for their participation.'],
  ['Who do I contact about technical problems?', 'Please contact our technical support team at tech-support@example.com.'],
]

export default function Faq() {
  return (
    <div id="faq" className="scroll-mt-24 bg-black px-5 py-20 text-white">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"><span className="text-cyan-300">— 06</span> / Frequently asked questions</p>
        <h2 className="!mb-3 !text-4xl sm:!text-5xl !font-semibold tracking-tight">
          Answering your <span className="font-serif italic font-normal text-sky-300">questions.</span>
        </h2>
        <p className="max-w-md text-sm leading-6 text-slate-400">Common questions about taking part in our event.</p>

        <div className="mt-6 space-y-2">
          {questions.map(([q, a], i) => (
            <details key={q} name="faq" className="faq-item group rounded-xl border border-white/10 bg-zinc-950 px-4 open:border-blue-500 open:shadow-[0_0_20px_#1d4ed866]">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-xs text-blue-400">0{i + 1}</span>
                <span className="flex-1">{q}</span>
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 group-open:border-blue-500 group-open:bg-blue-500">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="faq-answer mb-4 ml-7 border-l border-white/20 pl-3 text-xs leading-5 text-gray-400">
  {a.split(' ').map((word, n) => (
    <span key={n}><span className="faq-word" style={{ animationDelay: `${n * 0.08}s` }}>{word}</span> </span>
  ))}
</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}