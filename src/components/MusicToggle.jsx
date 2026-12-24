import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { content } from '../content.js'

// The button appears only when a real audio file exists. Nothing autoplays.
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

  if (!available) return null

  const toggle = () => {
    if (playing) {
      audio.current.pause()
      setPlaying(false)
    } else {
      audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  return (
    <>
      <audio ref={audio} src={content.music} loop preload="none" />
      <button className="icon-btn music" onClick={toggle} aria-label={playing ? 'Mute music' : 'Play music'}>
        {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </>
  )
}
