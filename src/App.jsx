import CursorGlow from './CursorGlow'   
import Legacy from './Legacy'
import Timeline from './Timeline'
import Rewards from './Rewards'
import Workshops from './Workshops'
import Sponsors from './Sponsors'
import Hero from './Hero'
import Contact from './Contact'
import Loader from './Loader'
import Faq from './Faq'

import PopOnScroll from './PopOnScroll'


export default function App() {
  return (
    <>
    <Loader />
      <CursorGlow />
      <Hero />
      <div className="bg-black text-white px-5 py-10 text-center">
  <div className="mx-auto max-w-4xl">
    <div className="glow-line" />
    <ul className="grid gap-3 sm:grid-cols-3 pt-4 text-sm font-semibold">
      <li>Technical workshops</li>
      <li>6-hour online round</li>
      <li>Physical grand finale</li>
    </ul>
    <p className="mt-10 text-sm text-gray-500">Organized by IEEE Computer Society Student Branch Chapter of SLTC.</p>
  </div>
</div><Legacy />
<Timeline />
<Rewards />
<Workshops />
<Sponsors />
<Faq />
<Contact />
<PopOnScroll />
     
    </>
  )
}
