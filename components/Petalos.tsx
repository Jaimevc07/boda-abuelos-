const PETALOS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 1.3) % 9,
  dur: 9 + ((i * 7) % 6),
  size: 10 + ((i * 5) % 9),
  rosa: i % 3 !== 0,
}));

export default function Petalos() {
  return (
    <div className="petalos" aria-hidden>
      {PETALOS.map((p, i) => (
        <span
          key={i}
          className={p.rosa ? "petalo petalo--rosa" : "petalo"}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}
