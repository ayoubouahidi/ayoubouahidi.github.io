const point = (x: number, z: number) => {
  const hill = (cx: number, cz: number, h: number, w: number) =>
    h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / w);
  const height =
    hill(-0.22, -0.1, 1.1, 0.16) +
    hill(0.46, -0.45, 0.69, 0.11) +
    hill(-0.63, 0.46, 0.42, 0.09) +
    0.085 *
      Math.sin(x * 10 + z * 6) *
      Math.cos(z * 7) *
      Math.exp(-(x * x + z * z));
  return [
    (280 + (x - z) * 126).toFixed(1),
    (245 + (x + z) * 49 - height * 155).toFixed(1),
  ].join(",");
};
export default function Terrain() {
  return (
    <svg className="terrain" viewBox="0 0 560 360" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop stopColor="#ffa6ac" stopOpacity=".16" />
          <stop offset="1" stopColor="#d57ebc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="275" cy="210" rx="260" ry="140" fill="url(#glow)" />
      {[0, 1].map((axis) =>
        Array.from({ length: 55 }, (_, i) => (
          <polyline
            key={axis + "-" + i}
            points={Array.from({ length: 91 }, (_, j) =>
              point(
                axis ? j / 45 - 1 : i / 27 - 1,
                axis ? i / 27 - 1 : j / 45 - 1,
              ),
            ).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth={axis ? 0.68 : 0.9}
            opacity={axis ? 0.48 : 0.85}
          />
        )),
      )}
    </svg>
  );
}
