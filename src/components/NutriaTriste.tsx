/** Nutria triste dibujada en SVG, con lágrimas. */
export function NutriaTriste() {
  return (
    <svg className="nutria-triste" viewBox="0 0 200 200" role="img" aria-label="Nutria triste llorando">
      <circle cx="46" cy="56" r="17" fill="#6f4520" />
      <circle cx="154" cy="56" r="17" fill="#6f4520" />
      <circle cx="46" cy="56" r="8" fill="#a86f3a" />
      <circle cx="154" cy="56" r="8" fill="#a86f3a" />
      <ellipse cx="100" cy="102" rx="62" ry="58" fill="#8b5a2b" />
      <ellipse cx="100" cy="128" rx="40" ry="29" fill="#e3c48f" />
      <ellipse cx="100" cy="113" rx="10" ry="7" fill="#2a1a0c" />
      <path d="M82 144 Q100 128 118 144" fill="none" stroke="#2a1a0c" strokeWidth="4" strokeLinecap="round" />
      <circle cx="72" cy="94" r="8" fill="#1b1209" />
      <circle cx="128" cy="94" r="8" fill="#1b1209" />
      <circle cx="75" cy="91" r="2.6" fill="#fff" />
      <circle cx="131" cy="91" r="2.6" fill="#fff" />
      <path d="M56 82 L90 71" stroke="#2a1a0c" strokeWidth="4" strokeLinecap="round" />
      <path d="M110 71 L144 82" stroke="#2a1a0c" strokeWidth="4" strokeLinecap="round" />
      <path className="lagrima l1" d="M68 104 q-6 11 0 15 q6 -4 0 -15z" fill="#6ec6ff" />
      <path className="lagrima l2" d="M132 104 q-6 11 0 15 q6 -4 0 -15z" fill="#6ec6ff" />
    </svg>
  );
}
