import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import { content } from '../content.js'

const line = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.9 } } }

export default function ChristmasLetter() {
  const [open, setOpen] = useState(false)
  const { letter } = content

  return (
    <AnimatePresence mode="wait">
      {!open ? (
        <motion.button key="closed" className="envelope" onClick={() => setOpen(true)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
          <Mail size={56} strokeWidth={1.2} />
          <span>{letter.open}</span>
        </motion.button>
      ) : (
        <motion.article key="open" className="paper" initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.95 }} variants={{ show: { transition: { staggerChildren: 0.7 } } }}>
          <button className="paper-close" onClick={() => setOpen(false)} aria-label={letter.close}><X size={20} /></button>
          <motion.p variants={line} className="salutation">{letter.salutation}</motion.p>
          {letter.paragraphs.map((p) => <motion.p key={p} variants={line}>{p}</motion.p>)}
          <motion.p variants={line} className="signoff">
            {letter.signoff.map((s) => <span key={s}>{s}</span>)}
          </motion.p>
        </motion.article>
      )}
    </AnimatePresence>
  )
}
