const stars = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  top: `${(i * 37.3) % 100}%`,
  fontSize: `${6 + (i % 4) * 3}px`,
  animationDelay: `${(i % 9) * 0.6}s`,
}))

export default function StarField() {
  return stars.map((style, i) => (
    <span key={i} className="twinkle" style={style}>✦</span>
  ))
}
