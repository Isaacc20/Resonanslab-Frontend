/*
 * Bold, flat, rounded SVG scenes matching the Resonans logo's heavy proportions.
 * Palette: purple scale + #EFEFEF/#FFFFFF base; small isolated #E8CD00 or #9C0075/#D94FB5 accents, never touching.
 */

export function DoorInterviewSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      {/* Two heavy speech portals */}
      <rect x="34" y="42" width="150" height="92" rx="22" fill="#4B0082" />
      <path d="M58 134 L46 160 L86 134 Z" fill="#4B0082" />
      <rect x="58" y="68" width="96" height="16" rx="8" fill="#EFEFEF" />
      <rect x="58" y="96" width="64" height="16" rx="8" fill="#D94FB5" />

      <rect x="136" y="108" width="150" height="90" rx="22" fill="#6000A6" />
      <path d="M262 198 L274 222 L234 198 Z" fill="#6000A6" />
      <circle cx="172" cy="153" r="14" fill="#EFEFEF" />
      <rect x="200" y="145" width="62" height="16" rx="8" fill="#EFEFEF" />
    </svg>
  );
}

export function DoorApplicationSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="64" y="34" width="144" height="176" rx="20" fill="#4B0082" />
      <rect x="92" y="24" width="164" height="192" rx="20" fill="#EFEFEF" />
      <rect x="116" y="54" width="96" height="18" rx="9" fill="#2C004D" />
      <rect x="116" y="88" width="116" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      <rect x="116" y="114" width="100" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      <rect x="116" y="140" width="72" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      {/* Bold academic seal */}
      <circle cx="216" cy="176" r="24" fill="#9C0075" />
      <circle cx="216" cy="176" r="9" fill="#EFEFEF" />
    </svg>
  );
}

export function DoorPaperSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#1D0033" />
      {/* Open journal spread */}
      <rect x="34" y="42" width="122" height="156" rx="18" fill="#EFEFEF" />
      <rect x="164" y="42" width="122" height="156" rx="18" fill="#4B0082" />
      <rect x="54" y="68" width="80" height="16" rx="8" fill="#2C004D" />
      <rect x="54" y="100" width="76" height="12" rx="6" fill="#4B0082" opacity="0.45" />
      <rect x="54" y="124" width="62" height="12" rx="6" fill="#4B0082" opacity="0.45" />
      <rect x="54" y="148" width="74" height="12" rx="6" fill="#4B0082" opacity="0.45" />

      <rect x="184" y="68" width="80" height="44" rx="12" fill="#6000A6" />
      <rect x="184" y="128" width="76" height="14" rx="7" fill="#EFEFEF" />
      <rect x="184" y="154" width="54" height="14" rx="7" fill="#D94FB5" />
    </svg>
  );
}

export function DoorCompetitionSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      {/* Stepped stage podium blocks */}
      <rect x="36" y="144" width="78" height="62" rx="14" fill="#4B0082" />
      <rect x="121" y="96" width="78" height="110" rx="14" fill="#6000A6" />
      <rect x="206" y="126" width="78" height="80" rx="14" fill="#4B0082" />
      {/* Stage spotlight crown */}
      <circle cx="160" cy="56" r="24" fill="#E8CD00" />
    </svg>
  );
}

export function DoorProductSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      {/* Whiteboard frame */}
      <rect x="32" y="32" width="256" height="176" rx="20" fill="#EFEFEF" />
      <rect x="54" y="58" width="94" height="62" rx="14" fill="#4B0082" />
      <rect x="164" y="58" width="100" height="28" rx="12" fill="#9C0075" />
      <rect x="164" y="98" width="74" height="22" rx="11" fill="#2C004D" opacity="0.35" />
      <rect x="54" y="138" width="136" height="44" rx="14" fill="#6000A6" />
      <circle cx="236" cy="160" r="22" fill="#2C004D" />
    </svg>
  );
}

export function DoorOrganisationSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#1D0033" />
      {/* Building blocks + brief folder */}
      <rect x="38" y="66" width="96" height="138" rx="16" fill="#4B0082" />
      <rect x="60" y="92" width="20" height="24" rx="6" fill="#EFEFEF" />
      <rect x="92" y="92" width="20" height="24" rx="6" fill="#EFEFEF" />
      <rect x="60" y="130" width="20" height="24" rx="6" fill="#EFEFEF" />
      <rect x="92" y="130" width="20" height="24" rx="6" fill="#D94FB5" />

      <rect x="150" y="42" width="132" height="162" rx="20" fill="#EFEFEF" />
      <rect x="174" y="70" width="84" height="18" rx="9" fill="#2C004D" />
      <rect x="174" y="104" width="68" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      <rect x="174" y="132" width="84" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      <rect x="174" y="160" width="48" height="14" rx="7" fill="#9C0075" />
    </svg>
  );
}

/* 4 Next Steps Map Illustrations */

export function MapSentenceSvg() {
  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#2C004D" />
      <rect x="28" y="50" width="184" height="24" rx="12" fill="#EFEFEF" />
      <rect x="28" y="90" width="116" height="20" rx="10" fill="#D94FB5" />
    </svg>
  );
}

export function MapStorySvg() {
  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#2C004D" />
      <circle cx="80" cy="80" r="38" fill="#4B0082" />
      <path d="M80 42 A38 38 0 0 1 118 80 L80 80 Z" fill="#E8CD00" />
      <rect x="136" y="54" width="76" height="18" rx="9" fill="#EFEFEF" />
      <rect x="136" y="86" width="54" height="18" rx="9" fill="#EFEFEF" opacity="0.6" />
    </svg>
  );
}

export function MapDoorsSvg() {
  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#2C004D" />
      <rect x="34" y="40" width="46" height="96" rx="14" fill="#4B0082" />
      <rect x="97" y="28" width="46" height="108" rx="14" fill="#9C0075" />
      <rect x="160" y="40" width="46" height="96" rx="14" fill="#EFEFEF" />
    </svg>
  );
}

export function MapThirtyDaysSvg() {
  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#2C004D" />
      <rect x="34" y="34" width="48" height="38" rx="10" fill="#EFEFEF" />
      <rect x="96" y="34" width="48" height="38" rx="10" fill="#4B0082" />
      <rect x="158" y="34" width="48" height="38" rx="10" fill="#4B0082" />
      <rect x="34" y="88" width="48" height="38" rx="10" fill="#4B0082" />
      <rect x="96" y="88" width="48" height="38" rx="10" fill="#E8CD00" />
      <rect x="158" y="88" width="48" height="38" rx="10" fill="#EFEFEF" />
    </svg>
  );
}

/* 3 Pricing Card Illustrations */

export function PriceFreeCheckSvg() {
  return (
    <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="120" rx="16" fill="#2C004D" />
      <rect x="26" y="26" width="110" height="68" rx="14" fill="#4B0082" />
      <rect x="44" y="44" width="66" height="14" rx="7" fill="#EFEFEF" />
      <rect x="44" y="68" width="44" height="12" rx="6" fill="#EFEFEF" opacity="0.6" />
      <circle cx="182" cy="60" r="28" fill="#9C0075" />
      <path
        d="M170 60 L178 68 L195 50"
        stroke="#EFEFEF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PriceWeeklySvg() {
  return (
    <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="120" rx="16" fill="#2C004D" />
      <rect x="24" y="54" width="24" height="40" rx="8" fill="#6000A6" />
      <rect x="58" y="46" width="24" height="48" rx="8" fill="#6000A6" />
      <rect x="92" y="38" width="24" height="56" rx="8" fill="#7D00D9" />
      <rect x="126" y="30" width="24" height="64" rx="8" fill="#9C0075" />
      <rect x="160" y="24" width="24" height="70" rx="8" fill="#EFEFEF" />
      <rect x="194" y="18" width="24" height="76" rx="8" fill="#EFEFEF" />
    </svg>
  );
}

export function PriceFullSvg() {
  return (
    <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="120" rx="16" fill="#2C004D" />
      <rect x="24" y="24" width="132" height="72" rx="16" fill="#6000A6" />
      <rect x="44" y="44" width="90" height="14" rx="7" fill="#EFEFEF" />
      <rect x="44" y="68" width="60" height="12" rx="6" fill="#EFEFEF" opacity="0.65" />
      <circle cx="192" cy="60" r="24" fill="#E8CD00" />
    </svg>
  );
}

/* 4 Imagine / Examples Illustrations */

export function ExampleFoodSvg() {
  return (
    <svg viewBox="0 0 240 140" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="140" rx="16" fill="#2C004D" />
      <path d="M44 68 H134 A45 45 0 0 1 44 68 Z" fill="#EFEFEF" />
      <rect x="64" y="42" width="50" height="16" rx="8" fill="#D94FB5" />
      <rect x="154" y="42" width="52" height="68" rx="14" fill="#4B0082" />
      <circle cx="180" cy="66" r="12" fill="#EFEFEF" />
      <rect x="166" y="88" width="28" height="10" rx="5" fill="#EFEFEF" />
    </svg>
  );
}

export function ExampleExchangeSvg() {
  return (
    <svg viewBox="0 0 240 140" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="140" rx="16" fill="#2C004D" />
      <rect x="34" y="76" width="32" height="40" rx="8" fill="#4B0082" />
      <rect x="78" y="54" width="32" height="62" rx="8" fill="#6000A6" />
      <rect x="122" y="34" width="32" height="82" rx="8" fill="#9C0075" />
      <rect x="166" y="46" width="40" height="70" rx="10" fill="#EFEFEF" />
    </svg>
  );
}

export function ExampleBankAppSvg() {
  return (
    <svg viewBox="0 0 240 140" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="140" rx="16" fill="#2C004D" />
      <rect x="72" y="18" width="96" height="104" rx="18" fill="#EFEFEF" />
      <rect x="90" y="38" width="60" height="22" rx="8" fill="#4B0082" />
      <rect x="90" y="72" width="44" height="14" rx="7" fill="#9C0075" />
      <rect x="90" y="94" width="60" height="12" rx="6" fill="#2C004D" opacity="0.3" />
    </svg>
  );
}

export function ExampleLecturesSvg() {
  return (
    <svg viewBox="0 0 240 140" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="140" rx="16" fill="#2C004D" />
      <circle cx="84" cy="70" r="38" fill="#4B0082" />
      <path d="M84 44 V70 L102 82" stroke="#EFEFEF" strokeWidth="9" strokeLinecap="round" />
      <rect x="142" y="38" width="64" height="64" rx="16" fill="#EFEFEF" />
      <circle cx="174" cy="70" r="14" fill="#9C0075" />
    </svg>
  );
}

/* Page & Photo-Fallback Scenes */

export function HeroStudentsSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="44" y="48" width="176" height="118" rx="18" fill="#4B0082" />
      <rect x="64" y="68" width="136" height="78" rx="12" fill="#EFEFEF" />
      <rect x="28" y="170" width="208" height="20" rx="10" fill="#6000A6" />
      <circle cx="256" cy="84" r="32" fill="#9C0075" />
      <rect x="234" y="132" width="52" height="58" rx="16" fill="#EFEFEF" />
    </svg>
  );
}

export function HelpDeskCallSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="34" y="34" width="252" height="154" rx="22" fill="#4B0082" />
      <rect x="54" y="54" width="112" height="114" rx="16" fill="#EFEFEF" />
      <circle cx="110" cy="96" r="22" fill="#2C004D" />
      <rect x="76" y="128" width="68" height="24" rx="12" fill="#2C004D" />
      <rect x="182" y="54" width="84" height="52" rx="14" fill="#6000A6" />
      <rect x="182" y="120" width="84" height="48" rx="14" fill="#9C0075" />
      <rect x="24" y="196" width="272" height="16" rx="8" fill="#6000A6" />
    </svg>
  );
}

export function CampusSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#1D0033" />
      <rect x="36" y="76" width="248" height="128" rx="18" fill="#2C004D" />
      <rect x="64" y="108" width="44" height="96" rx="22" fill="#4B0082" />
      <rect x="138" y="96" width="44" height="108" rx="22" fill="#6000A6" />
      <rect x="212" y="108" width="44" height="96" rx="22" fill="#4B0082" />
      <circle cx="256" cy="46" r="22" fill="#E8CD00" />
    </svg>
  );
}

export function StudyGroupSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="44" y="96" width="232" height="96" rx="24" fill="#4B0082" />
      <circle cx="92" cy="64" r="24" fill="#EFEFEF" />
      <circle cx="160" cy="58" r="24" fill="#D94FB5" />
      <circle cx="228" cy="64" r="24" fill="#EFEFEF" />
      <rect x="76" y="124" width="68" height="40" rx="10" fill="#EFEFEF" />
      <rect x="176" y="124" width="68" height="40" rx="10" fill="#6000A6" />
    </svg>
  );
}

export function LectureHallSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#1D0033" />
      <rect x="32" y="156" width="256" height="44" rx="14" fill="#2C004D" />
      <rect x="52" y="106" width="216" height="40" rx="14" fill="#3B0066" />
      <rect x="76" y="58" width="168" height="38" rx="14" fill="#4B0082" />
      <rect x="128" y="24" width="64" height="24" rx="12" fill="#D94FB5" />
    </svg>
  );
}

export function StudentDeskSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="36" y="148" width="248" height="24" rx="12" fill="#6000A6" />
      <rect x="64" y="64" width="128" height="84" rx="16" fill="#EFEFEF" />
      <rect x="82" y="84" width="92" height="16" rx="8" fill="#4B0082" />
      <rect x="82" y="112" width="60" height="14" rx="7" fill="#9C0075" />
      <rect x="214" y="102" width="48" height="46" rx="12" fill="#4B0082" />
    </svg>
  );
}

export function AssociateSessionSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="36" y="48" width="150" height="144" rx="20" fill="#4B0082" />
      <rect x="134" y="72" width="150" height="130" rx="20" fill="#EFEFEF" />
      <rect x="156" y="96" width="104" height="18" rx="9" fill="#2C004D" />
      <rect x="156" y="128" width="84" height="14" rx="7" fill="#6000A6" opacity="0.45" />
      <circle cx="242" cy="172" r="16" fill="#E8CD00" />
    </svg>
  );
}

export function MockDefenceSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      {/* Presenter block */}
      <rect x="36" y="54" width="92" height="132" rx="20" fill="#EFEFEF" />
      <circle cx="82" cy="94" r="18" fill="#9C0075" />
      <rect x="56" y="124" width="52" height="38" rx="12" fill="#2C004D" />
      {/* Three panel seats */}
      <rect x="164" y="48" width="120" height="40" rx="14" fill="#4B0082" />
      <rect x="164" y="100" width="120" height="40" rx="14" fill="#6000A6" />
      <rect x="164" y="152" width="120" height="40" rx="14" fill="#4B0082" />
    </svg>
  );
}

export function DataScreenSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="32" y="34" width="256" height="162" rx="20" fill="#EFEFEF" />
      <rect x="58" y="122" width="32" height="50" rx="8" fill="#4B0082" />
      <rect x="104" y="96" width="32" height="76" rx="8" fill="#6000A6" />
      <rect x="150" y="68" width="32" height="104" rx="8" fill="#9C0075" />
      <rect x="196" y="106" width="32" height="66" rx="8" fill="#4B0082" />
      <rect x="242" y="82" width="24" height="90" rx="8" fill="#2C004D" />
    </svg>
  );
}

export function GraduationSceneSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#1D0033" />
      {/* Bold mortarboard & scroll */}
      <polygon points="160,36 276,84 160,132 44,84" fill="#4B0082" />
      <rect x="96" y="114" width="128" height="44" rx="14" fill="#6000A6" />
      <rect x="72" y="174" width="176" height="32" rx="16" fill="#EFEFEF" />
      <circle cx="232" cy="190" r="10" fill="#D94FB5" />
    </svg>
  );
}

export function HeroHowItWorksSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="34" y="148" width="54" height="58" rx="14" fill="#4B0082" />
      <rect x="102" y="112" width="54" height="94" rx="14" fill="#6000A6" />
      <rect x="170" y="76" width="54" height="130" rx="14" fill="#9C0075" />
      <rect x="238" y="38" width="48" height="168" rx="14" fill="#EFEFEF" />
    </svg>
  );
}

export function HeroResearchSupportSvg() {
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="240" rx="20" fill="#2C004D" />
      <rect x="44" y="44" width="110" height="72" rx="16" fill="#4B0082" />
      <rect x="166" y="44" width="110" height="72" rx="16" fill="#6000A6" />
      <rect x="44" y="128" width="144" height="68" rx="16" fill="#EFEFEF" />
      <rect x="200" y="128" width="76" height="68" rx="16" fill="#9C0075" />
    </svg>
  );
}

export function FaqHeaderSvg() {
  return (
    <svg viewBox="0 0 240 160" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="160" rx="20" fill="#2C004D" />
      <rect x="28" y="28" width="124" height="78" rx="20" fill="#4B0082" />
      <rect x="52" y="52" width="76" height="14" rx="7" fill="#EFEFEF" />
      <rect x="52" y="76" width="50" height="14" rx="7" fill="#D94FB5" />
      <circle cx="188" cy="108" r="24" fill="#EFEFEF" />
      <circle cx="188" cy="108" r="9" fill="#2C004D" />
    </svg>
  );
}

export function ContactSceneSvg() {
  return (
    <svg viewBox="0 0 280 180" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="180" rx="20" fill="#2C004D" />
      <rect x="34" y="34" width="212" height="112" rx="20" fill="#EFEFEF" />
      <path
        d="M52 56 L140 108 L228 56"
        stroke="#4B0082"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="218" cy="120" r="14" fill="#9C0075" />
    </svg>
  );
}

export function JoinSceneSvg() {
  return (
    <svg viewBox="0 0 280 180" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="180" rx="20" fill="#2C004D" />
      <rect x="44" y="30" width="90" height="120" rx="18" fill="#4B0082" />
      <rect x="148" y="30" width="90" height="120" rx="18" fill="#EFEFEF" />
      <circle cx="89" cy="90" r="20" fill="#D94FB5" />
      <circle cx="193" cy="90" r="20" fill="#4B0082" />
    </svg>
  );
}

export function NotFoundSceneSvg() {
  return (
    <svg viewBox="0 0 280 180" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="180" rx="20" fill="#2C004D" />
      <rect x="36" y="42" width="76" height="96" rx="18" fill="#4B0082" />
      <rect x="168" y="42" width="76" height="96" rx="18" fill="#EFEFEF" />
      <circle cx="140" cy="90" r="22" fill="#9C0075" />
    </svg>
  );
}

export function ReferSvg() {
  return (
    <svg viewBox="0 0 320 220" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="220" rx="20" fill="#1D0033" />
      {/* Base progress rail */}
      <rect x="28" y="148" width="264" height="24" rx="12" fill="#2C004D" />
      {/* Completed progress blocks */}
      <rect x="28" y="148" width="188" height="24" rx="12" fill="#6000A6" />
      {/* Target completion capstone in yellow, separated cleanly */}
      <circle cx="268" cy="160" r="18" fill="#E8CD00" />
      {/* Shared personal link node & cascading conversation nodes */}
      <rect x="28" y="34" width="112" height="84" rx="18" fill="#4B0082" />
      <rect x="46" y="56" width="76" height="16" rx="8" fill="#EFEFEF" />
      <rect x="46" y="84" width="52" height="14" rx="7" fill="#D94FB5" />
      {/* Student reply dots */}
      <circle cx="182" cy="76" r="22" fill="#EFEFEF" />
      <circle cx="234" cy="76" r="22" fill="#4B0082" />
      <circle cx="280" cy="76" r="14" fill="#9C0075" />
    </svg>
  );
}
