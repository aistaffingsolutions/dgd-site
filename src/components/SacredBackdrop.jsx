// Decorative backdrop for the dark "sacred" hero sections:
// a warm halo, fanning god-rays, and slow-drifting motes of light.
// Purely presentational — hidden from assistive tech.

const MOTES = [
  { left: "8%",  dur: 13, delay: 0,   size: 4 },
  { left: "18%", dur: 17, delay: 4,   size: 6 },
  { left: "30%", dur: 15, delay: 8,   size: 3 },
  { left: "43%", dur: 19, delay: 2,   size: 5 },
  { left: "57%", dur: 14, delay: 6,   size: 4 },
  { left: "69%", dur: 18, delay: 10,  size: 6 },
  { left: "81%", dur: 16, delay: 1,   size: 3 },
  { left: "92%", dur: 20, delay: 7,   size: 5 },
];

export default function SacredBackdrop({ motes = true }) {
  return (
    <div aria-hidden="true">
      <div className="sacred-halo" />
      <div className="god-rays" />
      {motes && (
        <div className="motes">
          {MOTES.map((m, i) => (
            <span
              key={i}
              className="mote"
              style={{
                left: m.left,
                bottom: "8%",
                width: m.size,
                height: m.size,
                animationDuration: `${m.dur}s`,
                animationDelay: `${m.delay}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
