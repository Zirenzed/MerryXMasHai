import { useState } from 'react'
import { Feather, Smile, Sparkles, Sun } from 'lucide-react'
import { content } from '../content.js'

const icons = { Sun, Smile, Feather, Sparkles }

export default function Chapter04({ onNext }) {
  const { title, hint, items } = content.cards
  const [flipped, setFlipped] = useState({})

  return (
    <section className="chapter">
      <h2>{title}</h2>
      <p className="hint">{hint}</p>
      <div className="cards">
        {items.map((card, i) => {
          const Icon = icons[card.icon] || Sparkles
          return (
            <button key={card.label} className={flipped[i] ? 'card flipped' : 'card'} onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))} aria-pressed={!!flipped[i]}>
              <span className="card-inner">
                <span className="face front" aria-hidden={!!flipped[i]}>
                  <Icon size={40} strokeWidth={1.3} />
                  <strong>{card.label}</strong>
                </span>
                <span className="face back" aria-hidden={!flipped[i]}>{card.text}</span>
              </span>
            </button>
          )
        })}
      </div>
      <button className="btn ghost" onClick={onNext}>Continue</button>
    </section>
  )
}
