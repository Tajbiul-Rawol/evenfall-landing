// A small seeded random generator, so the stars land in the same places
// on the server and in the browser.
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const random = seeded(11);
const stars = Array.from({ length: 56 }, () => ({
  top: (random() * 100).toFixed(2),
  left: (random() * 100).toFixed(2),
  size: random() < 0.18 ? 2 : 1,
  delay: (random() * 5).toFixed(2),
}));

export function Starfield() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white opacity-40 motion-safe:animate-twinkle"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
