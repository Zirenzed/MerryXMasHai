import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ChapterNavigation({ index, total, onGo }) {
  return (
    <nav className="nav" aria-label="Chapters">
      <button className="icon-btn" onClick={() => onGo(index - 1)} aria-label="Previous chapter">
        <ChevronLeft size={20} />
      </button>
      <div className="dots">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            className={i === index ? 'dot active' : 'dot'}
            onClick={() => onGo(i)}
            aria-label={`Chapter ${i + 1}`}
            aria-current={i === index ? 'step' : undefined}
          />
        ))}
      </div>
      <button className="icon-btn" onClick={() => onGo(index + 1)} disabled={index === total - 1} aria-label="Next chapter">
        <ChevronRight size={20} />
      </button>
    </nav>
  )
}
