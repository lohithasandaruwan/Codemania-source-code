import { useEffect } from 'react'

const boxes = '.holo, .moving-border, .shine, #workshops li > div.rounded-2xl, #contact li'

export default function PopOnScroll() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const items = document.querySelectorAll(boxes)

    const watch = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
        const el = entry.target
        watch.unobserve(el)
        el.style.opacity = ''
        el.animate(
          [
            { opacity: 0, scale: 0.6, translate: '0 60px' },
            { opacity: 1, scale: 1, translate: '0 0' },
          ],
          { duration: 700, delay: i * 120, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', fill: 'backwards' }
        )
      })
    }, { threshold: 0.15 })

    items.forEach((el) => {
      el.style.opacity = '0'
      watch.observe(el)
    })

    return () => {
      watch.disconnect()
      items.forEach((el) => { el.style.opacity = '' })
    }
  }, [])

  return null
}