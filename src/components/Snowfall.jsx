const flakes = Array.from({ length: 40 }, (_, i) => {
  const size = 2 + (i % 4)
  return {
    left: `${(i * 41.7) % 100}%`,
    width: size,
    height: size,
    opacity: 0.3 + (i % 5) * 0.12,
    animationDuration: `${10 + (i % 7) * 2}s`,
    animationDelay: `-${(i * 1.7) % 20}s`,
  }
})

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((style, i) => <span key={i} style={style} />)}
    </div>
  )
}
