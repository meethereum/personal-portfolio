
interface AlbumCoverProps {
  size?: number;
  projectId?: string; // if set, generates unique cover per project
  style?: React.CSSProperties;
}

/**
 * Procedural SVG album cover.
 * Default (no projectId) = main "Welcome to the Machine" prism/vinyl cover.
 * With projectId = seeded unique art per project.
 */
export function AlbumCover({ size = 160, projectId, style }: AlbumCoverProps) {
  if (projectId) {
    return <ProjectCover id={projectId} size={size} style={style} />;
  }
  return <MainCover size={size} style={style} />;
}

/* ── Main album cover ─────────────────────────────────────────── */
function MainCover({ size, style }: { size: number; style?: React.CSSProperties }) {
  const id = 'mc';
  return (
    <div
      className="cover-wrap"
      style={{ width: size, height: size, borderRadius: 2, overflow: 'hidden', flexShrink: 0, ...style }}
    >
      <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`${id}-bg`} cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#2a1800" />
            <stop offset="100%" stopColor="#0e0c0a" />
          </radialGradient>
          <linearGradient id={`${id}-prism`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#f2a900" stopOpacity="0.8" />
            <stop offset="25%"  stopColor="#e4572e" stopOpacity="0.7" />
            <stop offset="50%"  stopColor="#e9e1d0" stopOpacity="0.5" />
            <stop offset="75%"  stopColor="#f2a900" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e4572e" stopOpacity="0.6" />
          </linearGradient>
          <filter id={`${id}-grain`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="overlay" result="blend" />
            <feComposite in="blend" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>

        {/* Background */}
        <rect width="200" height="200" fill={`url(#${id}-bg)`} />

        {/* Vinyl record behind prism */}
        <circle cx="100" cy="120" r="65" fill="#161310" stroke="rgba(233,225,208,0.08)" strokeWidth="1" />
        {[0.35, 0.5, 0.65, 0.8, 0.92].map((r, i) => (
          <circle key={i} cx="100" cy="120" r={65 * r}
            fill="none" stroke="rgba(233,225,208,0.05)" strokeWidth="1" />
        ))}
        <circle cx="100" cy="120" r="8" fill="var(--ink-3, #1e1a16)" stroke="rgba(242,169,0,0.4)" strokeWidth="1" />
        <circle cx="100" cy="120" r="2.5" fill="#f2a900" />

        {/* Prism triangle */}
        <polygon
          points="100,18 142,88 58,88"
          fill="none"
          stroke="rgba(233,225,208,0.25)"
          strokeWidth="1.5"
        />

        {/* Prism light beam — amber */}
        <polygon points="58,88 100,88 72,200 30,200" fill="url(#mc-prism)" opacity="0.35" />
        <polygon points="100,88 142,88 170,200 72,200" fill="#e9e1d0" fillOpacity="0.06" />
        <polygon points="142,88 158,110 180,200 170,200" fill="#e4572e" fillOpacity="0.25" />

        {/* Grain overlay */}
        <rect width="200" height="200" fill="rgba(233,225,208,0.04)"
          filter={`url(#${id}-grain)`} />

        {/* Sleeve wear */}
        <circle cx="30"  cy="170" r="18" fill="rgba(0,0,0,0.3)" />
        <circle cx="170" cy="30"  r="12" fill="rgba(0,0,0,0.2)" />

        {/* Label strip at bottom */}
        <rect x="0" y="172" width="200" height="28" fill="rgba(0,0,0,0.5)" />
        <text x="10" y="183" fill="#4fc38a" fontSize="5.5" fontFamily="monospace" letterSpacing="0.5">
          WELCOME TO THE MACHINE
        </text>
        <text x="10" y="193" fill="rgba(221,232,228,0.4)" fontSize="4.5" fontFamily="monospace">
          MEETH PANJWANI · MR-001
        </text>
      </svg>

      {/* Shine overlay */}
      <div className="cover-shine" />
    </div>
  );
}

/* ── Per-project procedural covers ───────────────────────────── */

function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function ProjectCover({ id, size, style }: { id: string; size: number; style?: React.CSSProperties }) {
  const seed  = hashSeed(id);
  const hue1  = (seed % 360);
  const svgId = `pc-${id}`;

  const shapes = getProjectShape(id);

  return (
    <div
      className="cover-wrap"
      style={{ width: size, height: size, borderRadius: 2, overflow: 'hidden', flexShrink: 0, position: 'relative', ...style }}
    >
      <svg width={size} height={size} viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`${svgId}-bg`} cx="40%" cy="40%" r="80%">
            <stop offset="0%" stopColor={`hsl(${hue1},30%,10%)`} />
            <stop offset="100%" stopColor="#0e0c0a" />
          </radialGradient>
        </defs>
        <rect width="160" height="160" fill={`url(#${svgId}-bg)`} />
        {shapes}
        {/* Title bar */}
        <rect x="0" y="136" width="160" height="24" fill="rgba(0,0,0,0.6)" />
        <text x="8" y="146" fill="#f2a900" fontSize="5.5" fontFamily="monospace" letterSpacing="0.5">
          {id.toUpperCase()}
        </text>
        <text x="8" y="156" fill="rgba(233,225,208,0.3)" fontSize="4.5" fontFamily="monospace">
          {getCatalog(id)}
        </text>
      </svg>
      <div className="cover-shine" />
    </div>
  );
}

function getCatalog(id: string): string {
  const map: Record<string, string> = {
    eventlens: 'MR-003-A', metalens: 'MR-003-B', graphmind: 'MR-003-C',
    kvik: 'MR-003-D', 'hpc-platform': 'MR-003-E',
    retrace: 'MR-003-F', cignal: 'MR-003-G', ratelimiter: 'MR-003-H',
  };
  return map[id] ?? 'MR-003';
}

function getProjectShape(id: string): React.ReactNode {
  switch (id) {
    case 'kvik':
      // Consistent hashing ring
      return <>
        <circle cx="80" cy="72" r="50" fill="none" stroke="rgba(242,169,0,0.3)" strokeWidth="1" />
        <circle cx="80" cy="72" r="35" fill="none" stroke="rgba(242,169,0,0.2)" strokeWidth="1" />
        {[0,45,90,135,180,225,270,315].map((a, i) => {
          const r = 50, rad = (a * Math.PI) / 180;
          const x = 80 + r * Math.cos(rad), y = 72 + r * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="4" fill="#f2a900" fillOpacity="0.7" />;
        })}
        {/* arcs between nodes */}
        {[0,45,90,135,180,225,270,315].map((a, i) => {
          const r=50, rad1=(a*Math.PI)/180, rad2=((a+45)*Math.PI)/180;
          return <line key={i}
            x1={80+r*Math.cos(rad1)} y1={72+r*Math.sin(rad1)}
            x2={80+r*Math.cos(rad2)} y2={72+r*Math.sin(rad2)}
            stroke="rgba(242,169,0,0.2)" strokeWidth="0.8" />;
        })}
        <circle cx="80" cy="72" r="6" fill="rgba(242,169,0,0.9)" />
      </>;

    case 'metalens':
      // Layered parquet stripes
      return <>
        {[0,10,20,30,40,50,60,70,80,90,100,110,120].map((y, i) => (
          <rect key={i} x={i%2===0?0:8} y={y} width="160" height="8"
            fill={i%3===0 ? 'rgba(228,87,46,0.3)' : i%3===1 ? 'rgba(242,169,0,0.2)' : 'rgba(233,225,208,0.08)'}
            rx="1" />
        ))}
        {/* lens circle */}
        <circle cx="80" cy="68" r="36" fill="none" stroke="rgba(233,225,208,0.4)" strokeWidth="1.5" />
        <ellipse cx="80" cy="68" rx="36" ry="10" fill="none" stroke="rgba(242,169,0,0.3)" strokeWidth="1" />
        <circle cx="80" cy="68" r="4" fill="#f2a900" />
      </>;

    case 'graphmind':
      // Node graph
      return (() => {
        const nodes = [[80,40],[50,80],[110,80],[30,120],[70,120],[110,120],[150,80]];
        const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[0,5]];
        return <>
          {edges.map(([a,b],i) => (
            <line key={i}
              x1={nodes[a][0]} y1={nodes[a][1]}
              x2={nodes[b][0]} y2={nodes[b][1]}
              stroke="rgba(233,225,208,0.2)" strokeWidth="1" />
          ))}
          {nodes.map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r={i===0?8:5}
              fill={i===0 ? '#f2a900' : 'rgba(228,87,46,0.6)'}
              stroke="rgba(233,225,208,0.3)" strokeWidth="0.8" />
          ))}
        </>;
      })();

    case 'eventlens':
      // Timeline candle chart
      return <>
        {[20,38,56,74,92,110,128].map((x, i) => {
          const h = [30,50,20,60,35,45,25][i];
          const y = 110 - h;
          const up = i%2===0;
          return (
            <g key={i}>
              <line x1={x+8} y1={80} x2={x+8} y2={y-6} stroke="rgba(233,225,208,0.2)" strokeWidth="1" />
              <line x1={x+8} y1={110+6} x2={x+8} y2={110} stroke="rgba(233,225,208,0.2)" strokeWidth="1" />
              <rect x={x} y={y} width="16" height={h}
                fill={up ? 'rgba(242,169,0,0.6)' : 'rgba(228,87,46,0.6)'}
                rx="1" />
            </g>
          );
        })}
      </>;

    case 'hpc-platform':
      // GPU die grid
      return <>
        {Array.from({length:6}).map((_,row) =>
          Array.from({length:6}).map((_,col) => (
            <rect key={`${row}-${col}`}
              x={20+col*21} y={20+row*18} width="17" height="14"
              fill="rgba(242,169,0,0.1)"
              stroke="rgba(242,169,0,0.3)" strokeWidth="0.8" rx="1" />
          ))
        )}
        {/* highlight active cores */}
        {[[0,0],[1,2],[2,4],[3,1],[4,3],[5,5]].map(([r,c],i) => (
          <rect key={i} x={20+c*21} y={20+r*18} width="17" height="14"
            fill="rgba(242,169,0,0.5)" rx="1" />
        ))}
        <text x="80" y="128" fill="rgba(233,225,208,0.4)" fontSize="6" fontFamily="monospace" textAnchor="middle">
          CUDA · MPI · OpenMP
        </text>
      </>;

    default:
      // Generic: concentric rings + dot
      return (() => {
        return <>
          {[60,45,30,18].map((r, i) => (
            <circle key={i} cx="80" cy="72" r={r}
              fill="none"
              stroke={i%2===0 ? 'rgba(242,169,0,0.3)' : 'rgba(228,87,46,0.25)'}
              strokeWidth={1 + i*0.3}
              strokeDasharray={i%2===0 ? undefined : '4 3'}
            />
          ))}
          <circle cx="80" cy="72" r="6" fill="var(--accent, #f2a900)" fillOpacity="0.9" />
        </>;
      })();
  }
}
