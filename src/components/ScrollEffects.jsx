import { useEffect } from 'react'
import { useReducedMotion, useScroll, useSpring, useVelocity } from 'motion/react'

// Publishes the page's scroll speed as a CSS variable (--scroll-skew, in degrees) so big headings
// lean into the direction you're scrolling and settle back when you stop. One subscription for the whole site.
export default function ScrollEffects() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { stiffness: 250, damping: 40, mass: 0.6 })

  useEffect(() => {
    // Touch devices: skip the heading lean. Updating a root CSS variable every frame forces the browser to
    // recalculate styles for the whole page while scrolling, which is what makes phone scrolling feel stuttery.
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return undefined
    const root = document.documentElement
    let last = ''
    const off = smooth.on('change', (v) => {
      const skew = Math.max(-5, Math.min(5, -v / 480))
      // rounded to 0.2deg steps: far fewer page-wide style updates, visually identical
      const next = `${(Math.round(skew * 5) / 5).toFixed(1)}deg`
      // skip the (very frequent) ticks that round to the same value already on screen —
      // this is set on the root element and read by every big heading, so a redundant
      // write there isn't free.
      if (next === last) return
      last = next
      root.style.setProperty('--scroll-skew', next)
    })
    return () => {
      off()
      root.style.removeProperty('--scroll-skew')
    }
  }, [smooth, reduce])

  return null
}
