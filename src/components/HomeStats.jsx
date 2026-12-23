import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Smile, ClipboardList, UsersRound, Trophy } from 'lucide-react'

const stats = [
  { label: 'Happy Students', value: 9060, Icon: Smile },
  { label: 'Academic Students', value: 480, Icon: ClipboardList },
  { label: 'Our Staff', value: 44, Icon: UsersRound },
  { label: 'Awards Won', value: 50, Icon: Trophy },
]
const numbers = new Intl.NumberFormat('en-US')

export default function HomeStats() {
  const section = useRef(null)
  const visible = useInView(section, { once: true, amount: 0.25 })
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!visible || reducedMotion) return
    const animation = animate(0, 1, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: setProgress,
    })
    return () => animation.stop()
  }, [visible, reducedMotion])

  return (
    <section ref={section} className="home-stats" aria-label="College statistics">
      <div className="wrap">
        {stats.map(({ label, value, Icon }) => (
          <div key={label}>
            <Icon aria-hidden="true" strokeWidth={1.5} />
            <span className="sr-only">{numbers.format(value)} plus </span>
            <span className="stat-value" aria-hidden="true">
              {numbers.format(reducedMotion ? value : Math.floor(value * progress))}<span className="stat-plus">+</span>
            </span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
