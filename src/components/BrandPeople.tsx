/* The four people of a rental shop, as drawn for VizhaBook's own website. They stand for a role, not for a real person. */
const Face = ({ skin, shade, brow, y = 0, smile = 9, old }: { skin: string; shade: string; brow: string; y?: number; smile?: number; old?: boolean }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M128 226h44v52c0 14-44 14-44 0z" fill={shade} />
    <circle cx="97" cy="184" r="12" fill={shade} />
    <circle cx="203" cy="184" r="12" fill={shade} />
    <path d="M98 160c0-38 22-58 52-58s52 20 52 58v26c0 36-24 62-52 62s-52-26-52-62z" fill={skin} />
    <path d="M118 165q11-8 22-3M160 162q11-5 22 3" fill="none" stroke={brow} strokeWidth="5" strokeLinecap="round" />
    <circle cx="130" cy="182" r="4.600" fill="#2a1a18" />
    <circle cx="170" cy="182" r="4.600" fill="#2a1a18" />
    <path d="M150 184q-6 14-7 18 5 4 11 2" fill="none" stroke={shade} strokeWidth="4" strokeLinecap="round" />
    <path d={`M133 218q17 ${smile * 1.7} 34 0`} fill="none" stroke="#7d2f2c" strokeWidth="4.500" strokeLinecap="round" />
    {old && (
      <path
        d="M112 200q-3 8 1 15M188 200q3 8-1 15M136 139q14-4 28 0"
        fill="none"
        stroke={shade}
        strokeWidth="2.500"
        strokeLinecap="round"
      />
    )}
  </g>
);

const Founder = () => (
  <>
    <path d="M22 400c0-86 44-122 104-130h48c60 8 104 44 104 130z" fill="#fbf7ef" />
    <path d="M126 268l24 34 24-34 12 6-24 44h-24l-24-44z" fill="#e9e0d1" />
    <path d="M150 304v96" stroke="#d9cdb8" strokeWidth="2.500" />
    <path d="M60 298c18-14 32-20 46-24 4 40-4 84-12 126H48c0-40 2-72 12-102z" fill="#f3ead6" />
    <path d="M94 280c4 40-2 82-10 120h10c8-42 16-86 12-126z" fill="#c8922f" />
    <Face skin="#b67a52" shade="#965e3b" brow="#f1ece6" smile={5} old />
    <path d="M96 172c-10-30 0-56 22-66-10 16-14 34-14 54zM204 172c10-30 0-56-22-66 10 16 14 34 14 54z" fill="#f4f0ea" />
    <path d="M118 212c8-12 24-14 32-7 8-7 24-5 32 7-12 8-24 8-32 3-8 5-20 5-32-3z" fill="#f6f2ec" />
    <g fill="#ffffff2e" stroke="#4a2f1f" strokeWidth="3.500">
      <rect x="111" y="168" width="35" height="29" rx="12" />
      <rect x="154" y="168" width="35" height="29" rx="12" />
      <path d="M146 180q4-4 8 0M111 178l-13-3M189 178l13-3" fill="none" />
    </g>
  </>
);

const Mother = () => (
  <>
    <circle cx="205" cy="128" r="34" fill="#2b1a1c" />
    <path
      d="M222 100c14 10 20 28 14 46"
      fill="none"
      stroke="#fffaf0"
      strokeWidth="11"
      strokeLinecap="round"
      strokeDasharray="0.1 12.500"
    />
    <path d="M24 400c0-84 44-120 102-130h48c58 10 102 46 102 130z" fill="#d6a03c" />
    <path d="M124 268q26 34 52 0l10 5q-36 52-72 0z" fill="#c38450" />
    <path d="M182 270c40 8 78 34 88 80l6 50H66c60-20 110-66 116-130z" fill="#8c1c4d" />
    <path d="M182 270c-6 64-56 110-116 130h22c58-24 106-68 110-126z" fill="#f0c566" />
    <path
      d="M214 300l6 6-6 6-6-6zM238 332l6 6-6 6-6-6zM196 344l6 6-6 6-6-6zM226 370l6 6-6 6-6-6zM166 376l6 6-6 6-6-6z"
      fill="#f0c566"
    />
    <Face skin="#c98b5f" shade="#a96b43" brow="#2b1a1c" smile={10} />
    <path d="M92 178c-8-50 18-86 58-86s66 36 58 86c-4-32-26-54-58-66-32 12-54 34-58 66z" fill="#2b1a1c" />
    <path d="M150 92v20" stroke="#c0283b" strokeWidth="4" strokeLinecap="round" />
    <circle cx="150" cy="152" r="5.500" fill="#b81f35" />
    <g fill="#f0c566">
      <circle cx="97" cy="202" r="6" />
      <circle cx="203" cy="202" r="6" />
      <circle cx="138" cy="205" r="2.500" />
    </g>
    <path d="M122 276q28 30 56 0" fill="none" stroke="#f0c566" strokeWidth="4" />
  </>
);

const Daughter = () => (
  <>
    <path d="M88 170c-6 60-14 100-30 134h184c-16-34-24-74-30-134z" fill="#241517" />
    <path d="M26 400c0-84 44-122 100-130h48c56 8 100 46 100 130z" fill="#1f6f63" />
    <path d="M122 268q28 48 56 0l10 4q-38 70-76 0z" fill="#e9c98a" />
    <path d="M126 268q24 38 48 0z" fill="#b57849" />
    <Face skin="#d09a6d" shade="#b07a4e" brow="#241517" smile={13} />
    <path d="M90 184c-10-58 18-92 60-92s70 34 60 92c-4-30-14-50-34-64-22 18-54 24-74 26-6 10-10 22-12 38z" fill="#241517" />
    <path d="M196 160c10 50 6 112-14 160 6 22 26 32 44 26 14-56 6-130-16-190z" fill="#241517" />
    <circle cx="98" cy="203" r="4.500" fill="#f0c566" />
    <g transform="rotate(9 84 352)">
      <rect x="54" y="300" width="58" height="104" rx="11" fill="#17100f" />
      <rect x="59" y="305" width="48" height="99" rx="7" fill="#fbf7f0" />
      <rect x="64" y="318" width="18" height="18" rx="4" fill="#8c1c4d" />
      <rect x="85" y="318" width="18" height="18" rx="4" fill="#e3b04b" />
      <rect x="64" y="340" width="39" height="6" rx="3" fill="#d9cfc0" />
      <rect x="64" y="350" width="28" height="6" rx="3" fill="#e8e0d3" />
    </g>
    <path d="M36 400c-2-24 8-40 24-44 8-2 14 4 10 10l-8 8c12 0 14 10 6 14 6 4 4 10-2 12z" fill="#d09a6d" />
  </>
);

const Worker = () => (
  <>
    <path d="M22 400c0-86 44-122 104-130h48c60 8 104 44 104 130z" fill="#3f6fa3" />
    <g stroke="#ffffff38" strokeWidth="4" fill="none">
      <path d="M60 292v108M92 276v124M208 276v124M240 292v108M30 340h240M24 374h252M44 308h212" />
    </g>
    <path d="M126 268l24 40 24-40z" fill="#8c5534" />
    <path
      d="M118 262c-14 20-18 78-12 138h30c-8-46-4-90 10-114zM182 262c14 20 18 78 12 138h-30c8-46 4-90-10-114z"
      fill="#f7efe0"
    />
    <path d="M107 372h28M165 372h28M106 382h29M165 382h29" stroke="#c0392b" strokeWidth="4" />
    <Face skin="#a46a43" shade="#7f4c2c" brow="#1d1213" smile={12} />
    <path
      d="M98 186c2 44 24 66 52 66s50-22 52-66c-8 14-14 22-24 24-8-8-20-9-28-4-8-5-20-4-28 4-10-2-16-10-24-24z"
      fill="#1d1213"
    />
    <path d="M133 219q17 17 34 0-17-6-34 0z" fill="#fff" />
    <path d="M94 168c-8-50 18-78 58-78 44 0 64 30 54 78-6-18-12-30-22-38-26 8-56 6-74-2-8 10-14 22-16 40z" fill="#1d1213" />
  </>
);
export const DRAWN = { founder: Founder, mother: Mother, daughter: Daughter, worker: Worker };
