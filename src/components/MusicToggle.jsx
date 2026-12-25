import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { content } from '../content.js'

// The button appears only when a real audio file exists.
// Browsers block sound on page load, so music starts on the visitor's first tap.
export default function MusicToggle() {
  const audio = useRef(null)
  const [available, setAvailable] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!location.protocol.startsWith('http')) return
    fetch(content.music, { method: 'HEAD' })
      .then((r) => setAvailable(r.ok && (r.headers.get('content-type') || '').startsWith('audio')))
      .catch(() => setAvailable(false))
  }, [])

  useEffect(() => {
    if (!available) return
    const start = (e) => {
      window.removeEventListener('click', start)
      if (!e.target.closest('.music')) audio.current?.play().catch(() => {})
    }
    window.addEventListener('click', start)
    return () => window.removeEventListener('click', start)
  }, [available])

  if (!available) return null

  const toggle = () => {
    if (playing) audio.current.pause()
    else audio.current.play().catch(() => {})
  }

  return (
    <>
      <audio ref={audio} src={content.music} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="icon-btn music" onClick={toggle} aria-label={playing ? 'Mute music' : 'Play music'}>
        {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </>
  )
}
