import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from './components/Background.jsx'
import Snowfall from './components/Snowfall.jsx'
import ChapterNavigation from './components/ChapterNavigation.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Chapter01 from './chapters/Chapter01.jsx'
import Chapter02 from './chapters/Chapter02.jsx'
import Chapter03 from './chapters/Chapter03.jsx'
import Chapter04 from './chapters/Chapter04.jsx'
import Chapter05 from './chapters/Chapter05.jsx'
import Chapter06 from './chapters/Chapter06.jsx'
import Chapter07 from './chapters/Chapter07.jsx'

const chapters = [Chapter01, Chapter02, Chapter03, Chapter04, Chapter05, Chapter06, Chapter07]

export default function App() {
  const [index, setIndex] = useState(0)
  const Chapter = chapters[index]
  const go = (i) => setIndex(Math.max(0, Math.min(chapters.length - 1, i)))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index])

  return (
    <>
      <Background />
      <Snowfall />
      <MusicToggle />
      <AnimatePresence mode="wait">
        <motion.main
          key={index}
          className={index === 0 ? 'page page-hero' : 'page'}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.5 }}
        >
          <Chapter onNext={() => go(index + 1)} onRestart={() => go(0)} />
        </motion.main>
      </AnimatePresence>
      {index > 0 && <ChapterNavigation index={index} total={chapters.length} onGo={go} />}
    </>
  )
}
