export default function MapPath({ nodes }) {
  if (!nodes || nodes.length < 2) return null;

  const points = nodes.map(n => n.center);

  return (
    <svg className="map-path-svg" aria-hidden="true">
      {points.slice(0, -1).map((p, i) => (
        <line
          key={i}
          x1={p.x} y1={p.y}
          x2={points[i + 1].x} y2={points[i + 1].y}
          stroke={nodes[i].done ? 'var(--color-primary)' : 'var(--color-border)'}
          strokeWidth="4"
          strokeDasharray={nodes[i + 1].locked ? '8 6' : '0'}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
