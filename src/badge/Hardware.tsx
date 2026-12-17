import { CodeXml } from 'lucide-react'
import { motion, type MotionValue } from 'motion/react'

export function Hardware({ angle }: { angle: MotionValue<number> }) {
  return (
    <motion.div className="hardware" style={{ rotate: angle }} aria-hidden>
      <div className="strap">
        {Array.from({ length: 18 }, (_, i) => <CodeXml key={i} size="7cqw" />)}
      </div>
      <div className="buckle" />
      <div className="link" />
      <div className="clasp"><i /></div>
    </motion.div>
  )
}
