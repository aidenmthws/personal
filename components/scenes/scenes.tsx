import type { ComponentType } from "react";

import {
  Banana,
  Bank,
  FrameFronds,
  Forest,
  GroveLine,
  Hill,
  Hyacinth,
  Lilies,
  Mist,
  Palm,
  Reeds,
  Ridge,
  Ripples,
  SceneLayers,
  Stone,
  TeaHill,
  WATERLINE,
  noise,
  type ShoreTint,
  type Tint,
} from "./kit";
import {
  Basket,
  Bunting,
  Canoe,
  Church,
  FishingNet,
  FloatingLamps,
  Footbridge,
  House,
  Houseboat,
  Jetty,
  Lamp,
  LampTower,
  Lighthouse,
  NetSilhouette,
  SailBoat,
  Shrine,
  SnakeBoat,
  Stall,
  TulsiPlanter,
  Veranda,
  Waterfall,
} from "./kit-craft";
import {
  Angler,
  BirdFlock,
  Buffalo,
  Climber,
  Cormorant,
  Ducks,
  Egret,
  Elephant,
  Figure,
  GiantSquirrel,
  Hornbill,
  Karimeen,
  Kingfisher,
  Kite,
  Smoke,
  Tahr,
  WashingLine,
} from "./kit-life";

const base = WATERLINE;
const top = (height: number) => WATERLINE - height + 2;

const dawn: Tint = {
  far: "#dfa98f",
  bank: "#7f8f58",
  lip: "#69793f",
  leaf: "#5d7f42",
  shade: "#4a6a36",
  trunk: "#6a4d36",
  roof: "#b0573a",
  wall: "#f2dcc4",
  glow: "#c8a24a",
};

const morning: Tint = {
  far: "#d9c9a0",
  bank: "#6f9450",
  lip: "#5a7c40",
  leaf: "#4b7b3c",
  shade: "#3a6530",
  trunk: "#6f5237",
  roof: "#b4492b",
  wall: "#f3e6c8",
  glow: "#c8a24a",
};

const midday: Tint = {
  far: "#8fc4ae",
  bank: "#4f8a44",
  lip: "#3f7238",
  leaf: "#3c6e30",
  shade: "#2d5a25",
  trunk: "#6f5237",
  roof: "#b4492b",
  wall: "#f3ede0",
  glow: "#c8a24a",
};

const golden: Tint = {
  far: "#d8a468",
  bank: "#6d7a3a",
  lip: "#58642d",
  leaf: "#4d5e2c",
  shade: "#3d4c22",
  trunk: "#5a4029",
  roof: "#a03f24",
  wall: "#f0d8a8",
  glow: "#c8a24a",
};

const sunset: Tint = {
  far: "#b9735d",
  bank: "#556233",
  lip: "#454f29",
  leaf: "#43522a",
  shade: "#333f20",
  trunk: "#4c3524",
  roof: "#933a22",
  wall: "#ebc79c",
  glow: "#c8a24a",
};

const nightfall: Tint = {
  far: "#1f5450",
  bank: "#123f3b",
  lip: "#0d3330",
  leaf: "#0c2f2d",
  shade: "#0a2725",
  trunk: "#0c2f2d",
  roof: "#0b2c2b",
  wall: "#1a4a46",
  glow: "#f3d98b",
};

/* Each scene's far shore, in ride order, a little paler than its own far
   land so it reads as further off. */
const ORDER = ["shore", "boatman", "source", "canal", "water", "lake", "channels", "market", "harbor"];
const SHORE_COLOR: Record<string, string> = {
  shore: "#e3b39a",
  boatman: "#e3b39a",
  source: "#dfc0a6",
  canal: "#cfcc9a",
  water: "#a3cdba",
  lake: "#a3cdba",
  channels: "#d9b27a",
  market: "#c48468",
  harbor: "#22524d",
};

/** The halfway color between two hex colors. */
function mix(a: string, b: string) {
  const channel = (hex: string, shift: number) => (parseInt(hex.slice(1), 16) >> shift) & 255;
  const value = [16, 8, 0].map((shift) => Math.round((channel(a, shift) + channel(b, shift)) / 2));
  return `#${value.map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}

/** A scene's far shore blends halfway to each neighbor's, so the seams match. */
function shoreFor(name: string): ShoreTint {
  const index = ORDER.indexOf(name);
  const own = SHORE_COLOR[name];
  const before = SHORE_COLOR[ORDER[index - 1]] ?? own;
  const after = SHORE_COLOR[ORDER[index + 1]] ?? own;
  return [mix(before, own), own, mix(own, after)];
}

function ShoreScene() {
  const tint = dawn;
  return (
    <SceneLayers
      name="shore"
      shore={shoreFor("shore")}
      far={
        <>
          <Ridge points={[[220, 0], [520, 100], [760, 60], [1040, 150], [1280, 90], [1480, 60], [1600, 0]]} fill="#ecbea2" />
          <GroveLine x={200} width={1400} base={base} height={92} fill={tint.far} />
        </>
      }
      mid={
        <>
          <Bank x={0} width={700} height={38} fill={tint.bank} lip={tint.lip} seed={3} />
          <Bank x={1160} width={440} height={64} fill={tint.bank} lip={tint.lip} seed={2} />
          {/* A small temple under the palms, its lamp tower still lit from the night. */}
          <LampTower x={1256} base={top(64)} scale={1.1} />
          <Shrine x={1357} base={top(64)} scale={0.9} tint={tint} />
          <Palm x={1300} base={top(64)} height={250} lean={-34} tint={tint} sway="sway" />
          <Palm x={1420} base={top(64)} height={300} tint={tint} sway="sway" />
          <Palm x={1530} base={top(64)} height={220} lean={-34} tint={tint} />
          <Palm x={190} base={top(38)} height={160} tint={tint} />
          <Jetty x={1204} width={280} />
          {/* Left alone long enough, the kingfisher dives for a fish and comes back. */}
          <g className="dive ambient">
            <Kingfisher x={1490} base={592} scale={1.2} />
          </g>
          <ellipse className="dive-ring ambient" cx={1432} cy={base + 8} rx="30" ry="5" fill="none" stroke="#fbf7ec" strokeWidth="2" opacity="0" />
          <path className="cast-rope" d="M1206 598Q1176 632 1150 612" fill="none" stroke="#3f3226" strokeWidth="3" strokeLinecap="round" />
          <Canoe x={730} base={base - 2} width={120} />
          <Figure x={786} base={base - 8} scale={0.62} pose="reach" cloth="#e4dccb" />
        </>
      }
      fore={
        <>
          <Ripples color="#f3ede0" lines={[[140, 60, 120], [620, 110, 90], [1040, 44, 150], [1320, 150, 110]]} />
          <Reeds x={1470} color={tint.leaf} />
          <Reeds x={1540} color={tint.shade} />
        </>
      }
      frame={
        <>
          <FrameFronds side="right" fill={tint.shade} />
          <g className="cast-mist">
            <Mist x={420} y={606} width={1180} color="#fbe3cc" />
          </g>
        </>
      }
    />
  );
}

function BoatmanScene() {
  const tint = dawn;
  return (
    <SceneLayers
      name="boatman"
      shore={shoreFor("boatman")}
      far={
        <>
          <Ridge points={[[0, 0], [300, 130], [620, 80], [980, 140], [1400, 60], [1600, 0]]} fill={tint.far} />
          <Mist y={560} color="#fbe3cc" />
        </>
      }
      mid={
        <>
          <GroveLine x={880} width={720} base={top(30)} height={110} fill={tint.far} seed={5} />
          <Bank x={960} width={640} height={32} fill={tint.bank} lip={tint.lip} seed={7} />
          <Bank x={0} width={930} height={74} fill={tint.bank} lip={tint.lip} seed={4} />
          <Banana x={96} base={top(74) + 6} scale={1.05} tint={tint} flip="flip" />
          <Palm x={160} base={top(74)} height={300} lean={14} tint={tint} sway="sway" />
          <Veranda x={150} base={top(74)} tint={tint} />
          <Palm x={590} base={top(74)} height={300} lean={-24} tint={tint} sway="sway" />
          <TulsiPlanter x={556} base={top(74) + 2} tint={tint} />
          <WashingLine x={620} y={top(74) - 62} width={170} colors={["#b4492b", "#f3ede0", "#c8a24a", "#f3ede0"]} />
          <BirdFlock birds={[[640, 210], [690, 180], [600, 160]]} color="#6a4a3c" />
          <Egret x={872} base={base + 2} height={76} />
        </>
      }
      fore={
        <>
          <Ripples color="#f3ede0" lines={[[300, 70, 100], [840, 130, 140], [1240, 60, 120]]} />
          <Ducks x={120} y={110} count={10} />
          <Reeds x={40} color={tint.leaf} />
          <Reeds x={880} color={tint.shade} />
        </>
      }
      frame={<FrameFronds side="left" fill={tint.shade} />}
    />
  );
}

/* Wildflowers along the Source's bank, kept clear of the waterfall's pool. */
const sourceFlowers: [number, string][] = [
  [690, "#e8b830"], [712, "#fbf7ec"], [760, "#c0392b"], [842, "#e8b830"], [864, "#fbf7ec"],
  [982, "#c0392b"], [1008, "#e8b830"], [1330, "#fbf7ec"], [1352, "#e8b830"], [1374, "#c0392b"],
  [1478, "#fbf7ec"], [1500, "#e8b830"],
];

/* Neelakurinji scattered down the slope beside the falls, thickest under the
   crest. Each bloom is a zero-length stroke with a round cap. */
const KURINJI = ["", ""];
for (let index = 0; index < 84; index += 1) {
  const x = Math.round(852 + noise(index, 21) * 246);
  const crest = 462 - (x - 852) * 0.61;
  const y = Math.round(crest + noise(index, 22) ** 1.4 * Math.min(96, 470 - crest));
  KURINJI[index % 3 ? 0 : 1] += `M${x} ${y}h0`;
}

function SourceScene() {
  return (
    <SceneLayers
      name="source"
      shore={shoreFor("source")}
      far={
        <>
          <Ridge points={[[0, 0], [200, 250], [520, 240], [800, 400], [1040, 300], [1300, 380], [1460, 220], [1600, 0]]} fill="#dcbba5" />
          <Ridge points={[[0, 0], [260, 180], [620, 150], [940, 260], [1260, 190], [1480, 110], [1600, 0]]} fill="#cfa98f" />
          <Mist x={100} y={420} width={1400} color="#fbe6c8" />
        </>
      }
      mid={
        <>
          {/* A tall peak and a tea estate carry the Ghats out to the left edge. */}
          <Ridge points={[[0, 0], [260, 300], [460, 440], [660, 300], [860, 140], [1020, 0]]} fill="#d3ad95" />
          <TeaHill x={60} width={800} height={230} fill="#9aa872" row="#6f8650" />
          <Ridge points={[[560, 20], [760, 140], [940, 230], [1080, 330], [1200, 400], [1330, 340], [1470, 230], [1600, 0]]} fill="#8fa070" />
          {/* Neelakurinji in bloom on the slope, as happens once in twelve years. */}
          <g fill="none" strokeLinecap="round">
            <path d={KURINJI[0]} stroke="#8f84c9" strokeWidth="7" />
            <path d={KURINJI[1]} stroke="#cdc6ec" strokeWidth="5" />
          </g>
          <Tahr x={1196} base={249} scale={1.1} flip="flip" />
          <Forest x={760} width={760} base={500} size={30} fill="#7b9462" seed={2} />
          <Forest x={700} width={860} base={566} size={36} fill="#67864f" seed={4} />
          <path d="M1136 330Q1140 268 1206 268Q1272 268 1276 330L1300 612H1112Z" fill="#6d7f58" />
          <Waterfall x={1178} top={288} bottom={612} width={58} />
          <Bank x={620} width={980} height={26} fill="#5a7c40" lip="#4b6a36" seed={6} />
          <g>
            {sourceFlowers.map(([x, color]) => (
              <circle key={x} cx={x} cy={top(26) + 3} r="3.5" fill={color} />
            ))}
          </g>
          <Palm x={1420} base={top(26)} height={190} tint={morning} sway="sway" />
          <GiantSquirrel x={1421} y={511} scale={0.9} />
          <Elephant x={1530} base={top(26) + 4} scale={1.05} />
          <Palm x={1040} base={top(26)} height={150} lean={-16} tint={morning} />
          <BirdFlock birds={[[900, 150], [960, 112], [1010, 164]]} color="#6f5237" />
        </>
      }
      fore={
        <>
          <Stone x={1110} y={40} width={58} fill="#b8a78e" />
          <Stone x={1250} y={96} width={84} fill="#a8967d" />
          <Stone x={1400} y={46} width={50} fill="#b8a78e" />
          <Stone x={1520} y={150} width={70} fill="#a8967d" />
          <Stone x={760} y={190} width={46} fill="#b8a78e" />
          <Ripples color="#fbe6c8" lines={[[220, 90, 110], [660, 150, 120], [1120, 200, 130]]} />
        </>
      }
      frame={
        <Mist x={640} y={520} width={960} color="#fbe6c8" />
      }
    />
  );
}

function CanalScene() {
  const tint = morning;
  const pale = { ...tint, leaf: "#a8b878", shade: "#98aa6a", trunk: "#a8b878" };
  return (
    <SceneLayers
      name="canal"
      shore={shoreFor("canal")}
      far={
        <>
          <Palm x={260} base={base} height={320} tint={pale} />
          <Palm x={640} base={base} height={350} lean={-30} tint={pale} />
          <Palm x={980} base={base} height={300} tint={pale} />
          <GroveLine x={0} width={1600} base={base} height={120} fill="#b6c28a" seed={3} />
        </>
      }
      mid={
        <>
          <Bank x={1040} width={560} height={112} fill={tint.bank} lip={tint.lip} seed={8} />
          <House x={1180} base={top(112)} width={150} tint={tint} />
          <Palm x={1120} base={top(112)} height={320} lean={-20} tint={tint} />
          <Bank x={0} width={1010} height={100} fill={tint.bank} lip={tint.lip} seed={9} />
          <Banana x={84} base={top(100) + 6} tint={tint} flip="flip" />
          <Palm x={150} base={top(100)} height={340} lean={20} tint={tint} sway="sway" />
          <House x={130} base={top(100)} width={170} tint={tint} />
          <Smoke x={200} y={top(100) - 170} />
          <Palm x={340} base={top(100)} height={300} lean={-22} tint={tint} sway="sway" />
          <House x={390} base={top(100)} width={140} tint={tint} />
          <WashingLine x={566} y={top(100) - 62} width={130} colors={["#f3ede0", "#1f7a74", "#f3ede0"]} />
          <Banana x={712} base={top(100) + 2} scale={0.9} tint={tint} flip="flip" />
          <House x={730} base={top(100)} width={150} tint={tint} />
          <Palm x={900} base={top(100)} height={330} lean={-30} tint={tint} sway="sway" />
          <g fill="#a8967d" stroke="#14221f" strokeWidth="2">
            <rect x="524" y={top(32)} width="84" height="14" />
            <rect x="514" y={top(18)} width="104" height="20" />
          </g>
          <Figure x={566} base={top(32)} scale={0.9} cloth="#b4492b" shirt="#f3ede0" wrap="#14221f" />
          <BirdFlock birds={[[520, 110], [580, 84], [640, 124]]} color="#6f5237" />
        </>
      }
      fore={
        <>
          <Ripples color="#fbf2d4" lines={[[180, 70, 110], [760, 120, 140], [1260, 56, 120]]} />
          <Canoe x={60} base={60} width={170} />
          <Buffalo x={400} y={46} scale={0.9} ripple="#fbf2d4" />
          <Reeds x={44} color={tint.leaf} />
          <Reeds x={930} color={tint.shade} />
        </>
      }
      frame={<FrameFronds side="left" fill={tint.shade} />}
    />
  );
}

function WaterScene() {
  const tint = midday;
  return (
    <SceneLayers
      name="water"
      shore={shoreFor("water")}
      far={
        <>
          {/* The wide lake, its far shore low and hazy. */}
          <Hill x={0} width={900} height={34} fill={tint.far} />
          <Hill x={760} width={840} height={46} fill={tint.far} />
          <GroveLine x={0} width={1600} base={base} height={56} fill="#79b39b" seed={6} />
          {/* More nets stand all along the far shore. */}
          <NetSilhouette x={330} scale={1.1} fill="#5f9f88" />
          <NetSilhouette x={560} scale={0.9} fill="#5f9f88" />
          <NetSilhouette x={1210} scale={1} fill="#5f9f88" />
        </>
      }
      mid={
        <>
          <Bank x={0} width={560} height={30} fill={tint.bank} lip={tint.lip} seed={2} />
          <Palm x={200} base={top(30)} height={170} tint={tint} />
          <Palm x={330} base={top(30)} height={210} lean={-30} tint={tint} sway="sway" />
          <FishingNet x={420} scale={1.15} flip="flip" />
          <SnakeBoat x={1090} base={632} length={210} />
          <FishingNet x={820} scale={1.5} />
          {/* An island church among the palms, as on the lake's shores. */}
          <Bank x={1300} width={300} height={44} fill={tint.bank} lip={tint.lip} seed={5} />
          <Palm x={1370} base={top(44)} height={220} lean={-26} tint={tint} sway="sway" />
          {/* The church is drawn half as large again, so its outline is thinned to stay 2 units wide. */}
          <g stroke="#14221f" strokeWidth="1.33" strokeLinejoin="round">
            <Church x={1466} base={top(44)} wall={tint.wall} shade={tint.roof} scale={1.5} />
          </g>
          <Palm x={1530} base={top(44)} height={230} lean={-44} tint={tint} sway="sway" />
          <BirdFlock birds={[[720, 200], [770, 150], [830, 214], [660, 142]]} color="#14221f" />
        </>
      }
      fore={
        <>
          <Ripples color="#d6efe2" lines={[[120, 60, 150], [640, 120, 130], [1100, 50, 170], [1340, 170, 120]]} />
          <Hyacinth x={330} y={160} leaf={tint.leaf} flower="#a98bc9" />
          <Hyacinth x={1430} y={214} leaf={tint.leaf} flower="#a98bc9" />
          <Karimeen x={1230} y={96} ripple="#d6efe2" />
        </>
      }
      frame={<FrameFronds side="right" fill={tint.shade} />}
    />
  );
}

function LakeScene() {
  const tint = midday;
  return (
    <SceneLayers
      name="lake"
      shore={shoreFor("lake")}
      far={
        <>
          <Hill x={0} width={1600} height={44} fill={tint.far} />
          <GroveLine x={0} width={1600} base={base} height={64} fill="#79b39b" seed={9} />
          {/* Islands out on the lake, a shade nearer than the far shore. */}
          <Hill x={520} width={420} height={30} fill="#6aa88e" />
          <GroveLine x={540} width={380} base={base - 8} height={84} fill="#5f9f88" seed={2} />
          <Hill x={1180} width={300} height={22} fill="#6aa88e" />
          <GroveLine x={1200} width={260} base={base - 6} height={70} fill="#5f9f88" seed={5} />
        </>
      }
      mid={
        <>
          <Bank x={1180} width={420} height={30} fill={tint.bank} lip={tint.lip} seed={3} />
          <Palm x={1400} base={top(30)} height={190} tint={tint} />
          <Houseboat x={1090} base={base + 2} width={210} />
          <Houseboat x={50} base={base + 4} width={480} />
          <Figure x={500} base={base - 44} scale={0.9} cloth="#f3ede0" wrap="#b4492b" />
          <SailBoat x={826} base={base} width={96} sail="#f0d8a8" />
          <Cormorant x={1560} base={base + 2} height={46} />
          <BirdFlock birds={[[640, 180], [700, 140], [760, 192]]} color="#14221f" />
          <g className="arrive-lift">
            <Kite x={340} y={290} />
          </g>
        </>
      }
      fore={
        <>
          <Ripples color="#d6efe2" lines={[[80, 210, 150], [560, 40, 130], [1120, 180, 150]]} />
          <g stroke="#14221f" strokeWidth="2">
            <rect x="110" y="136" width="380" height="16" fill="#6f5237" />
            <rect x="150" y="152" width="30" height="18" fill="#6f5237" />
            <rect x="420" y="152" width="30" height="18" fill="#6f5237" />
          </g>
          <Basket x={150} base={136} size={50} />
          <Basket x={224} base={136} size={40} />
          <Basket x={380} base={136} size={46} />
          <Ducks x={640} y={200} count={7} />
          <Canoe x={1130} base={170} width={190} />
          <Figure x={1230} base={162} scale={0.8} pose="reach" cloth="#f3ede0" wrap="#1f7a74" />
          <Hyacinth x={1450} y={130} leaf={tint.leaf} flower="#a98bc9" />
          <Lilies pads={[[880, 120, 20], [924, 138, 15], [956, 112, 17]]} leaf={tint.bank} flower="#ee9fae" />
        </>
      }
    />
  );
}

function ChannelsScene() {
  const tint = golden;
  return (
    <SceneLayers
      name="channels"
      shore={shoreFor("channels")}
      far={
        <>
          <Hill x={300} width={1300} height={110} fill={tint.far} />
          <GroveLine x={200} width={1400} base={base} height={100} fill="#b7904f" seed={4} />
        </>
      }
      mid={
        <>
          <Bank x={0} width={660} height={56} fill={tint.bank} lip={tint.lip} seed={4} />
          <Palm x={210} base={top(56)} height={210} tint={tint} />
          <Bank x={1490} width={110} height={84} fill={tint.bank} lip={tint.lip} seed={2} />
          <Palm x={1530} base={top(84)} height={280} lean={-62} tint={tint} sway="sway" />
          <Footbridge x={1240} width={330} base={top(64)} />
          <Bank x={990} width={330} height={92} fill={tint.bank} seed={7} />
          <Palm x={1090} base={top(92)} height={290} lean={20} tint={tint} sway="sway" />
          <Climber x={1093} y={366} scale={0.9} />
          <Banana x={1152} base={top(92) + 2} scale={0.95} tint={tint} />
          <Palm x={1210} base={top(92)} height={250} lean={-26} tint={tint} />
          <Angler x={1445} base={480} water={base} scale={0.9} cloth="#f0d8a8" wrap="#a03f24" />
          <g className="arrive-lift">
            <Hornbill x={800} y={170} scale={1.4} />
          </g>
        </>
      }
      fore={
        <>
          <Stone x={1146} y={214} width={30} fill="#8c7a5e" />
          <Stone x={1098} y={190} width={18} fill="#a08d70" />
          <Ripples color="#f6d79a" lines={[[260, 90, 120], [760, 60, 110], [1350, 120, 130]]} />
          <Lilies pads={[[250, 150, 22], [296, 172, 16], [334, 142, 18], [212, 186, 14]]} leaf={tint.bank} flower="#ee9fae" />
          <Lilies pads={[[1384, 204, 20], [1430, 226, 15], [1466, 194, 17]]} leaf={tint.bank} flower="#ee9fae" />
          <Reeds x={70} color={tint.leaf} />
        </>
      }
      frame={<FrameFronds side="right" fill={tint.shade} />}
    />
  );
}

function MarketScene() {
  const tint = sunset;
  const spice = ["#b4492b", "#c8a24a", "#4b7b3c", "#6f5237"];
  const reversed = [...spice].reverse();
  const flags = ["#b4492b", "#c8a24a", "#f3ede0", "#4b7b3c"];
  return (
    <SceneLayers
      name="market"
      shore={shoreFor("market")}
      far={
        <>
          <Hill x={200} width={1400} height={80} fill={tint.far} />
          <GroveLine x={0} width={1600} base={base} height={90} fill="#a5704a" seed={8} />
        </>
      }
      mid={
        <>
          <Bank x={960} width={640} height={32} fill={tint.bank} lip={tint.lip} seed={5} />
          <Palm x={1460} base={top(32)} height={200} tint={tint} />
          <Bank x={0} width={950} height={70} fill={tint.bank} lip={tint.lip} seed={6} />
          <Palm x={36} base={top(70)} height={350} lean={140} tint={tint} sway="sway" />
          <Palm x={900} base={top(70)} height={330} lean={-30} tint={tint} sway="sway" />
          <Bunting from={[150, top(70) - 262]} to={[892, top(70) - 262]} colors={flags} />
          <Stall index={0} x={72} base={top(70)} awning="#b4492b" jars={spice} />
          <Stall index={1} x={280} base={top(70)} awning="#f0d8a8" jars={reversed} />
          <Stall index={2} x={488} base={top(70)} awning="#4b7b3c" jars={spice} />
          <Stall index={3} x={696} base={top(70)} awning="#c8a24a" jars={reversed} />
          <Figure x={268} base={top(58)} cloth="#f3ede0" wrap="#b4492b" />
          <Figure x={476} base={top(58)} scale={0.96} cloth="#1f7a74" shirt="#f0d8a8" wrap="#14221f" />
          <Figure x={684} base={top(58)} scale={1.02} cloth="#b4492b" shirt="#f3ede0" wrap="#f3ede0" />
        </>
      }
      fore={
        <>
          <Ripples color="#f6d79a" lines={[[160, 80, 130], [720, 50, 140], [1220, 110, 150]]} />
          <Canoe x={760} base={96} width={150} />
          <Reeds x={44} color={tint.leaf} />
        </>
      }
      frame={<FrameFronds side="left" fill={tint.shade} />}
    />
  );
}

function HarborScene() {
  const tint = nightfall;
  const lamps = [760, 1000, 1200, 1460];
  const lights = ["#f3d98b"];
  return (
    <SceneLayers
      name="harbor"
      shore={shoreFor("harbor")}
      far={
        <>
          <Hill x={0} width={800} height={70} fill={tint.far} />
          <Hill x={700} width={900} height={100} fill={tint.far} />
          <GroveLine x={0} width={1600} base={base} height={90} fill="#1a4a46" seed={7} />
          <Lighthouse x={1236} base={base - 60} scale={2.3} wall="#3d7d74" band="#1a4a46" />
        </>
      }
      mid={
        <>
          <Bank x={0} width={520} height={44} fill={tint.bank} lip={tint.lip} seed={8} />
          <Palm x={200} base={top(44)} height={190} tint={tint} />
          <Bank x={640} width={960} height={70} fill={tint.bank} lip={tint.lip} seed={3} />
          <House x={800} base={top(70)} width={150} tint={tint} lit="lit" />
          <House x={1030} base={top(70)} width={130} tint={tint} lit="lit" />
          <House x={1240} base={top(70)} width={170} tint={tint} lit="lit" />
          <Palm x={1500} base={top(70)} height={290} lean={-38} tint={tint} sway="sway" />
          <Bunting from={[760, top(70) - 136]} to={[1000, top(70) - 136]} sag={16} colors={lights} />
          <Bunting from={[1200, top(70) - 136]} to={[1460, top(70) - 136]} sag={16} colors={lights} />
          {lamps.map((x, order) => (
            <Lamp key={x} x={x} base={top(70)} lit="lit" order={order} />
          ))}
          <Jetty x={640} width={210} />
          <Figure x={716} base={top(26) - 12} cloth="#c9d6d0" shirt="#0c2f2d" wrap="#0c2f2d" />
          <Houseboat x={1380} base={base + 2} width={200} />
          <g stroke="#0a2725" strokeWidth="6" strokeLinecap="round">
            <path d="M560 630L568 400M594 630L584 448" />
          </g>
          <Canoe x={500} base={base} width={180} />
        </>
      }
      fore={
        <>
          <g className="arrive-lamp" stroke="#f3d98b" strokeLinecap="round" strokeWidth="4" opacity="0.55">
            {lamps.map((x) => (
              <path key={x} d={`M${x - 16} 14h32M${x - 24} 44h48M${x - 12} 78h24M${x - 18} 112h36`} />
            ))}
          </g>
          <Ripples color="#f3d98b" lines={[[300, 120, 110], [880, 190, 120]]} />
          <FloatingLamps lamps={[[690, 150], [776, 196], [1090, 168], [1196, 214], [1340, 150], [1452, 206], [1530, 120]]} />
        </>
      }
    />
  );
}

export const scenes: Record<string, ComponentType> = {
  shore: ShoreScene,
  boatman: BoatmanScene,
  source: SourceScene,
  canal: CanalScene,
  water: WaterScene,
  lake: LakeScene,
  channels: ChannelsScene,
  market: MarketScene,
  harbor: HarborScene,
};
