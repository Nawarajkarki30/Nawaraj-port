import React, { useState } from 'react';

// Eagerly resolve any existing images from src/assets/projects/
const projectAssetModules = import.meta.glob<{ default: string }>(
  '/src/assets/projects/*.{webp,png,jpg,jpeg,svg}',
  { eager: true }
);

interface ProjectArtworkProps {
  projectId: string;
  className?: string;
  altText?: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  projectId,
  className = '',
  altText,
}) => {
  const [imageError, setImageError] = useState(false);

  // Proposed and supported image candidate file keys
  const candidateKeys: Record<string, string[]> = {
    yatramind: [
      '/src/assets/projects/yatramind.webp',
      '/src/assets/projects/yatramind.jpg',
      '/src/assets/projects/yatramind.png',
    ],
    freedombajar: [
      '/src/assets/projects/freedombajar.webp',
      '/src/assets/projects/freedombajar.jpg',
      '/src/assets/projects/freedombajar.png',
    ],
    cutroom: [
      '/src/assets/projects/cutroom.webp',
      '/src/assets/projects/cutroom.jpg',
      '/src/assets/projects/cutroom.png',
    ],
    nexgoal: [
      '/src/assets/projects/nexgoal.webp',
      '/src/assets/projects/nexgoal.jpg',
      '/src/assets/projects/nexgoal.png',
    ],
    'retail-pos': [
      '/src/assets/projects/retail-pos.webp',
      '/src/assets/projects/retail-pos.jpg',
      '/src/assets/projects/retail-pos.png',
    ],
    'dubai-cleaning': [
      '/src/assets/projects/dubai-cleaning.webp',
      '/src/assets/projects/dubai-cleaning.jpg',
      '/src/assets/projects/dubai-cleaning.png',
    ],
    astrology: [
      '/src/assets/projects/astrology.webp',
      '/src/assets/projects/astrology.jpg',
      '/src/assets/projects/astrology.png',
    ],
    'astrology-app': [
      '/src/assets/projects/astrology.webp',
      '/src/assets/projects/astrology-app.webp',
      '/src/assets/projects/astrology.jpg',
    ],
    'medivault-ai': [
      '/src/assets/projects/medivault-ai.webp',
      '/src/assets/projects/medivault-ai.jpg',
      '/src/assets/projects/medivault-ai.png',
    ],
  };

  // Find resolved image source if present
  let resolvedSrc: string | undefined;
  const candidates = candidateKeys[projectId] || [
    `/src/assets/projects/${projectId}.webp`,
    `/src/assets/projects/${projectId}.jpg`,
    `/src/assets/projects/${projectId}.png`,
  ];

  for (const key of candidates) {
    if (projectAssetModules[key]?.default) {
      resolvedSrc = projectAssetModules[key].default;
      break;
    }
  }

  // If a valid image exists and hasn't errored out, render cinematic studio image presentation
  if (resolvedSrc && !imageError) {
    return (
      <div
        className={`relative w-full h-full min-h-[260px] bg-[#0D0E0C] overflow-hidden group/art ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={altText || `${projectId} product artwork`}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-center contrast-[1.02] brightness-[0.97] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-[1.02]"
          loading="lazy"
        />

        {/* Subtle cinematic edge vignette (softened so mockups remain crystal clear) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E0C]/25 via-transparent to-transparent pointer-events-none" />

        {/* Studio Conceptual Indicator */}
        <div className="absolute bottom-3 left-4 z-10 flex items-center gap-2 px-2.5 py-1 bg-[#0D0E0C]/85 backdrop-blur-md border border-[#30332D] text-[10px] font-mono tracking-widest text-[#9B9E95] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] animate-pulse" />
          <span>CONCEPTUAL PRODUCT ARTWORK</span>
        </div>
      </div>
    );
  }

  // Graceful Fallback: High-craft architectural procedural artwork
  return (
    <div
      className={`relative w-full h-full min-h-[260px] bg-[#111310] overflow-hidden flex items-center justify-center group/fallback ${className}`}
    >
      {/* Background architectural grid texture */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C7F36B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {renderProceduralVisual(projectId)}

      {/* Studio Fallback Tag */}
      <div className="absolute bottom-3 left-4 z-10 flex items-center gap-2 px-2.5 py-1 bg-[#0D0E0C]/85 backdrop-blur-md border border-[#30332D] text-[10px] font-mono tracking-widest text-[#9B9E95] uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]/60" />
        <span>ARCHITECTURAL STUDIO COMPOSITION</span>
      </div>
    </div>
  );
};

// Polished procedural architectural fallback renders
function renderProceduralVisual(projectId: string) {
  switch (projectId) {
    case 'yatramind':
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6 text-[#30332D]"
          viewBox="0 0 400 240"
          fill="none"
        >
          <path
            d="M 20 200 Q 120 140 220 180 T 380 150"
            stroke="#30332D"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 40 180 Q 140 110 240 150 T 360 130"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <path
            d="M 60 160 Q 160 80 260 120 T 340 110"
            stroke="#4a5043"
            strokeWidth="1.5"
          />
          <polygon
            points="200,50 140,160 260,160"
            fill="#171916"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <polygon
            points="200,50 260,160 230,170"
            fill="#1f221e"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <polygon
            points="120,110 80,180 160,180"
            fill="#141613"
            stroke="#30332D"
            strokeWidth="1"
          />
          <polygon
            points="280,100 230,180 330,180"
            fill="#171916"
            stroke="#30332D"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="50"
            x2="200"
            y2="160"
            stroke="#C7F36B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="200" cy="50" r="4" fill="#C7F36B" />
          <rect
            x="235"
            y="45"
            width="95"
            height="22"
            rx="2"
            fill="#171916"
            stroke="#30332D"
          />
          <text
            x="245"
            y="60"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            ELEV: 4,130M
          </text>
          <circle
            cx="200"
            cy="50"
            r="14"
            stroke="#C7F36B"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.6"
          />
        </svg>
      );

    case 'freedombajar':
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <rect
            x="40"
            y="50"
            width="320"
            height="150"
            rx="2"
            fill="#171916"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <line
            x1="40"
            y1="125"
            x2="360"
            y2="125"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <rect
            x="60"
            y="70"
            width="80"
            height="35"
            rx="3"
            fill="#1f221e"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <line
            x1="60"
            y1="87"
            x2="140"
            y2="87"
            stroke="#C7F36B"
            strokeWidth="1"
            opacity="0.7"
          />
          <rect
            x="160"
            y="70"
            width="80"
            height="35"
            rx="3"
            fill="#1a1c18"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <rect
            x="260"
            y="70"
            width="80"
            height="35"
            rx="3"
            fill="#222520"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <rect
            x="60"
            y="145"
            width="130"
            height="40"
            rx="2"
            fill="#151714"
            stroke="#30332D"
            strokeWidth="1"
          />
          <text
            x="75"
            y="162"
            fill="#F5F5EF"
            fontSize="10"
            fontFamily="monospace"
          >
            BATCH #FB-882
          </text>
          <text
            x="75"
            y="177"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            STOCK: 1,420 UNITS
          </text>
          <rect
            x="210"
            y="145"
            width="130"
            height="40"
            rx="2"
            fill="#151714"
            stroke="#30332D"
            strokeWidth="1"
          />
          <text
            x="225"
            y="162"
            fill="#9B9E95"
            fontSize="10"
            fontFamily="monospace"
          >
            WHOLESALE LEDGER
          </text>
          <text
            x="225"
            y="177"
            fill="#F5F5EF"
            fontSize="9"
            fontFamily="monospace"
          >
            RECONCILED: 100%
          </text>
        </svg>
      );

    case 'cutroom':
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <rect
            x="30"
            y="30"
            width="340"
            height="130"
            rx="4"
            fill="#171916"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <rect
            x="155"
            y="30"
            width="90"
            height="130"
            stroke="#C7F36B"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            fill="#C7F36B"
            fillOpacity="0.04"
          />
          <circle cx="200" cy="85" r="24" stroke="#9B9E95" strokeWidth="1" opacity="0.6" />
          <text
            x="165"
            y="50"
            fill="#C7F36B"
            fontSize="8"
            fontFamily="monospace"
          >
            9:16 SHORTS
          </text>
          <rect
            x="30"
            y="175"
            width="340"
            height="38"
            rx="2"
            fill="#141613"
            stroke="#30332D"
            strokeWidth="1"
          />
          <rect
            x="40"
            y="181"
            width="60"
            height="26"
            rx="2"
            fill="#242821"
            stroke="#4a5043"
          />
          <rect
            x="105"
            y="181"
            width="110"
            height="26"
            rx="2"
            fill="#1f241c"
            stroke="#C7F36B"
            strokeWidth="1.5"
          />
          <rect
            x="220"
            y="181"
            width="70"
            height="26"
            rx="2"
            fill="#242821"
            stroke="#4a5043"
          />
          <rect
            x="295"
            y="181"
            width="65"
            height="26"
            rx="2"
            fill="#242821"
            stroke="#4a5043"
          />
          <line
            x1="160"
            y1="170"
            x2="160"
            y2="218"
            stroke="#C7F36B"
            strokeWidth="2"
          />
          <polygon points="156,170 164,170 160,175" fill="#C7F36B" />
        </svg>
      );

    case 'nexgoal':
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <circle
            cx="200"
            cy="120"
            r="85"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <line
            x1="40"
            y1="120"
            x2="360"
            y2="120"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          <circle cx="200" cy="120" r="4" fill="#C7F36B" />
          <path
            d="M 120 160 C 150 110, 170 80, 240 70"
            stroke="#C7F36B"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <polygon points="245,69 237,66 238,75" fill="#C7F36B" />
          <rect
            x="60"
            y="45"
            width="125"
            height="32"
            rx="1"
            fill="#171916"
            stroke="#30332D"
          />
          <text
            x="70"
            y="60"
            fill="#F5F5EF"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
          >
            TACTICAL EDITORIAL
          </text>
          <text
            x="70"
            y="71"
            fill="#9B9E95"
            fontSize="8"
            fontFamily="monospace"
          >
            ISSUE #09 · MATCHDAY
          </text>
          <circle
            cx="270"
            cy="150"
            r="32"
            stroke="#4a5043"
            strokeWidth="1.5"
          />
          <polygon
            points="270,132 284,142 279,158 261,158 256,142"
            fill="#1c1f19"
            stroke="#C7F36B"
            strokeWidth="1"
          />
        </svg>
      );

    case 'retail-pos':
      // Retail store operations: inventory items, SKU matrix, register total, and counter checkout terminal
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          {/* Retail Counter Terminal Abstraction */}
          <rect
            x="35"
            y="30"
            width="210"
            height="180"
            rx="3"
            fill="#171916"
            stroke="#30332D"
            strokeWidth="1.5"
          />
          {/* Retail Inventory SKU line items */}
          <rect x="47" y="44" width="186" height="26" rx="2" fill="#1f221e" />
          <text
            x="55"
            y="60"
            fill="#F5F5EF"
            fontSize="9"
            fontFamily="monospace"
          >
            SKU-1024 · HARDWARE FIXTURE
          </text>
          <text
            x="195"
            y="60"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            $142.00
          </text>

          <rect x="47" y="74" width="186" height="26" rx="2" fill="#1f221e" />
          <text
            x="55"
            y="90"
            fill="#F5F5EF"
            fontSize="9"
            fontFamily="monospace"
          >
            SKU-2048 · HAND TOOL SET
          </text>
          <text
            x="195"
            y="90"
            fill="#9B9E95"
            fontSize="9"
            fontFamily="monospace"
          >
            $18.50
          </text>

          <rect x="47" y="104" width="186" height="26" rx="2" fill="#1a1c18" />
          <text
            x="55"
            y="120"
            fill="#9B9E95"
            fontSize="9"
            fontFamily="monospace"
          >
            SKU-3096 · FASTENER PACK
          </text>
          <text
            x="195"
            y="120"
            fill="#9B9E95"
            fontSize="9"
            fontFamily="monospace"
          >
            $24.00
          </text>

          <line
            x1="47"
            y1="140"
            x2="233"
            y2="140"
            stroke="#30332D"
            strokeWidth="1"
          />
          <text
            x="52"
            y="162"
            fill="#9B9E95"
            fontSize="10"
            fontFamily="monospace"
          >
            COUNTER REGISTER · SALE #1042
          </text>
          <text
            x="52"
            y="182"
            fill="#C7F36B"
            fontSize="12"
            fontFamily="monospace"
            fontWeight="bold"
          >
            TOTAL: $184.50
          </text>

          {/* Barcode / Stock Dispatch Unit (Right Panel) */}
          <rect
            x="260"
            y="35"
            width="105"
            height="170"
            rx="4"
            fill="#151714"
            stroke="#4a5043"
            strokeWidth="1.5"
          />
          {/* Barcode Matrix Abstraction */}
          <rect x="275" y="55" width="75" height="50" rx="2" fill="#1f221e" stroke="#30332D" />
          <line x1="285" y1="65" x2="285" y2="95" stroke="#F5F5EF" strokeWidth="2" />
          <line x1="292" y1="65" x2="292" y2="95" stroke="#F5F5EF" strokeWidth="1" />
          <line x1="298" y1="65" x2="298" y2="95" stroke="#F5F5EF" strokeWidth="3" />
          <line x1="306" y1="65" x2="306" y2="95" stroke="#F5F5EF" strokeWidth="1" />
          <line x1="312" y1="65" x2="312" y2="95" stroke="#F5F5EF" strokeWidth="2" />
          <line x1="320" y1="65" x2="320" y2="95" stroke="#F5F5EF" strokeWidth="1.5" />
          <line x1="328" y1="65" x2="328" y2="95" stroke="#F5F5EF" strokeWidth="2.5" />
          <line x1="336" y1="65" x2="336" y2="95" stroke="#F5F5EF" strokeWidth="1" />

          {/* Quick Counter Charge Key */}
          <rect
            x="272"
            y="132"
            width="81"
            height="26"
            rx="2"
            fill="#C7F36B"
          />
          <text
            x="285"
            y="148"
            fill="#0D0E0C"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="bold"
          >
            FAST CHECKOUT
          </text>
          <text
            x="275"
            y="178"
            fill="#9B9E95"
            fontSize="8"
            fontFamily="monospace"
          >
            STOCK SYNC: ACTIVE
          </text>
        </svg>
      );

    case 'dubai-cleaning':
      // Conceptual architectural interior visualization (residential & commercial penthouse deep cleans)
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <polygon
            points="50,30 350,30 310,60 90,60"
            fill="#1c1f1a"
            stroke="#30332D"
          />
          <polygon
            points="50,210 350,210 310,180 90,180"
            fill="#171916"
            stroke="#30332D"
          />
          <polygon
            points="50,30 90,60 90,180 50,210"
            fill="#141613"
            stroke="#30332D"
          />
          <polygon
            points="350,30 310,60 310,180 350,210"
            fill="#141613"
            stroke="#30332D"
          />
          <rect
            x="90"
            y="60"
            width="220"
            height="120"
            fill="#191c17"
            stroke="#4a5043"
          />
          <line
            x1="120"
            y1="65"
            x2="280"
            y2="175"
            stroke="#F5F5EF"
            strokeWidth="0.8"
            opacity="0.15"
          />
          <line
            x1="140"
            y1="65"
            x2="300"
            y2="175"
            stroke="#F5F5EF"
            strokeWidth="0.8"
            opacity="0.15"
          />
          <rect
            x="130"
            y="90"
            width="140"
            height="60"
            rx="2"
            fill="#151714"
            stroke="#C7F36B"
            strokeWidth="1"
          />
          <text
            x="145"
            y="112"
            fill="#F5F5EF"
            fontSize="10"
            fontFamily="monospace"
          >
            COMMERCIAL RESIDENCE
          </text>
          <text
            x="145"
            y="128"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            DEEP CLEAN VERIFIED
          </text>
        </svg>
      );

    case 'astrology-app':
    case 'astrology':
      // Celestial orbital geometry, dark astronomical forms, metallic rings
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <circle
            cx="200"
            cy="120"
            r="90"
            stroke="#30332D"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx="200"
            cy="120"
            r="65"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="120"
            r="40"
            stroke="#C7F36B"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="200" cy="30" r="5" fill="#C7F36B" />
          <circle cx="265" cy="120" r="4" fill="#F5F5EF" />
          <circle cx="160" cy="120" r="3" fill="#9B9E95" />
          <circle cx="200" cy="185" r="4" fill="#C7F36B" opacity="0.8" />
          <line
            x1="80"
            y1="120"
            x2="320"
            y2="120"
            stroke="#30332D"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="15"
            x2="200"
            y2="225"
            stroke="#30332D"
            strokeWidth="1"
          />
          <rect
            x="235"
            y="50"
            width="100"
            height="28"
            rx="2"
            fill="#171916"
            stroke="#30332D"
          />
          <text
            x="245"
            y="67"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            CELESTIAL CHART
          </text>
        </svg>
      );

    case 'medivault-ai':
    default:
      // Calm healthcare technology, abstract document layers, subtle security motifs
      return (
        <svg
          className="w-full h-full max-h-[340px] p-6"
          viewBox="0 0 400 240"
          fill="none"
        >
          <rect
            x="60"
            y="45"
            width="200"
            height="140"
            rx="3"
            fill="#171916"
            stroke="#30332D"
            strokeWidth="1"
          />
          <rect
            x="90"
            y="55"
            width="200"
            height="140"
            rx="3"
            fill="#1a1c18"
            stroke="#4a5043"
            strokeWidth="1"
          />
          <rect
            x="120"
            y="65"
            width="220"
            height="140"
            rx="3"
            fill="#141713"
            stroke="#C7F36B"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="90"
            x2="280"
            y2="90"
            stroke="#F5F5EF"
            strokeWidth="1.5"
          />
          <line
            x1="140"
            y1="108"
            x2="250"
            y2="108"
            stroke="#9B9E95"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="122"
            x2="270"
            y2="122"
            stroke="#9B9E95"
            strokeWidth="1"
          />
          <rect
            x="140"
            y="140"
            width="180"
            height="42"
            rx="2"
            fill="#1c2019"
            stroke="#C7F36B"
            strokeWidth="1"
          />
          <text
            x="150"
            y="157"
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            AI LAYMAN SUMMARY:
          </text>
          <text
            x="150"
            y="172"
            fill="#F5F5EF"
            fontSize="8"
            fontFamily="monospace"
          >
            Glucose levels nominal (5.4 mmol/L)
          </text>
          <circle
            cx="310"
            cy="90"
            r="12"
            stroke="#C7F36B"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <rect x="306" y="86" width="8" height="8" fill="#C7F36B" />
        </svg>
      );
  }
}

