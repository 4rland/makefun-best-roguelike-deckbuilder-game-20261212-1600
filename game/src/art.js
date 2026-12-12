// Postmark Odyssey — hand-drawn-feeling inline SVG art (no external assets).
// Paper-cut shapes with ink outlines: a sky-courier, the route's foes, and a
// small icon set for cards, charms and map rooms.

const INK = "#22303c";

export function courierSvg(cls = "") {
  return `<svg class="${cls}" viewBox="0 0 200 220" role="img" aria-label="The sky-courier">
  <ellipse cx="100" cy="204" rx="58" ry="10" fill="#000" opacity=".14"/>
  <path d="M62 92 L30 150 L52 158 L78 116Z" fill="#2e7d8c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M138 92 L176 138 L158 154 L126 116Z" fill="#2e7d8c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M64 84 Q100 62 136 84 L144 168 Q100 186 56 168Z" fill="#f2b544" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M64 84 Q100 62 136 84 L139 112 Q100 94 61 112Z" fill="#d94f3d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="76" y="122" width="52" height="38" rx="5" fill="#fdf6e3" stroke="${INK}" stroke-width="4" transform="rotate(-4 102 141)"/>
  <path d="M78 126 L102 146 L126 124" fill="none" stroke="#d94f3d" stroke-width="4" stroke-linecap="round"/>
  <circle cx="100" cy="52" r="30" fill="#f6c79b" stroke="${INK}" stroke-width="4"/>
  <path d="M66 48 Q70 14 104 16 Q138 18 134 50 L150 56 Q152 66 140 64 L62 60 Q50 58 56 50Z" fill="#2e7d8c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="88" y="22" width="26" height="18" rx="3" fill="#fdf6e3" stroke="${INK}" stroke-width="3" transform="rotate(6 101 31)"/>
  <path d="M92 27 L110 36 M110 27 L92 36" stroke="#d94f3d" stroke-width="3" stroke-linecap="round"/>
  <circle cx="89" cy="54" r="3.4" fill="${INK}"/><circle cx="112" cy="54" r="3.4" fill="${INK}"/>
  <path d="M92 68 Q101 74 110 67" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M138 78 Q178 66 186 34 Q164 44 146 40 Q168 58 150 84Z" fill="#d94f3d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M70 172 L64 200 M128 172 L138 200" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  </svg>`;
}

const FOE_ART = {
  imp: `<path d="M40 150 Q28 84 66 58 L52 26 L86 48 Q104 34 122 48 L154 24 L142 60 Q178 88 164 150 Q102 172 40 150Z" fill="#8a5fb0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="66" y="104" width="74" height="46" rx="6" fill="#e8c98a" stroke="${INK}" stroke-width="4" transform="rotate(-5 103 127)"/>
    <path d="M68 108 L103 134 L138 106" fill="none" stroke="#a9762f" stroke-width="4"/>
    <circle cx="80" cy="82" r="7" fill="#fff"/><circle cx="126" cy="82" r="7" fill="#fff"/>
    <circle cx="82" cy="84" r="3.4" fill="${INK}"/><circle cx="124" cy="84" r="3.4" fill="${INK}"/>
    <path d="M84 98 Q103 108 122 97" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  gull: `<path d="M24 96 Q70 40 128 62 L182 44 L142 84 Q168 118 128 146 Q62 168 30 128Z" fill="#fdf6e3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M126 66 L196 78 L140 98Z" fill="#f2b544" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 104 Q92 70 138 96 Q96 132 52 126Z" fill="#b9d6dd" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="124" cy="74" r="6" fill="${INK}"/>
    <circle cx="66" cy="150" r="13" fill="#f2b544" stroke="${INK}" stroke-width="4"/><text x="66" y="157" font-size="16" font-weight="800" text-anchor="middle" fill="${INK}">¢</text>`,
  golem: `<rect x="46" y="52" width="112" height="104" rx="10" fill="#cdbb96" stroke="${INK}" stroke-width="5"/>
    <path d="M46 86 H158 M46 120 H158 M84 52 V156 M122 52 V156" stroke="#a68f5f" stroke-width="4"/>
    <rect x="18" y="78" width="30" height="58" rx="9" fill="#b7a37c" stroke="${INK}" stroke-width="4"/>
    <rect x="156" y="78" width="30" height="58" rx="9" fill="#b7a37c" stroke="${INK}" stroke-width="4"/>
    <circle cx="84" cy="70" r="6" fill="${INK}"/><circle cx="122" cy="70" r="6" fill="${INK}"/>
    <path d="M84 140 H122" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <text x="103" y="112" font-size="21" font-weight="800" text-anchor="middle" fill="#7a5c2e">A–Z?</text>`,
  squid: `<path d="M52 118 Q40 44 102 34 Q164 44 152 118 Q128 100 116 124 Q104 100 90 124 Q76 100 52 118Z" fill="#3d6e9e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 124 Q54 162 76 176 M92 130 Q90 168 108 178 M124 128 Q132 164 150 172" fill="none" stroke="#3d6e9e" stroke-width="13" stroke-linecap="round"/>
    <circle cx="82" cy="88" r="10" fill="#fff"/><circle cx="124" cy="88" r="10" fill="#fff"/>
    <circle cx="84" cy="90" r="4.6" fill="${INK}"/><circle cx="122" cy="90" r="4.6" fill="${INK}"/>
    <ellipse cx="103" cy="118" rx="9" ry="6" fill="${INK}"/>
    <circle cx="66" cy="58" r="6" fill="#22303c" opacity=".55"/><circle cx="140" cy="66" r="8" fill="#22303c" opacity=".45"/>`,
  collector: `<path d="M58 168 L70 92 Q102 74 134 92 L146 168Z" fill="#33526b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="102" cy="58" r="30" fill="#e8b48c" stroke="${INK}" stroke-width="4"/>
    <path d="M68 50 Q102 16 136 50 L146 42 Q148 30 134 32 Q102 8 70 32 Q56 30 58 42Z" fill="#22303c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="90" cy="58" r="11" fill="none" stroke="#f2b544" stroke-width="4"/><path d="M98 66 L116 86" stroke="#f2b544" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="56" r="3.4" fill="${INK}"/>
    <rect x="78" y="108" width="48" height="38" rx="4" fill="#fdf6e3" stroke="${INK}" stroke-width="4" transform="rotate(4 102 127)"/>
    <circle cx="102" cy="127" r="11" fill="none" stroke="#d94f3d" stroke-width="3.4"/><text x="102" y="132" font-size="12" font-weight="800" text-anchor="middle" fill="#d94f3d">★</text>`,
  vane: `<path d="M102 34 V168" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M102 52 L168 34 L150 66 L196 60 L128 92 L102 78Z" fill="#d94f3d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M102 52 L40 74 L70 92 L28 104 L86 112 L102 88Z" fill="#2e7d8c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="102" cy="70" r="14" fill="#f2b544" stroke="${INK}" stroke-width="4"/>
    <circle cx="97" cy="67" r="2.8" fill="${INK}"/><circle cx="108" cy="67" r="2.8" fill="${INK}"/>
    <path d="M62 168 H144 M76 168 L66 190 M128 168 L140 190" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <text x="102" y="30" font-size="20" font-weight="800" text-anchor="middle" fill="${INK}">N?</text>`,
  mimic: `<rect x="34" y="76" width="138" height="84" rx="8" fill="#d9a45b" stroke="${INK}" stroke-width="5"/>
    <path d="M34 104 Q103 78 172 104 L172 84 Q103 54 34 84Z" fill="#b97f36" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M52 112 L68 128 L84 112 L100 128 L116 112 L132 128 L148 112" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="72" cy="92" r="7" fill="#fff"/><circle cx="134" cy="92" r="7" fill="#fff"/>
    <circle cx="74" cy="94" r="3.4" fill="${INK}"/><circle cx="132" cy="94" r="3.4" fill="${INK}"/>
    <path d="M96 76 V160" stroke="#8a5a1e" stroke-width="5"/>
    <rect x="118" y="126" width="40" height="24" rx="3" fill="#fdf6e3" stroke="${INK}" stroke-width="3" transform="rotate(-6 138 138)"/>
    <text x="138" y="142" font-size="11" font-weight="800" text-anchor="middle" fill="#d94f3d">FRAGILE</text>`,
  boss: `<path d="M44 190 L58 96 Q102 72 146 96 L160 190Z" fill="#26384a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M84 92 L102 140 L120 92 L112 84 H92Z" fill="#fdf6e3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M102 96 L94 112 L102 150 L110 112Z" fill="#d94f3d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="102" cy="52" r="32" fill="#e8b48c" stroke="${INK}" stroke-width="4"/>
    <path d="M64 44 Q102 8 140 44 L154 50 Q156 62 142 60 L62 58 Q48 56 52 46Z" fill="#26384a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="88" y="20" width="28" height="20" rx="3" fill="#f2b544" stroke="${INK}" stroke-width="3"/>
    <text x="102" y="36" font-size="15" font-weight="800" text-anchor="middle" fill="${INK}">♛</text>
    <path d="M78 52 L94 58 M126 52 L110 58" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 76 Q102 68 118 76" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="128" r="17" fill="none" stroke="#d94f3d" stroke-width="5"/>
    <text x="60" y="134" font-size="13" font-weight="800" text-anchor="middle" fill="#d94f3d">NO</text>
    <rect x="122" y="116" width="44" height="30" rx="4" fill="#fdf6e3" stroke="${INK}" stroke-width="4" transform="rotate(7 144 131)"/>`,
};

export function foeSvg(art, cls = "") {
  return `<svg class="${cls}" viewBox="0 0 204 204" role="img" aria-label="foe">
    <ellipse cx="102" cy="188" rx="62" ry="10" fill="#000" opacity=".14"/>${FOE_ART[art] || FOE_ART.imp}</svg>`;
}

// Tiny glyph set: drawn shapes, not emoji, so cards read at thumbnail size.
const GLYPHS = {
  stamp: "▦", stamp2: "▦▦", parcel: "▣", wind: "≋", crate: "▤", seal: "●", ink: "✒",
  letter: "✉", route: "↝", cut: "✂", sort: "☰", lamp: "☀", rocket: "➤", shield: "⛨",
  burst: "✸", copy: "⧉", moon: "☾", horn: "♪", bag: "▩", ghost: "☁", coin: "¢",
  snail: "◔", plane: "✈", office: "⌂", return: "↩", cover: "✦", avalanche: "▼",
  compass: "✜", kettle: "☕", string: "∿", postmark: "◎", canvas: "▧", whistle: "♫", glass: "⌕",
};
export const glyph = (icon) => GLYPHS[icon] || "✉";

export function skyBackdrop() {
  return `<svg class="sky" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a8d8e8"/><stop offset=".55" stop-color="#f6e3b8"/><stop offset="1" stop-color="#f3c98b"/>
  </linearGradient></defs>
  <rect width="1280" height="800" fill="url(#skyG)"/>
  <circle cx="1120" cy="110" r="58" fill="#fdf0c0" stroke="#e8a83e" stroke-width="6"/>
  <g fill="#ffffff" opacity=".85">
    <ellipse cx="180" cy="120" rx="130" ry="34"/><ellipse cx="260" cy="100" rx="90" ry="30"/>
    <ellipse cx="640" cy="80" rx="150" ry="30"/><ellipse cx="980" cy="210" rx="120" ry="28"/>
    <ellipse cx="120" cy="330" rx="110" ry="26"/><ellipse cx="1180" cy="420" rx="130" ry="30"/>
  </g>
  <g opacity=".9">
    <path d="M60 640 Q220 580 360 640 L330 700 Q200 740 90 700Z" fill="#7fb069" stroke="#22303c" stroke-width="4"/>
    <path d="M880 660 Q1060 600 1220 660 L1180 730 Q1020 770 920 724Z" fill="#7fb069" stroke="#22303c" stroke-width="4"/>
    <rect x="170" y="560" width="54" height="52" fill="#fdf6e3" stroke="#22303c" stroke-width="4"/>
    <path d="M162 562 L197 532 L232 562Z" fill="#d94f3d" stroke="#22303c" stroke-width="4"/>
    <rect x="1006" y="584" width="48" height="46" fill="#fdf6e3" stroke="#22303c" stroke-width="4"/>
    <path d="M998 586 L1030 558 L1062 586Z" fill="#2e7d8c" stroke="#22303c" stroke-width="4"/>
  </g>
  <path d="M120 620 Q420 430 640 500 T1160 620" fill="none" stroke="#22303c" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" opacity=".5"/>
  </svg>`;
}
