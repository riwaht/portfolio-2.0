// Little hand-drawn portraits of each pot, keyed by a piece's `art`. Flat, layered
// vessels with a hint of glaze pooling, throwing rings, and the quirks that make
// each one itself (a raw rim patch, a warped lip, a drip to the foot).

function AmberCup() {
  return (
    <>
      <path d="M29,30 C27,60 33,82 50,82 C67,82 73,60 71,30 Z" fill="#C0842F" />
      <path d="M33,54 C32,72 40,80 50,80 C60,80 68,72 67,54 C60,60 40,60 33,54 Z" fill="#8A5A1C" />
      <path d="M37,34 C35,55 38,74 42,78 C40,60 39,42 41,34 Z" fill="#E4B25E" opacity="0.7" />
      <path d="M31,44 C42,47 58,47 69,44" stroke="#9C6A22" strokeWidth="1" fill="none" opacity="0.45" />
      <path d="M31,58 C42,61 58,61 69,58" stroke="#9C6A22" strokeWidth="1" fill="none" opacity="0.35" />
      <ellipse cx="50" cy="30" rx="21" ry="6" fill="#D69A3E" />
      <ellipse cx="50" cy="30" rx="14" ry="3.6" fill="#0E1116" />
      <path d="M62,25 C68,25 71,29 70,32 L65,31 C65,28 63,27 59,27 Z" fill="#D6C9AC" />
    </>
  );
}

function BlueBowl() {
  return (
    <>
      <path d="M20,44 C22,70 35,82 50,82 C65,82 78,70 80,44 Z" fill="#6E93C8" />
      <path d="M28,66 C34,78 42,80 50,80 C58,80 66,78 72,66 C64,72 36,72 28,66 Z" fill="#B79A72" opacity="0.5" />
      <path d="M20,44 C24,38 40,36 50,36 C61,36 76,38 80,45 C76,50 61,52 50,52 C39,52 24,50 20,44 Z" fill="#88A9D6" />
      <path d="M26,44 C30,40 42,39 50,39 C59,39 70,40 74,44 C70,48 59,49 50,49 C41,49 30,48 26,44 Z" fill="#E7EDF4" />
      <g fill="#3E6BB0">
        <circle cx="42" cy="43" r="1.4" /><circle cx="55" cy="45" r="1.2" /><circle cx="49" cy="42" r="1" />
        <circle cx="60" cy="43" r="1.1" /><circle cx="46" cy="46" r="0.9" /><circle cx="35" cy="44" r="1" />
      </g>
    </>
  );
}

function GreenBowl() {
  return (
    <>
      <path d="M19,45 C21,71 34,83 50,83 C66,83 79,71 81,45 Z" fill="#7D9E76" />
      <path d="M27,67 C33,79 42,81 50,81 C58,81 67,79 73,67 C64,73 36,73 27,67 Z" fill="#4E6E4A" opacity="0.5" />
      <path d="M19,45 C23,39 40,37 50,37 C60,37 77,39 81,46 C77,51 60,53 50,53 C40,53 23,51 19,45 Z" fill="#A9CFC0" />
      <ellipse cx="50" cy="45" rx="25" ry="6.2" fill="#4E6E4A" />
      <g fill="#CBB86A">
        <circle cx="43" cy="44" r="1.3" /><circle cx="55" cy="46" r="1.2" /><circle cx="49" cy="43" r="1" />
        <circle cx="59" cy="44" r="1.1" /><circle cx="46" cy="47" r="0.9" /><circle cx="52" cy="48" r="1" />
      </g>
    </>
  );
}

function BrushedBowl() {
  return (
    <>
      <path d="M20,44 C22,70 35,82 50,82 C65,82 78,70 80,44 Z" fill="#C89C6D" />
      <path d="M28,66 C34,78 42,80 50,80 C58,80 66,78 72,66 C64,72 36,72 28,66 Z" fill="#9E7443" opacity="0.45" />
      <path d="M24,52 C36,56 64,56 76,52" stroke="#A87C4B" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M27,61 C37,65 63,65 73,61" stroke="#A87C4B" strokeWidth="1" fill="none" opacity="0.3" />
      <path d="M20,44 C24,38 40,36 50,36 C61,36 76,38 80,45 C76,50 61,52 50,52 C39,52 24,50 20,44 Z" fill="#EDE4D3" />
      <ellipse cx="50" cy="44" rx="24.6" ry="6" fill="#E3D8C2" />
      <g fill="#8C6142" opacity="0.72">
        <path d="M37,40.5 L40,40.2 L41,47.6 L38,47.9 Z" />
        <path d="M45,39.6 L47.6,39.5 L48.4,47.8 L45.8,47.9 Z" />
        <path d="M55,40 L57.6,40.3 L56.8,47.9 L54.2,47.6 Z" />
        <path d="M62,41.4 L64.4,42 L63,48.2 L60.8,47.6 Z" />
      </g>
      <path d="M65,48 C66.2,54 65.6,59 64.4,59 C63.3,59 62.9,54 63.4,47.6 Z" fill="#EDE4D3" opacity="0.9" />
      <path d="M32,47.4 C31.4,52 31.8,55 32.8,55 C33.8,55 34,52 34,46.8 Z" fill="#EDE4D3" opacity="0.75" />
    </>
  );
}

function CobaltCup() {
  return (
    <>
      <path d="M34.6,42 C28.4,63 33,82 50,82 C67,82 71.6,63 65.4,42 Z" fill="#E6DCC7" />
      <path d="M31.9,67 C32.5,77.2 40,82 50,82 C60,82 67.5,77.2 68.1,67 C60,71.8 40,71.8 31.9,67 Z" fill="#C09A6C" />
      <path d="M38.4,44.8 C34.2,63 36,77.2 41,80.4 C38,64.6 37.4,51.9 41,44.8 Z" fill="#F3EDE1" opacity="0.7" />
      <path d="M52.2,42.9 C53.4,51.9 52.6,57 50.8,57 C49.1,57 48.6,51.9 49.4,42.9 Z" fill="#F6F1E6" />
      <path d="M31,53.5 C42,55.9 58,55.9 69,53.5" stroke="#C7B899" strokeWidth="1" fill="none" opacity="0.4" />
      <ellipse cx="50" cy="42" rx="15.5" ry="4.4" fill="#DCD0B7" />
      <ellipse cx="50" cy="42" rx="11.4" ry="3.1" fill="#3159A4" />
      <path d="M39.4,41.2 C42,39.7 58,39.7 60.6,41.2 C58,42.7 42,42.7 39.4,41.2 Z" fill="#4A75C2" opacity="0.55" />
      <g fill="#1F3F7C">
        <circle cx="45.6" cy="42.1" r="0.8" /><circle cx="52.4" cy="42.9" r="0.7" /><circle cx="55.8" cy="41.6" r="0.7" />
        <circle cx="49" cy="41.1" r="0.6" /><circle cx="42.6" cy="42" r="0.6" />
      </g>
    </>
  );
}

function PeriwinkleBowl() {
  return (
    <>
      <path d="M14,56 C16,72 30,82 50,82 C70,82 84,72 86,56 Z" fill="#8FA5D2" />
      <path d="M24,72 C31,80 40,82 50,82 C60,82 69,80 76,72 C65,77 35,77 24,72 Z" fill="#6D85B8" opacity="0.45" />
      <path d="M14,56 C19,49.6 36,47.6 50,47.6 C64,47.6 81,50 86,56 C81,61.6 64,63.6 50,63.6 C36,63.6 19,61.6 14,56 Z" fill="#AABDE1" />
      {/* the rim went oval on this one, so the opening sits a few degrees off level */}
      <g transform="rotate(-3.5 50 55.8)">
        <ellipse cx="50" cy="55.8" rx="30" ry="7.2" fill="#7C93C6" />
        <ellipse cx="50.8" cy="57.2" rx="19.4" ry="4.3" fill="#6A83BD" />
      </g>
      <path d="M76.4,52.8 C80.4,53.8 83.6,55 85.8,56.4 C82.4,56 78.6,54.8 75.2,53.8 Z" fill="#C6B189" opacity="0.8" />
      <g fill="#4E68A4">
        <circle cx="40" cy="55.2" r="1" /><circle cx="58" cy="56.8" r="0.9" /><circle cx="64" cy="54.6" r="0.9" />
        <circle cx="33" cy="56" r="0.8" /><circle cx="48" cy="53.6" r="0.7" />
      </g>
    </>
  );
}

function SageBowl() {
  return (
    <>
      <path d="M24,46 C24,70 30,82 50,82 C70,82 76,70 76,46 Z" fill="#D9C6A4" />
      <path d="M27,68 C33,79 41,82 50,82 C59,82 67,79 73,68 C63,74 37,74 27,68 Z" fill="#B69E77" opacity="0.45" />
      <path d="M25,55 C37,58 63,58 75,55" stroke="#B99F76" strokeWidth="1" fill="none" opacity="0.45" />
      <path d="M25,63 C37,66 63,66 75,63" stroke="#B99F76" strokeWidth="1" fill="none" opacity="0.35" />
      <path d="M24,46 C28,40 40,38 50,38 C60,38 72,40 76,47 C72,52 60,54 50,54 C40,54 28,52 24,46 Z" fill="#E4D5B4" />
      <ellipse cx="50" cy="46" rx="24.6" ry="7.2" fill="#B7CAB2" />
      <ellipse cx="50" cy="47.4" rx="14.6" ry="4" fill="#C2B589" opacity="0.65" />
      <path d="M31,44.6 C37,49 63,49 69,44.6" stroke="#A5BDA1" strokeWidth="1.2" fill="none" opacity="0.5" />
    </>
  );
}

function StampedDish() {
  return (
    <>
      <path d="M20,60 L20.6,74 C21.2,79.6 33,82 50,82 C67,82 78.8,79.6 79.4,74 L80,60 Z" fill="#B3BB85" />
      <path d="M21,73 C22,79.6 33,82 50,82 C67,82 78,79.6 79,73 C70,76.6 30,76.6 21,73 Z" fill="#7F8E58" opacity="0.45" />
      <path d="M20.4,67 C32,70.6 68,70.6 79.6,67" stroke="#95A06A" strokeWidth="1" fill="none" opacity="0.45" />
      <path d="M30,80.6 C37,82.2 63,82.2 70,80.6 C67,82.6 59,83 50,83 C41,83 33,82.6 30,80.6 Z" fill="#C79F7A" />
      <ellipse cx="50" cy="60" rx="30" ry="8" fill="#C7CD9A" />
      <ellipse cx="50" cy="60.6" rx="26.2" ry="6.2" fill="#93AC77" />
      <ellipse cx="50" cy="61.4" rx="17" ry="3.8" stroke="#7E9B66" strokeWidth="0.8" fill="none" opacity="0.6" />
      <ellipse cx="50" cy="61.6" rx="9" ry="2" stroke="#7E9B66" strokeWidth="0.8" fill="none" opacity="0.6" />
      {/* the circle and RH stamp pressed into the floor */}
      <ellipse cx="50" cy="61.6" rx="2.6" ry="1.2" stroke="#5F7448" strokeWidth="0.5" fill="#A9BF8A" opacity="0.8" />
      <text x="50" y="65.4" fontSize="2.6" fontFamily="serif" textAnchor="middle" fill="#5F7448" opacity="0.8">RH</text>
    </>
  );
}

function FlaredBowl() {
  return (
    <>
      <path d="M19,48 C22,51 25,53 26,57 C27,72 37,82 50,82 C63,82 73,72 74,57 C75,53 78,51 81,48 Z" fill="#B3BB85" />
      <path d="M29,70 C34,79 42,82 50,82 C58,82 66,79 71,70 C63,75 37,75 29,70 Z" fill="#7F8E58" opacity="0.45" />
      <path d="M26.4,64 C38,67.6 62,67.6 73.6,64" stroke="#95A06A" strokeWidth="1" fill="none" opacity="0.45" />
      <path d="M38,80.4 C43,82 57,82 62,80.4 C60,82.6 55,83.2 50,83.2 C45,83.2 40,82.6 38,80.4 Z" fill="#C79F7A" />
      <path d="M19,48 C23,42 37,40.4 50,40.4 C63,40.4 77,42 81,48 C77,54 63,55.6 50,55.6 C37,55.6 23,54 19,48 Z" fill="#C7CD9A" />
      <ellipse cx="50" cy="48.4" rx="27.4" ry="6" fill="#93AC77" />
      <ellipse cx="50" cy="50" rx="16" ry="3.6" fill="#7E9B66" opacity="0.6" />
      {/* where the glaze crawled back off the clay under the rim and across the floor */}
      <g stroke="#EEE5C6" strokeWidth="0.9" fill="none" strokeLinecap="round">
        <path d="M34,44.6 C40,43.4 48,43.2 54,43.6" />
        <path d="M40,46.8 C46,45.8 53,45.8 58,46.4 C60,46 62,45.4 63,44.6" />
        <path d="M42,52.6 C47,53.2 54,53.2 58,52.6" />
      </g>
    </>
  );
}

function PistachioCup() {
  return (
    <>
      <path d="M31,36 C30,52 30,66 31.6,74 C33,80 40,82 50,82 C60,82 66.6,80 67.4,74 C67.8,70 68.6,67 69.4,64 C70,56 69.8,46 69,36 Z" fill="#BDBE8A" />
      {/* the green sits thick at the rim and thins to sand down the wall */}
      <path d="M31,36 C30.6,42 30.4,46 30.4,50 C42,53.6 58,53.6 69.6,50 C69.6,46 69.4,42 69,36 Z" fill="#A6B97E" opacity="0.85" />
      <path d="M30.4,50 C30.3,54 30.3,56 30.4,58 C42,61 58,61 69.6,58 C69.7,56 69.7,54 69.6,50 C58,53.6 42,53.6 30.4,50 Z" fill="#A6B97E" opacity="0.35" />
      <path d="M31.6,70 C33,79 40,82 50,82 C60,82 66.6,79 67.6,70 C60,74.6 40,74.6 31.6,70 Z" fill="#8E8A5C" opacity="0.4" />
      {/* the wall got pushed in on this side near the foot */}
      <path d="M67.6,65 C66.4,67.8 66.2,71 67,74 C67.6,71 68.4,67.8 69.4,64.4 Z" fill="#8E8A5C" opacity="0.45" />
      <path d="M37,44 C35.4,56 36,68 38.6,76 C37.6,64 37.4,52 39,44 Z" fill="#E2DFB8" opacity="0.55" />
      <path d="M35,79.6 C40,82 60,82 65,79.6 C63,82.4 57,83.2 50,83.2 C43,83.2 37,82.4 35,79.6 Z" fill="#C79F7A" />
      <g fill="#5F6140" opacity="0.7">
        <circle cx="44" cy="58" r="0.5" /><circle cx="55" cy="62" r="0.5" /><circle cx="61" cy="55" r="0.4" />
        <circle cx="48" cy="68" r="0.4" /><circle cx="58" cy="71" r="0.5" /><circle cx="40" cy="64" r="0.4" />
      </g>
      <ellipse cx="50" cy="36" rx="19" ry="5" fill="#B4C68E" />
      <ellipse cx="50" cy="36.6" rx="16.2" ry="3.8" fill="#8EA872" />
      <ellipse cx="50" cy="37.4" rx="10" ry="2" fill="#7E9B66" opacity="0.6" />
    </>
  );
}

function LittleBowl() {
  return (
    <>
      <path d="M28,58 C28,72 34,82 50,82 C62,82 68.4,76 70,69 C70.2,67 70.8,65.6 71.6,64 C71.9,62 72,60 72,58 Z" fill="#B3BB85" />
      <path d="M30,72 C34,80 42,82 50,82 C58,82 66,80 69.2,72 C62,76.6 38,76.6 30,72 Z" fill="#7F8E58" opacity="0.45" />
      <path d="M28.4,64 C38,67 62,67 71.6,64" stroke="#95A06A" strokeWidth="1" fill="none" opacity="0.45" />
      <path d="M29.4,70 C39,73 61,73 69.6,70" stroke="#95A06A" strokeWidth="1" fill="none" opacity="0.35" />
      {/* a small dent in the wall on this side */}
      <path d="M70.6,63.6 C69.6,65.4 69.4,67.4 70,69.4 C70.6,67.6 71.2,65.8 71.8,64.2 Z" fill="#7F8E58" opacity="0.5" />
      <path d="M38,80.4 C43,82 57,82 62,80.4 C60,82.6 55,83.2 50,83.2 C45,83.2 40,82.6 38,80.4 Z" fill="#C79F7A" />
      <path d="M28,58 C31,52.4 41,51 50,51 C59,51 69,52.4 72,58 C69,63.6 59,65 50,65 C41,65 31,63.6 28,58 Z" fill="#C7CD9A" />
      <ellipse cx="50" cy="58.2" rx="19.4" ry="4.6" fill="#93AC77" />
      <ellipse cx="50" cy="59.4" rx="10" ry="2.2" fill="#7E9B66" opacity="0.6" />
      {/* where the glaze crawled into bare lines across the floor */}
      <g stroke="#EEE5C6" strokeWidth="0.8" fill="none" strokeLinecap="round">
        <path d="M41,58.6 C46,57.8 54,57.8 59,58.4" />
        <path d="M44,60.6 C48,61 53,61 56,60.4" />
      </g>
    </>
  );
}

function RoundBowl() {
  return (
    <>
      <path d="M17,50 C18,70 32,82 50,82 C68,82 82,70 83,50 Z" fill="#B3BB85" />
      <path d="M25,70 C32,80 41,82 50,82 C59,82 68,80 75,70 C65,76 35,76 25,70 Z" fill="#7F8E58" opacity="0.45" />
      <path d="M20,60 C34,64 66,64 80,60" stroke="#95A06A" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M38,80.2 C43,82 57,82 62,80.2 C60,82.6 55,83.2 50,83.2 C45,83.2 40,82.6 38,80.2 Z" fill="#C79F7A" />
      <path d="M17,50 C21,43.6 36,42 50,42 C64,42 79,43.6 83,50 C79,56.4 64,58 50,58 C36,58 21,56.4 17,50 Z" fill="#C7CD9A" />
      <ellipse cx="50" cy="50.4" rx="30" ry="6.6" fill="#93AC77" />
      <ellipse cx="50" cy="52" rx="15" ry="3.2" fill="#7E9B66" opacity="0.6" />
      {/* where the glaze crawled back to bare clay, one long line and a fainter one */}
      <path d="M66,44.6 C67,46.4 64,48 60,48.8 C55,49.8 50,50.4 46,51 C43,51.4 41,51 39.6,50.4" stroke="#EEE5C6" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M74,47.6 C72.6,49.4 71,51 69.6,52.6" stroke="#EEE5C6" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.6" />
    </>
  );
}

const ART = {
  amberCup: AmberCup,
  blueBowl: BlueBowl,
  greenBowl: GreenBowl,
  brushedBowl: BrushedBowl,
  cobaltCup: CobaltCup,
  periwinkleBowl: PeriwinkleBowl,
  sageBowl: SageBowl,
  stampedDish: StampedDish,
  flaredBowl: FlaredBowl,
  pistachioCup: PistachioCup,
  littleBowl: LittleBowl,
  roundBowl: RoundBowl,
};

function PotteryVessel({ art, className = 'pot-vessel' }) {
  const Shape = ART[art] || AmberCup;
  return (
    <svg className={className} viewBox="0 0 100 96" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Shape />
    </svg>
  );
}

export default PotteryVessel;
