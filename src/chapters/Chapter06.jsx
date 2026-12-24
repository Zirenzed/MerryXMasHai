import { useState } from 'react'
import GiftBox from '../components/GiftBox.jsx'
import { content } from '../content.js'

export default function Chapter06({ onNext }) {
  const { title, hint, items } = content.gifts
  const [opened, setOpened] = useState({})

  return (
    <section className="chapter">
      <h2>{title}</h2>
      <p className="hint">{hint}</p>
      <div className="gifts">
        {items.map((gift, i) => (
          <GiftBox key={gift.label} {...gift} open={!!opened[i]} onOpen={() => setOpened((o) => ({ ...o, [i]: true }))} />
        ))}
      </div>
      <button className="btn ghost" onClick={onNext}>One last thing</button>
    </section>
  )
}
