import { useMemo } from 'react';

const TAMIL_CHARS = ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ', 'க', 'ங', 'ச', 'ஞ', 'ட', 'ண', 'த', 'ந', 'ப', 'ம', 'ய', 'ர', 'ல', 'வ', 'ழ', 'ள', 'ற', 'ன'];

export default function AnimatedBackground() {
  const particles = useMemo(() => 
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      char: TAMIL_CHARS[i % TAMIL_CHARS.length],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${20 + Math.random() * 15}s`,
      size: `${1 + Math.random() * 1.5}rem`,
      opacity: 0.04 + Math.random() * 0.06,
    })),
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Ambient glow spots */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, hsl(42 90% 55% / 0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, hsl(18 70% 55% / 0.05) 0%, transparent 70%)', animationDelay: '1.5s' }} />
      <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, hsl(42 80% 45% / 0.04) 0%, transparent 70%)', animationDelay: '3s' }} />

      {/* Floating Tamil characters */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute font-tamil animate-float-up select-none"
          style={{
            left: p.left,
            bottom: '-50px',
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
            opacity: p.opacity,
            color: 'hsl(42 90% 55%)',
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
