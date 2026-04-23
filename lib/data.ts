export type Work = {
  id: string;
  num: string;
  title: string;
  emphasis: string;
  jp: string;
  tags: string[];
  year: string;
  previewKey: string;
};

export const works: Work[] = [
  {
    id: "sogen",
    num: "W — 01",
    title: "Sōgen",
    emphasis: "Editor",
    jp: "草原エディタ",
    tags: ["Rust", "CRDT", "Tauri"],
    year: "2026 · Ongoing",
    previewKey: "p1",
  },
  {
    id: "suiboku",
    num: "W — 02",
    title: "Suiboku",
    emphasis: "Design System",
    jp: "水墨デザイン",
    tags: ["React", "Tokens", "Motion"],
    year: "2025",
    previewKey: "p2",
  },
  {
    id: "koan",
    num: "W — 03",
    title: "Kōan,",
    emphasis: "a calm inbox",
    jp: "公案",
    tags: ["Swift", "AI", "Local-first"],
    year: "2025",
    previewKey: "p3",
  },
  {
    id: "yugen",
    num: "W — 04",
    title: "Yūgen",
    emphasis: "Synthesizer",
    jp: "幽玄シンセ",
    tags: ["WebAudio", "WASM", "DSP"],
    year: "2024",
    previewKey: "p4",
  },
  {
    id: "tofu",
    num: "W — 05",
    title: "Tofu-OS",
    emphasis: "type specimen",
    jp: "豆腐",
    tags: ["Typography", "CJK", "Variable"],
    year: "2023",
    previewKey: "p5",
  },
  {
    id: "kiko",
    num: "W — 06",
    title: "Kikō",
    emphasis: "weather client",
    jp: "気候",
    tags: ["iOS", "MapKit", "Ambient"],
    year: "2022",
    previewKey: "p6",
  },
];

export type Skill = {
  num: string;
  kanji: string;
  category: string;
  name: string;
  list: string;
};

export const skills: Skill[] = [
  { num: "01", kanji: "語", category: "Languages", name: "Spoken by the machine", list: "TypeScript · Rust · Swift · Go · Python · Elixir" },
  { num: "02", kanji: "画", category: "Interface", name: "Drawing the surface", list: "React · SwiftUI · Figma · Motion · WebGL" },
  { num: "03", kanji: "根", category: "Systems", name: "Below the waterline", list: "Postgres · CRDTs · SQLite · Redis · Kafka" },
  { num: "04", kanji: "音", category: "Sound & Motion", name: "Everything that moves", list: "WebAudio · DSP · Framer Motion · Rive · After Effects" },
  { num: "05", kanji: "字", category: "Typography", name: "Setting with care", list: "Variable fonts · CJK layout · OpenType · Grids" },
  { num: "06", kanji: "網", category: "Network", name: "The space between", list: "gRPC · Tailscale · WebRTC · libp2p · Sync engines" },
  { num: "07", kanji: "智", category: "Machine learning", name: "Borrowed intuition", list: "Local LLMs · Embeddings · MLX · Transformers.js" },
  { num: "08", kanji: "藝", category: "Craft", name: "Unquantifiable", list: "Pacing · Writing · Brand voice · Detail · Taste" },
];

// Rendered directly in component; kept as data-only here
export const journalEntries = [
  {
    meta: "Essay · 12 min",
    date: "Apr 2026",
    titleParts: { pre: "", em: "The software", post: " of slowness — on 80ms, pacing, and trust." },
    excerptParts: { pre: "Why I think most tools would improve by being ", em: "deliberately", post: " a fraction slower, and what pacing has to do with honesty." },
    cta: "Read the piece →",
  },
  {
    meta: "Note · 4 min",
    date: "Feb 2026",
    titleParts: { pre: "Local-first, ", em: "Japanese", post: "-first: building CRDTs for CJK text." },
    excerptParts: { pre: "Field notes from a year of trying to make a collaborative editor that ", em: "respects", post: " vertical text, furigana, and composed input." },
    cta: "Read the piece →",
  },
  {
    meta: "Talk · 28 min",
    date: "Nov 2025",
    titleParts: { pre: "A ", em: "handful", post: " of stones — lessons from small teams." },
    excerptParts: { pre: "A talk for Config about the strange compounding returns of teams that choose to stay ", em: "small on purpose", post: "." },
    cta: "Watch the talk →",
  },
];

// Preview SVG builders (strings injected via dangerouslySetInnerHTML on hover)
const p4Paths = Array.from({ length: 20 })
  .map((_, i) => `<path d="M${20 + i * 16} 60 Q ${28 + i * 16} ${60 + Math.sin(i) * 30} ${20 + i * 16} 200" />`)
  .join("");

export const previewSvgs: Record<string, string> = {
  p1: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <rect width="360" height="240" fill="#f4f1ea"/>
    <g filter="url(#inkbleed)">
      <path d="M20 180 Q 90 80 180 140 T 340 120" stroke="#0a0a0a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>
      <circle cx="300" cy="60" r="22" fill="#b22222" opacity=".9"/>
    </g>
    <text x="20" y="220" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#0a0a0a">SŌGEN · CRDT EDITOR</text>
  </svg>`,
  p2: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <rect width="360" height="240" fill="#f4f1ea"/>
    <g>
      <rect x="20" y="20" width="80" height="80" fill="#0a0a0a"/>
      <rect x="110" y="20" width="80" height="80" fill="#0a0a0a" opacity=".6"/>
      <rect x="200" y="20" width="80" height="80" fill="#0a0a0a" opacity=".3"/>
      <rect x="290" y="20" width="50" height="80" fill="#b22222"/>
      <line x1="20" y1="130" x2="340" y2="130" stroke="#0a0a0a"/>
      <text x="20" y="160" font-family="Cormorant Garamond" font-style="italic" font-size="28" fill="#0a0a0a">Suiboku</text>
      <text x="20" y="220" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#0a0a0a">DESIGN SYSTEM · TOKENS</text>
    </g>
  </svg>`,
  p3: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <rect width="360" height="240" fill="#0a0a0a"/>
    <g>
      <circle cx="180" cy="120" r="70" fill="none" stroke="#f4f1ea" stroke-width="2"/>
      <circle cx="180" cy="120" r="8" fill="#b22222"/>
      <text x="20" y="220" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#f4f1ea">KŌAN · CALM INBOX</text>
    </g>
  </svg>`,
  p4: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <rect width="360" height="240" fill="#f4f1ea"/>
    <g stroke="#0a0a0a" fill="none" stroke-width="1">
      ${p4Paths}
      <rect x="20" y="40" width="320" height="2" fill="#b22222"/>
    </g>
    <text x="20" y="230" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#0a0a0a">YŪGEN · WEB SYNTH</text>
  </svg>`,
  p5: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <rect width="360" height="240" fill="#f4f1ea"/>
    <text x="40" y="160" font-family="Noto Serif JP" font-size="140" fill="#0a0a0a" font-weight="300">永</text>
    <text x="200" y="80" font-family="Cormorant Garamond" font-style="italic" font-size="28" fill="#b22222">Tofu</text>
    <text x="200" y="220" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#0a0a0a">TYPE SPECIMEN · CJK</text>
  </svg>`,
  p6: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4f1ea"/><stop offset="1" stop-color="#d0c8b8"/></linearGradient></defs>
    <rect width="360" height="240" fill="url(#sky)"/>
    <circle cx="280" cy="70" r="32" fill="#b22222" opacity=".9"/>
    <path d="M0,180 L60,150 L120,170 L200,130 L260,165 L340,140 L360,170 L360,240 L0,240 Z" fill="#0a0a0a" opacity=".4"/>
    <text x="20" y="225" font-family="JetBrains Mono" font-size="10" letter-spacing="2" fill="#0a0a0a">KIKŌ · AMBIENT WEATHER</text>
  </svg>`,
};
