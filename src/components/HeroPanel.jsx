const MONTH_IMAGES = [
  { bg: "linear-gradient(160deg,#1a3a5c 0%,#2d6a9f 50%,#4a90d9 100%)", scene: "winter" },
  { bg: "linear-gradient(160deg,#2c1654 0%,#6b3fa0 50%,#9b6fd4 100%)", scene: "mountain" },
  { bg: "linear-gradient(160deg,#1a4a2e 0%,#2d7a4f 50%,#52b788 100%)", scene: "spring" },
  { bg: "linear-gradient(160deg,#3d5a00 0%,#6b8e23 50%,#9dc209 100%)", scene: "bloom" },
  { bg: "linear-gradient(160deg,#5c3317 0%,#a0522d 50%,#d4845a 100%)", scene: "sunset" },
  { bg: "linear-gradient(160deg,#004d6b 0%,#0077a8 50%,#00b4d8 100%)", scene: "ocean" },
  { bg: "linear-gradient(160deg,#1c3a1c 0%,#2e6b2e 50%,#52a852 100%)", scene: "forest" },
  { bg: "linear-gradient(160deg,#5c4a00 0%,#a07800 50%,#d4b000 100%)", scene: "harvest" },
  { bg: "linear-gradient(160deg,#4a1a00 0%,#8b3a00 50%,#c46200 100%)", scene: "autumn" },
  { bg: "linear-gradient(160deg,#1a1a3e 0%,#2d2d7a 50%,#5555c8 100%)", scene: "night" },
  { bg: "linear-gradient(160deg,#3a1c3a 0%,#6b306b 50%,#9d5a9d 100%)", scene: "twilight" },
  { bg: "linear-gradient(160deg,#1a2a4a 0%,#2d4a8a 50%,#4a7ac8 100%)", scene: "winter" },
];

const MONTHS_FULL = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function HeroPanel({ month, year, darkMode }) {
  const img = MONTH_IMAGES[month];

  return (
    <div className="hero-panel" style={{ background: img.bg }}>
      {/* Decorative landscape SVG */}
      <svg className="hero-svg" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <SceneIllustration scene={img.scene} />
      </svg>

      {/* Blue chevron shape with month label — matches reference */}
      <div className="hero-label-wrap">
        <div className="hero-chevron">
          <svg viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,0 L320,0 L320,80 L160,45 L0,80 Z" fill="#1976d2" />
            <path d="M0,0 L140,0 L0,55 Z" fill="rgba(255,255,255,0.08)" />
          </svg>
          <div className="hero-month-text">
            <span className="hero-year-num">{year}</span>
            <span className="hero-month-name">{MONTHS_FULL[month].toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SceneIllustration({ scene }) {
  switch (scene) {
    case "mountain":
      return (
        <>
          <rect width="800" height="300" fill="rgba(0,0,0,0.15)" />
          <polygon points="0,300 200,80 400,300" fill="rgba(255,255,255,0.12)" />
          <polygon points="150,300 380,60 600,300" fill="rgba(255,255,255,0.08)" />
          <polygon points="400,300 600,100 800,300" fill="rgba(255,255,255,0.10)" />
          <ellipse cx="600" cy="60" rx="80" ry="30" fill="rgba(255,255,255,0.15)" />
          <ellipse cx="200" cy="40" rx="100" ry="35" fill="rgba(255,255,255,0.12)" />
          {/* Climber figure */}
          <g transform="translate(380,120)">
            <circle cx="0" cy="-30" r="8" fill="rgba(255,255,255,0.9)" />
            <line x1="0" y1="-22" x2="0" y2="10" stroke="rgba(255,255,255,0.9)" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="-10" x2="-12" y2="5" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="-10" x2="15" y2="-20" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="10" x2="-8" y2="28" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="10" x2="8" y2="28" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="15" y1="-20" x2="25" y2="-35" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <rect x="340" y="240" width="120" height="60" fill="rgba(255,255,255,0.05)" rx="4" />
        </>
      );
    case "winter":
      return (
        <>
          <rect width="800" height="300" fill="rgba(0,0,0,0.1)" />
          {[80,180,320,480,620,720].map((x,i) => (
            <ellipse key={i} cx={x} cy={30 + (i%3)*15} rx={60+i*8} ry={25+i*4} fill="rgba(255,255,255,0.15)" />
          ))}
          <polygon points="0,300 100,160 200,300" fill="rgba(255,255,255,0.12)" />
          <polygon points="100,300 250,120 400,300" fill="rgba(255,255,255,0.15)" />
          <polygon points="350,300 500,140 650,300" fill="rgba(255,255,255,0.10)" />
          <polygon points="600,300 720,170 800,300" fill="rgba(255,255,255,0.12)" />
          <rect x="0" y="265" width="800" height="35" fill="rgba(255,255,255,0.2)" rx="0" />
        </>
      );
    case "ocean":
      return (
        <>
          <rect width="800" height="180" fill="rgba(0,60,100,0.3)" />
          {[0,1,2,3,4].map(i => (
            <path key={i} d={`M${i*160},${180+i*20} Q${i*160+40},${160+i*20} ${i*160+80},${180+i*20} Q${i*160+120},${200+i*20} ${i*160+160},${180+i*20}`} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          ))}
          <ellipse cx="650" cy="50" rx="70" ry="25" fill="rgba(255,255,255,0.8)" />
          <line x1="650" y1="75" x2="650" y2="200" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6,4" />
        </>
      );
    default:
      return (
        <>
          <rect width="800" height="300" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="300" cy="60" rx="130" ry="45" fill="rgba(255,255,255,0.13)" />
          <ellipse cx="600" cy="40" rx="100" ry="35" fill="rgba(255,255,255,0.10)" />
          <polygon points="0,300 180,120 360,300" fill="rgba(255,255,255,0.10)" />
          <polygon points="300,300 520,90 740,300" fill="rgba(255,255,255,0.08)" />
          <polygon points="600,300 720,160 800,300" fill="rgba(255,255,255,0.09)" />
        </>
      );
  }
}
