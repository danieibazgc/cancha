// Badge SVG Generator — Dynamic badges with company logos, rarity levels, and shimmer effects

const RARITY_COLORS = {
  bronce: { ring: '#CD7F32', glow: '#8B4513', text: '#CD7F32', bg: '#1c130a', border: '#a0522d' },
  plata:  { ring: '#C0C0C0', glow: '#808080', text: '#E2E8F0', bg: '#161619', border: '#718096' },
  oro:    { ring: '#FFD700', glow: '#FFA500', text: '#FFE066', bg: '#1c1709', border: '#b7791f' },
  platino: { ring: '#E5E4E2', glow: '#B8B8B8', text: '#FFFFFF', bg: '#171722', border: '#718096' },
};

const COMPANY_LOGOS = {
  bcp: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#002A54" />
      <path d="M ${size*0.25} ${size*0.5} L ${size*0.5} ${size*0.25} L ${size*0.75} ${size*0.5} L ${size*0.5} ${size*0.75} Z" fill="none" stroke="#FF7A00" stroke-width="${size*0.08}" />
      <text x="${size/2}" y="${size/2 + size*0.08}" text-anchor="middle" font-family="'Syne', sans-serif" font-size="${size*0.24}" font-weight="900" fill="white" letter-spacing="-0.02em">BCP</text>
    </g>
  `,
  yape: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#742588" />
      <path d="M ${size*0.5} ${size*0.16} L ${size*0.28} ${size*0.52} L ${size*0.48} ${size*0.52} L ${size*0.44} ${size*0.84} L ${size*0.72} ${size*0.48} L ${size*0.52} ${size*0.48} Z" fill="#00FFD2" />
    </g>
  `,
  interbank: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#00A859" />
      <text x="${size/2}" y="${size/2 + size*0.28}" text-anchor="middle" font-family="'Syne', sans-serif" font-size="${size*0.8}" font-weight="900" fill="white">I</text>
    </g>
  `,
  rappi: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#FF441F" />
      <path d="M ${size*0.18} ${size*0.52} C ${size*0.25} ${size*0.38} ${size*0.42} ${size*0.38} ${size*0.5} ${size*0.5} C ${size*0.58} ${size*0.38} ${size*0.75} ${size*0.38} ${size*0.82} ${size*0.52} C ${size*0.75} ${size*0.68} ${size*0.58} ${size*0.68} ${size*0.5} ${size*0.5} C ${size*0.42} ${size*0.68} ${size*0.25} ${size*0.68} ${size*0.18} ${size*0.52} Z" fill="white" />
    </g>
  `,
  wally: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#00D2D2" />
      <text x="${size/2}" y="${size/2 + size*0.18}" text-anchor="middle" font-family="'Syne', sans-serif" font-size="${size*0.48}" font-weight="900" fill="#0A0E1A">W</text>
    </g>
  `,
  tottus: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#008F4C" />
      <circle cx="${size*0.38}" cy="${size*0.5}" r="${size*0.16}" fill="none" stroke="white" stroke-width="${size*0.06}" />
      <circle cx="${size*0.62}" cy="${size*0.5}" r="${size*0.16}" fill="none" stroke="white" stroke-width="${size*0.06}" />
    </g>
  `,
  claro: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#DA291C" />
      <circle cx="${size*0.5}" cy="${size*0.5}" r="${size*0.24}" fill="white" />
      <circle cx="${size*0.5}" cy="${size*0.5}" r="${size*0.18}" fill="#DA291C" />
    </g>
  `,
  rimac: (size, cx, cy) => `
    <g transform="translate(${cx - size/2}, ${cy - size/2})">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${size*0.22}" fill="#E30613" />
      <text x="${size/2}" y="${size/2 + size*0.15}" text-anchor="middle" font-family="'Syne', sans-serif" font-size="${size*0.36}" font-weight="900" fill="white">RIMAC</text>
    </g>
  `
};

export function generateBadgeSVG(badge, size = 200) {
  const c = RARITY_COLORS[badge.level] || RARITY_COLORS.bronce;
  const levelLabel = badge.level.toUpperCase();
  const logoSize = size * 0.38;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.40;
  const ringWidth = size * 0.055;

  const hasShimmer = badge.level === 'platino' || badge.level === 'oro';

  const shimmerDef = `
    <defs>
      <linearGradient id="shimmer-${badge.id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c.ring}" stop-opacity="0.9">
          <animate attributeName="stop-opacity" values="0.9;1;0.9" dur="2.5s" repeatCount="indefinite"/>
        </stop>
        <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.75">
          <animate attributeName="stop-opacity" values="0.4;0.9;0.4" dur="2.5s" repeatCount="indefinite"/>
        </stop>
        <stop offset="70%" stop-color="${c.ring}" stop-opacity="0.9">
          <animate attributeName="stop-opacity" values="0.9;1;0.9" dur="2.5s" repeatCount="indefinite"/>
        </stop>
      </linearGradient>
      
      <radialGradient id="bgGrad-${badge.id}" cx="50%" cy="30%" r="50%">
        <stop offset="0%" stop-color="${c.bg}" stop-opacity="1"/>
        <stop offset="100%" stop-color="#0A0E1A" stop-opacity="1"/>
      </radialGradient>

      <filter id="glow-${badge.id}">
        <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      
      <filter id="shadow-${badge.id}" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000000" flood-opacity="0.6" />
      </filter>
    </defs>
  `;

  const ringColor = hasShimmer ? `url(#shimmer-${badge.id})` : c.ring;
  const glowFilter = hasShimmer ? `filter="url(#glow-${badge.id})"` : '';

  // Company logo — look for native SVG mapper, otherwise fallback to initials
  const compId = (badge.companyId || badge.companyName || '').toLowerCase();
  let companyLogoSVG = '';

  if (COMPANY_LOGOS[compId]) {
    companyLogoSVG = COMPANY_LOGOS[compId](logoSize, cx, cy - size * 0.05);
  } else if (badge.companyLogo) {
    companyLogoSVG = `<image 
        x="${cx - logoSize/2}" 
        y="${cy - logoSize/2 - size*0.05}" 
        width="${logoSize}" 
        height="${logoSize}"
        href="${badge.companyLogo}"
        preserveAspectRatio="xMidYMid meet"
      />`;
  } else {
    companyLogoSVG = `<rect 
        x="${cx - logoSize/2}" 
        y="${cy - logoSize/2 - size*0.05}" 
        width="${logoSize}" 
        height="${logoSize}" 
        rx="${logoSize*0.2}" 
        fill="#1F2937" 
      />
      <text 
        x="${cx}" 
        y="${cy - size*0.05 + 8}" 
        text-anchor="middle" 
        font-family="'Syne', sans-serif" 
        font-size="${size * 0.16}" 
        font-weight="700"
        fill="${c.ring}"
      >${(badge.companyName || '').slice(0, 2).toUpperCase()}</text>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" filter="url(#shadow-${badge.id})">
  ${shimmerDef}
  
  <!-- Outer border -->
  <circle cx="${cx}" cy="${cy}" r="${r + ringWidth}" fill="#0A0E1A" stroke="${c.border}" stroke-width="1.5" />
  
  <!-- Rarity metal ring -->
  <circle cx="${cx}" cy="${cy}" r="${r + ringWidth/2}" fill="none" stroke="${ringColor}" 
    stroke-width="${ringWidth}" ${glowFilter}/>
  
  <!-- Inner space background -->
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#bgGrad-${badge.id})"/>
  
  <!-- Company logo structure -->
  ${companyLogoSVG}
  
  <!-- Rarity label -->
  <text 
    x="${cx}" 
    y="${cy + r * 0.63}" 
    text-anchor="middle" 
    font-family="'JetBrains Mono', monospace" 
    font-size="${size * 0.065}" 
    font-weight="700"
    fill="${c.text}"
    letter-spacing="0.16em"
  >${levelLabel}</text>
  
  <!-- Company name -->
  <text 
    x="${cx}" 
    y="${cy + r * 0.81}" 
    text-anchor="middle" 
    font-family="'DM Sans', sans-serif" 
    font-size="${size * 0.052}" 
    font-weight="500"
    fill="#9CA3AF"
  >${badge.companyName || ''}</text>
  
  <!-- Verification checkmark badge -->
  <circle cx="${cx + r * 0.7}" cy="${cy - r * 0.7}" r="${size * 0.075}" fill="#00D084" filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.4))" />
  <text x="${cx + r * 0.7}" y="${cy - r * 0.7 + size * 0.026}" 
    text-anchor="middle" font-size="${size * 0.075}" font-weight="900" fill="#0A0E1A" font-family="sans-serif">✓</text>
</svg>`;
}

export function badgeSVGToDataURL(svgString) {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

export function getRarityColor(level) {
  return RARITY_COLORS[level] || RARITY_COLORS.bronce;
}

export function getRarityLabel(level) {
  const labels = {
    bronce: 'Bronce',
    plata: 'Plata',
    oro: 'Oro',
    platino: 'Platino'
  };
  return labels[level] || 'Bronce';
}

