import ChristmasLetter from '../components/ChristmasLetter.jsx'
import { content } from '../content.js'

export default function Chapter03({ onNext }) {
  return (
    <section className="chapter">
      <h2>{content.letter.title}</h2>
      <ChristmasLetter />
      <button className="btn ghost" onClick={onNext}>Continue</button>
    </section>
  )
}
