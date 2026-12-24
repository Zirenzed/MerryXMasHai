import { motion } from 'framer-motion'
import Burst from './Burst.jsx'

export default function GiftBox({ label, text, open, onOpen }) {
  return (
    <div className="gift">
      <button className={open ? 'gift-btn open' : 'gift-btn'} onClick={onOpen} aria-expanded={open} aria-label={label}>
        <motion.span className="lid" animate={open ? { y: -30, rotate: -14 } : { y: 0, rotate: 0 }} />
        <span className="box" />
        {open && <Burst />}
      </button>
      <h3>{label}</h3>
      <div aria-live="polite">
        {open && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{text}</motion.p>}
      </div>
    </div>
  )
}
