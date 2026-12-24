import { useState } from 'react'
import { motion } from 'framer-motion'
import BlackCat from '../components/BlackCat.jsx'
import Burst from '../components/Burst.jsx'
import { content } from '../content.js'

export default function Chapter07({ onRestart }) {
  const q = content.question
  const [answer, setAnswer] = useState(null)

  return (
    <section className="chapter">
      <h2>{q.title}</h2>
      <motion.div className="final-cat" animate={answer === 'yes' ? { y: [0, -18, 0, -9, 0] } : answer ? { rotate: [0, -7, 5, 0] } : {}} transition={{ duration: 1.4 }}>
        <BlackCat />
        {answer === 'yes' && <Burst symbol="♡" count={18} />}
      </motion.div>
      <p className="question" lang="th">{q.text}</p>
      {/* Both buttons stay equal and the answer can change: no pressure. Nothing is stored or sent. */}
      <div className="answers" lang="th">
        <button className="btn ghost" aria-pressed={answer === 'yes'} onClick={() => setAnswer('yes')}>{q.yes}</button>
        <button className="btn ghost" aria-pressed={answer === 'later'} onClick={() => setAnswer('later')}>{q.later}</button>
      </div>
      <div className="message" aria-live="polite" lang="th">
        {answer && (
          <motion.p key={answer} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {answer === 'yes' ? q.yesReply : q.laterReply}
          </motion.p>
        )}
      </div>
      {answer && <button className="link" onClick={onRestart}>{q.restart}</button>}
    </section>
  )
}
