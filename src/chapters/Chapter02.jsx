import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { content } from '../content.js'

const spots = [['16%', '62%'], ['37%', '22%'], ['62%', '66%'], ['84%', '28%']]

export default function Chapter02({ onNext }) {
  const { title, hint, messages } = content.stars
  const [found, setFound] = useState([])
  const [active, setActive] = useState(null)

  const pick = (i) => {
    setActive(i)
    setFound((f) => (f.includes(i) ? f : [...f, i]))
  }

  return (
    <section className="chapter">
      <h2>{title}</h2>
      <p className="hint">{hint} {found.length}/{messages.length}</p>
      <div className="sky">
        {messages.map((_, i) => (
          <button
            key={i}
            className={found.includes(i) ? 'star-btn found' : 'star-btn'}
            style={{ left: spots[i % 4][0], top: spots[i % 4][1], animationDelay: `${i * 0.7}s` }}
            onClick={() => pick(i)}
            aria-label={`Star ${i + 1}`}
          >
            <Star size={30} fill="currentColor" />
          </button>
        ))}
      </div>
      <div className="message" aria-live="polite">
        {active !== null && (
          <motion.p key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{messages[active]}</motion.p>
        )}
      </div>
      {found.length === messages.length && <button className="btn" onClick={onNext}>Read your letter</button>}
    </section>
  )
}
