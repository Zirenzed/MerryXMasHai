import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { content } from '../content.js'

export default function Chapter01({ onNext }) {
  const { hero } = content
  return (
    <section className="hero">
      <div className="hero-art">
        <img src={hero.image} alt={hero.alt} width="1672" height="941" />
      </div>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}>
        <p className="eyebrow">{hero.greeting}</p>
        <h1>{hero.title}</h1>
        <p>{hero.subtitle}</p>
        <button className="btn" onClick={onNext}>{hero.button} <ArrowRight size={18} /></button>
      </motion.div>
    </section>
  )
}
