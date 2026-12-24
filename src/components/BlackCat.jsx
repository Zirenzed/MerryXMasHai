export default function BlackCat({ className = '' }) {
  return (
    <svg className={`cat ${className}`} viewBox="0 0 120 130" role="img" aria-label="A black cat with amber eyes">
      <path className="cat-tail" d="M82 112c26 4 34-18 22-30" fill="none" stroke="#05070f" strokeWidth="10" strokeLinecap="round" />
      <path d="M36 122c-8-30 2-56 24-56s32 26 24 56z" fill="#05070f" />
      <path d="M32 46 30 12l22 17h16l22-17-2 34c3 22-12 32-28 32S29 68 32 46z" fill="#05070f" />
      <g className="cat-eyes" fill="#D99B45">
        <ellipse cx="47" cy="50" rx="7" ry="8" />
        <ellipse cx="73" cy="50" rx="7" ry="8" />
        <ellipse cx="47" cy="50" rx="2" ry="6" fill="#05070f" />
        <ellipse cx="73" cy="50" rx="2" ry="6" fill="#05070f" />
      </g>
      <path d="M36 72q24 13 48 0l-2 9q-22 11-44 0z" fill="#a33434" />
      <path d="M70 80l12 24-11 4-8-25z" fill="#a33434" />
    </svg>
  )
}
