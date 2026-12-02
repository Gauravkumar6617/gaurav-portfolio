// Original pixel-art mascots, one per project. Each row is a string; one char = one pixel.
// k outline · a accent · A accent dark · w white · y yellow · p cheek · g grey · l metal · . empty
const base: Record<string, string> = { k: "#0f172a", w: "#f8fafc", y: "#facc15", p: "#f9a8d4", g: "#475569", l: "#cbd5e1" };

type Sprite = { role: string; color: string; dark: string; px: string[] };

const robot = (role: string, color: string, dark: string, wave = false): Sprite => ({
  role,
  color,
  dark,
  px: [
    ".....yy.....",
    ".....ll.....",
    ".kkkkkkkkkk.",
    ".kwwwwwwwwk.",
    ".kwkkkkkkwk.",
    ".kwkakkakwk.",
    ".kwkkkkkkwk.",
    wave ? ".kwwwwwwwwkl" : ".kwwwwwwwwk.",
    wave ? ".kkkkkkkkkkl" : ".kkkkkkkkkk.",
    wave ? ".lkaaaaaak.." : ".lkaaaaaakl.",
    wave ? ".lkaywwyak.." : ".lkaywwyakl.",
    "..kAAAAAAk..",
    "..kk....kk..",
  ],
});

export const sprites: Record<string, Sprite> = {
  "fastapi-development": robot("the builder", "#10b981", "#047857"),
  "ai-chatbots-and-agents": robot("the thinker", "#8b5cf6", "#6d28d9"),
  "n8n-automation": robot("the connector", "#f97316", "#c2410c"),
  "production-support": robot("the fixer", "#38bdf8", "#0369a1"),
  hello: robot("hello", "#6366f1", "#4338ca", true),
  resume: {
    role: "the paperwork",
    color: "#6366f1",
    dark: "#4338ca",
    px: [
      ".....yy..........",
      ".....ll..........",
      ".kkkkkkkkkk......",
      ".kwwwwwwwwk......",
      ".kwkkkkkkwk.kkkkk",
      ".kwkakkakwk.kwwwk",
      ".kwkkkkkkwk.kgggk",
      ".kwwwwwwwwk.kwwwk",
      ".kkkkkkkkkk.kgggk",
      ".lkaaaaaakllkwwwk",
      ".lkaywwyak..kgggk",
      "..kAAAAAAk..kkkkk",
      "..kk....kk.......",
    ],
  },
  pricing: {
    role: "the accountant",
    color: "#f59e0b",
    dark: "#b45309",
    px: [
      ".....yy..........",
      ".....ll..........",
      ".kkkkkkkkkk......",
      ".kwwwwwwwwk......",
      ".kwkkkkkkwk......",
      ".kwkakkakwk......",
      ".kwkkkkkkwk......",
      ".kwwwwwwwwk..kkk.",
      ".kkkkkkkkkk.kyyyk",
      ".lkaaaaaakllkykyk",
      ".lkaywwyak..kyyyk",
      "..kAAAAAAk...kkk.",
      "..kk....kk.......",
    ],
  },
  verified: {
    role: "the notary",
    color: "#22c55e",
    dark: "#15803d",
    px: [
      ".....yy...........",
      ".....ll...........",
      ".kkkkkkkkkk.......",
      ".kwwwwwwwwk.......",
      ".kwkkkkkkwk.......",
      ".kwkakkakwk.......",
      ".kwkkkkkkwk.kkkkkk",
      ".kwwwwwwwwk.kaaawk",
      ".kkkkkkkkkk.kwawak",
      ".lkaaaaaakllkawaak",
      ".lkaywwyak..kkkkkk",
      "..kAAAAAAk........",
      "..kk....kk........",
    ],
  },
  wrklyst: {
    role: "the toolbox",
    color: "#f59e0b",
    dark: "#b45309",
    px: [
      "....llllll....",
      "....l....l....",
      "kkkkkkkkkkkkkk",
      "kaaaaaaaaaaaak",
      "kaawwaaaawwaak",
      "kaawkaaaawkaak",
      "kaaaaaaaaaaaak",
      "kpaaaakkaaaapk",
      "kAAAAAAAAAAAAk",
      "kAAAyyAAyyAAAk",
      "kAAAAAAAAAAAAk",
      "kkkkkkkkkkkkkk",
    ],
  },
  hookforge: {
    role: "the courier",
    color: "#8b5cf6",
    dark: "#6d28d9",
    px: [
      ".....lll....",
      "....l...l...",
      "........l...",
      "....l...l...",
      ".....lll....",
      "kkkkkkkkkkkk",
      "kaaaayyaaaak",
      "kawkayyawkak",
      "kpaaakkaaapk",
      "kAAAAyyAAAAk",
      "kAAAAyyAAAAk",
      "kkkkkkkkkkkk",
    ],
  },
  magebroker: {
    role: "the inspector",
    color: "#14b8a6",
    dark: "#0f766e",
    px: [
      ".....yy.....",
      ".....ll.....",
      ".kkkkkkkkkk.",
      ".kaaaaayyyk.",
      ".kwkaaaykyk.",
      ".kaaaaayyyk.",
      ".kpaaaaaapk.",
      ".kaaakkaaak.",
      ".kkkkkkkkkk.",
      "...kAAAAk...",
      "..kAAggAAk..",
      "..kkkkkkkk..",
    ],
  },
  relieftrace: {
    role: "the tracker",
    color: "#38bdf8",
    dark: "#0369a1",
    px: [
      "....kkkk....",
      "..kkaaaakk..",
      ".kaaaaaaaak.",
      ".kawkaawkak.",
      "kaaaaaaaaaak",
      "kpaaakkaaapk",
      ".kaaaaaaaak.",
      ".kAAAAAAAAk.",
      "..kAAAAAAk..",
      "...kAAAAk...",
      "....kAAk....",
      ".....kk.....",
      "...gggggg...",
    ],
  },
  healthbridge: {
    role: "the medic",
    color: "#fb7185",
    dark: "#be123c",
    px: [
      ".kkk....kkk.",
      "kaaak..kaaak",
      "kaaaakkaaaak",
      "kaawkaawkaak",
      "kpaaaaaaaapk",
      ".kaaakkaaak.",
      "..kaaaaaak..",
      "...kAAAAk...",
      "....kAAk....",
      ".....kk.....",
    ],
  },
  blogbyte: {
    role: "the writer",
    color: "#34d399",
    dark: "#047857",
    px: [
      "..g.g.g.g...",
      ".kkkkkkkkk.p",
      ".kwwwwwwwk.y",
      ".kwkwwwkwk.y",
      ".kpwwwwwpk.y",
      ".kwwkkkwwk.y",
      ".kwwwwwwwk.y",
      ".kwaaaaawk.w",
      ".kwwwwwwwk.k",
      ".kwaaawwwk..",
      ".kkkkkkkkk..",
    ],
  },
};

export const spriteFor = (slug: string) => sprites[slug] ?? sprites.magebroker;

export function Mascot({ slug, className, style }: { slug: string; className?: string; style?: React.CSSProperties }) {
  const s = spriteFor(slug);
  const color = (c: string) => (c === "a" ? s.color : c === "A" ? s.dark : base[c]);
  const w = Math.max(...s.px.map((r) => r.length));
  const rects: React.ReactNode[] = [];
  s.px.forEach((row, y) => {
    // one <rect> per run of same-colour pixels
    for (let x = 0; x < row.length; ) {
      let end = x;
      while (row[end + 1] === row[x]) end++;
      if (row[x] !== ".") rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={end - x + 1} height={1} fill={color(row[x])} />);
      x = end + 1;
    }
  });
  return (
    <svg viewBox={`0 0 ${w} ${s.px.length}`} shapeRendering="crispEdges" aria-hidden="true" className={className} style={style}>
      {rects}
    </svg>
  );
}

const sparkles = [
  [12, 18], [82, 14], [90, 52], [8, 62], [70, 82], [28, 86], [50, 8],
];

// Dark "screen" with an accent glow, twinkling sparkles and the floating mascot.
export function MascotPanel({ slug, className = "" }: { slug: string; className?: string }) {
  const s = spriteFor(slug);
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0b1120] ${className}`}
      style={{ backgroundImage: `radial-gradient(circle at 50% 45%, ${s.color}66, transparent 70%)` }}
    >
      {sparkles.map(([x, y], i) => (
        <span
          key={i}
          aria-hidden="true"
          className="sparkle absolute font-mono text-sm leading-none"
          style={{ left: `${x}%`, top: `${y}%`, color: i % 2 ? s.color : "#cbd5e1", animationDelay: `${i * 0.4}s` }}
        >
          +
        </span>
      ))}
      <Mascot slug={slug} className="mascot h-[55%] w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]" />
    </div>
  );
}

// A row of the service robots, bobbing out of step. Decorative.
export function RobotParade({ slugs, className = "" }: { slugs: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-end gap-4 ${className}`}>
      {slugs.map((slug, i) => (
        <Mascot key={slug} slug={slug} className="mascot wiggle h-10 w-auto" style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
    </div>
  );
}
