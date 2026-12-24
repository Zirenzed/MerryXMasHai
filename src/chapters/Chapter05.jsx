import { motion } from 'framer-motion'
import BlackCat from '../components/BlackCat.jsx'
import { content } from '../content.js'

export default function Chapter05({ onNext }) {
  const { title, lines } = content.moon
  return (
    <section className="chapter">
      <div className="moon-scene">
        <motion.div className="moon-wrap" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 2.2 }}>
          <svg className="moon" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M62 6A45 45 0 1 0 94 68 36 36 0 0 1 62 6z" fill="#F3D58F" />
          </svg>
        </motion.div>
        <div className="roof">
          <BlackCat />
        </div>
      </div>
      <h2>{title}</h2>
      {lines.map((l, i) => (
        <motion.p key={l} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + i * 1.1, duration: 1 }}>{l}</motion.p>
      ))}
      <button className="btn ghost" onClick={onNext}>Continue</button>
    </section>
  )
}
