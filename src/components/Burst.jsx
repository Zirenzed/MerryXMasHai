import { motion } from 'framer-motion'

export default function Burst({ symbol = '✦', count = 14 }) {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        const r = 60 + (i % 3) * 22
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
          >
            {symbol}
          </motion.span>
        )
      })}
    </span>
  )
}
