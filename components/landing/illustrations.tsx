/**
 * Ilustrasi SVG orisinal bergaya batik tulis (wax-resist): garis terang di
 * atas warna celup. Awan "mega mendung" dibuat dari lengkungan bertingkat
 * dengan gradasi warna; pola kawung dan isen-isen (titik) dipakai sebagai
 * tekstur. Semua warna memakai CSS variable (--art-*) sehingga satu SVG
 * melayani tema gelap dan terang. Bentuk dibuat deterministik (tanpa
 * Math.random) agar identik di server dan client.
 */

const W = 1600;

type Cloud = {
  baseY: number;
  /** garis luar → dalam; step 0 paling luar */
  paths: string[];
  /** gulungan awan di ujung kanan */
  curl: string;
};

/** Rantai lengkung ke atas dari x0 sampai x1 dengan jari-jari bervariasi. */
function scallopTop(x0: number, x1: number, baseY: number, r: number, seed: number) {
  let x = x0;
  let d = `M${x0.toFixed(1)},${baseY.toFixed(1)}`;
  let i = 0;
  while (x < x1 - 4) {
    const ri = r * (0.78 + 0.42 * Math.abs(Math.sin(seed + i * 1.7)));
    const nx = Math.min(x + ri * 2, x1);
    const rr = (nx - x) / 2;
    d += ` A${rr.toFixed(1)},${rr.toFixed(1)} 0 0 1 ${nx.toFixed(1)},${baseY.toFixed(1)}`;
    x = nx;
    i++;
  }
  return d;
}

/** Awan bertingkat (konsentris) ala mega mendung. */
function cloud(cx: number, baseY: number, w: number, r: number, steps: number, seed: number): Cloud {
  const paths: string[] = [];
  for (let s = 0; s < steps; s++) {
    const inset = s * r * 0.55;
    const x0 = cx - w / 2 + inset;
    const x1 = cx + w / 2 - inset;
    if (x1 - x0 < r * 2) break;
    const rr = r * (1 - s * 0.14);
    const top = scallopTop(x0, x1, baseY, rr, seed + s * 0.6);
    paths.push(`${top} L${x1.toFixed(1)},${(baseY + 6).toFixed(1)} L${x0.toFixed(1)},${(baseY + 6).toFixed(1)} Z`);
  }
  // gulungan (spiral) di sisi kanan, di atas awan
  const sx = cx + w / 2 - r * 0.9;
  const sy = baseY - r * 1.15;
  let curl = "";
  for (let t = 0; t <= 4.6; t += 0.2) {
    const rad = r * 0.62 * Math.exp(-t * 0.28);
    const px = sx + Math.cos(t * 1.9 + seed) * rad;
    const py = sy + Math.sin(t * 1.9 + seed) * rad;
    curl += `${t === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)} `;
  }
  return { baseY, paths, curl };
}

const FAR_CLOUDS = [
  cloud(280, 575, 720, 46, 5, 0.4),
  cloud(980, 600, 840, 52, 5, 1.9),
  cloud(1520, 560, 520, 40, 4, 3.1),
];
const MID_CLOUDS = [
  cloud(1130, 470, 560, 52, 6, 2.2), // menutupi sebagian matahari
  cloud(330, 690, 820, 70, 6, 4.4),
  cloud(1230, 720, 900, 78, 6, 5.5),
];
const NEAR_SEA = (() => {
  const top = scallopTop(-40, W + 40, 842, 120, 0.9);
  return `${top} L${W + 40},910 L-40,910 Z`;
})();
const NEAR_LINES = [
  scallopTop(-60, W + 60, 842, 120, 0.9),
  scallopTop(-20, W + 20, 872, 96, 2.3),
];

const stepFill = (i: number) => `var(--art-c${Math.min(i + 1, 5)})`;

function CloudGroup({
  c,
  id,
  opacity = 1,
  line = 0.35,
}: {
  c: Cloud;
  id: string;
  opacity?: number;
  line?: number;
}) {
  // Dasar awan memudar (mask) supaya tidak terpotong lurus
  const top = -100;
  const bottom = c.baseY + 8;
  const fadeFrom = (c.baseY - 52 - top) / (bottom - top);
  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={bottom}>
          <stop offset="0" stopColor="#fff" />
          <stop offset={fadeFrom.toFixed(3)} stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="-200" y={top} width="2000" height={bottom - top}>
          <rect x="-200" y={top} width="2000" height={bottom - top} fill={`url(#${id}-g)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        {c.paths.map((d, i) => (
          <path
            key={i}
            d={d}
            style={{ fill: stepFill(i), stroke: "var(--art-line)", strokeOpacity: line, strokeWidth: 1.2 }}
          />
        ))}
      </g>
      <path
        d={c.curl}
        fill="none"
        style={{ stroke: "var(--art-line)", strokeOpacity: line + 0.15, strokeWidth: 1.6, strokeLinecap: "round" }}
      />
    </g>
  );
}

const svgProps = {
  viewBox: "0 0 1600 900",
  preserveAspectRatio: "xMidYMax slice",
  className: "absolute inset-0 h-full w-full",
  "aria-hidden": true as const,
};

/** Lapisan pemandangan: dipisah supaya bisa diberi parallax per lapisan. */
export function getBatikLayers() {
  return {
    sky: (
      <svg {...svgProps}>
        <defs>
          <linearGradient id="bk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--art-sky-1)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--art-sky-2)" }} />
            <stop offset="1" style={{ stopColor: "var(--art-sky-3)" }} />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#bk-sky)" />
        {/* matahari kunyit dengan cincin malam */}
        <g transform="translate(1180 330)">
          {[190, 158, 130].map((r, i) => (
            <circle
              key={r}
              r={r}
              fill="none"
              style={{ stroke: "var(--art-line)", strokeOpacity: 0.14 - i * 0.03, strokeWidth: 1.4 }}
              strokeDasharray={i === 1 ? "2 7" : undefined}
            />
          ))}
          <circle r="104" style={{ fill: "var(--art-sun)" }} />
          <circle r="104" fill="none" style={{ stroke: "var(--art-line)", strokeOpacity: 0.3, strokeWidth: 1.4 }} />
        </g>
      </svg>
    ),
    far: (
      <svg {...svgProps}>
        {FAR_CLOUDS.map((c, i) => (
          <CloudGroup key={i} id={`cm-f${i}`} c={c} opacity={0.7} line={0.22} />
        ))}
      </svg>
    ),
    mid: (
      <svg {...svgProps}>
        {MID_CLOUDS.map((c, i) => (
          <CloudGroup key={i} id={`cm-m${i}`} c={c} />
        ))}
      </svg>
    ),
    near: (
      <svg {...svgProps}>
        <defs>
          <pattern id="bk-isen" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.3" style={{ fill: "var(--art-line)" }} />
            <circle cx="11" cy="11" r="1.3" style={{ fill: "var(--art-line)" }} />
          </pattern>
          <linearGradient id="bk-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--art-ground)" }} />
            <stop offset="1" style={{ stopColor: "var(--art-ground-2)" }} />
          </linearGradient>
          <filter id="bk-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <path d={NEAR_SEA} fill="url(#bk-ground)" />
        <path d={NEAR_SEA} fill="url(#bk-isen)" opacity="0.22" />
        {NEAR_LINES.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            style={{ stroke: "var(--art-line)", strokeOpacity: 0.45 - i * 0.15, strokeWidth: 1.6 }}
          />
        ))}
        <rect
          width="1600"
          height="900"
          filter="url(#bk-grain)"
          opacity="0.08"
          style={{ mixBlendMode: "overlay" }}
        />
      </svg>
    ),
  };
}

/** Ilustrasi teaser editorial. */
export function TeaserArt({ variant }: { variant: "cloud" | "kawung" }) {
  if (variant === "cloud") {
    const c = cloud(170, 150, 330, 30, 4, 1.3);
    const c2 = cloud(60, 176, 240, 24, 3, 2.6);
    return (
      <svg viewBox="0 0 328 184" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="tz-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--art-sky-1)" }} />
            <stop offset="1" style={{ stopColor: "var(--art-sky-3)" }} />
          </linearGradient>
        </defs>
        <rect width="328" height="184" fill="url(#tz-sky)" />
        <circle cx="236" cy="66" r="30" style={{ fill: "var(--art-sun)" }} />
        <circle cx="236" cy="66" r="42" fill="none" style={{ stroke: "var(--art-line)", strokeOpacity: 0.18 }} />
        <CloudGroup id="cm-t1" c={c} />
        <CloudGroup id="cm-t2" c={c2} line={0.3} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 328 184" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="tz-kawung" width="32" height="32" patternUnits="userSpaceOnUse">
          <g fill="none" style={{ stroke: "var(--art-line)", strokeOpacity: 0.45 }} strokeWidth="1.2">
            <ellipse cx="16" cy="8" rx="5" ry="8" />
            <ellipse cx="16" cy="24" rx="5" ry="8" />
            <ellipse cx="8" cy="16" rx="8" ry="5" />
            <ellipse cx="24" cy="16" rx="8" ry="5" />
          </g>
        </pattern>
      </defs>
      <rect width="328" height="184" style={{ fill: "var(--art-ground)" }} />
      <rect width="328" height="184" fill="url(#tz-kawung)" />
      <circle cx="164" cy="92" r="34" style={{ fill: "var(--art-sun)" }} />
      <circle cx="164" cy="92" r="46" fill="none" style={{ stroke: "var(--art-line)", strokeOpacity: 0.3, strokeWidth: 1.4 }} />
    </svg>
  );
}

/** Ilustrasi kecil untuk keadaan kosong, 404, dan loading. */
export function SpotArt({ kind, className }: { kind: "notebook" | "plane" | "drop"; className?: string }) {
  const line = { stroke: "var(--ink)", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 160 120" fill="none" className={className} aria-hidden="true">
      {kind === "notebook" && (
        <g>
          <path d="M20 30 L78 36 L78 100 L20 94 Z" style={{ ...line, fill: "var(--panel)" }} />
          <path d="M140 30 L82 36 L82 100 L140 94 Z" style={{ ...line, fill: "var(--panel)" }} />
          {[50, 62, 74].map((y) => (
            <path key={y} d={`M30 ${y} L70 ${y + 3}`} style={{ ...line, strokeOpacity: 0.35, strokeWidth: 1.4 }} />
          ))}
          <path d="M92 58 C104 48 116 66 128 54" style={{ stroke: "var(--kunyit)", strokeWidth: 3, strokeLinecap: "round" }} />
          <circle cx="128" cy="54" r="3.4" style={{ fill: "var(--kunyit)" }} />
        </g>
      )}
      {kind === "plane" && (
        <g>
          <path d="M18 62 L142 22 L104 98 L84 72 Z" style={{ ...line, fill: "var(--panel)" }} />
          <path d="M142 22 L84 72 L80 96 L92 80" style={line} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${34 + i * 10} ${56 + i * 4} L${60 + i * 10} ${48 + i * 4}`} style={{ ...line, strokeOpacity: 0.3, strokeWidth: 1.4 }} />
          ))}
          <path d="M20 100 C40 90 52 108 72 98" style={{ stroke: "var(--kunyit)", strokeWidth: 3, strokeLinecap: "round" }} />
        </g>
      )}
      {kind === "drop" && (
        <g>
          <path d="M80 18 C80 18 54 52 54 72 A26 26 0 0 0 106 72 C106 52 80 18 80 18 Z" style={{ fill: "var(--kunyit)" }} />
          <path d="M66 74 C66 82 72 90 80 91" style={{ stroke: "var(--kunyit-ink)", strokeOpacity: 0.4, strokeWidth: 3, strokeLinecap: "round" }} />
        </g>
      )}
    </svg>
  );
}
