// Companies data for the Cancha platform demo
// 8 real Peruvian companies with brand colors

function generateLogoSVG(name, color) {
  const initials = name.slice(0, 2).toUpperCase();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="16" fill="${color}"/>
      <text x="40" y="52" text-anchor="middle" font-family="Syne, sans-serif" font-size="28" font-weight="700" fill="white">${initials}</text>
    </svg>`
  )}`;
}

export const companies = [
  {
    id: "interbank",
    name: "Interbank",
    logo: generateLogoSVG("Interbank", "#009B3A"),
    industry: "Banca / Fintech",
    description: "Banco peruano líder en innovación digital y experiencia al cliente",
    color: "#009B3A",
    activeChallenges: 2
  },
  {
    id: "yape",
    name: "Yape",
    logo: generateLogoSVG("Yape", "#6C1EC8"),
    industry: "Fintech / Pagos digitales",
    description: "La app de pagos más usada en Perú con más de 15 millones de usuarios",
    color: "#6C1EC8",
    activeChallenges: 1
  },
  {
    id: "rappi",
    name: "Rappi",
    logo: generateLogoSVG("Rappi", "#FF441F"),
    industry: "Delivery / Logística",
    description: "Superapp de delivery y servicios on-demand en Latinoamérica",
    color: "#FF441F",
    activeChallenges: 1
  },
  {
    id: "bcp",
    name: "BCP",
    logo: generateLogoSVG("BCP", "#003C8F"),
    industry: "Banca / Servicios Financieros",
    description: "El banco más grande del Perú con más de 130 años de trayectoria",
    color: "#003C8F",
    activeChallenges: 1
  },
  {
    id: "wally",
    name: "Wally",
    logo: generateLogoSVG("Wally", "#00B0FF"),
    industry: "Fintech / Inversiones",
    description: "Plataforma de inversiones accesibles para millennials peruanos",
    color: "#00B0FF",
    activeChallenges: 1
  },
  {
    id: "tottus",
    name: "Tottus",
    logo: generateLogoSVG("Tottus", "#E2001A"),
    industry: "Retail / Supermercados",
    description: "Cadena de supermercados del grupo Falabella en Perú y Chile",
    color: "#E2001A",
    activeChallenges: 1
  },
  {
    id: "claro",
    name: "Claro",
    logo: generateLogoSVG("Claro", "#C8102E"),
    industry: "Telecomunicaciones",
    description: "Operador de telecomunicaciones líder en América Latina",
    color: "#C8102E",
    activeChallenges: 1
  },
  {
    id: "rimac",
    name: "Rimac Seguros",
    logo: generateLogoSVG("Rimac", "#1E3A5F"),
    industry: "Seguros / Finanzas",
    description: "La aseguradora más grande del Perú con soluciones innovadoras",
    color: "#1E3A5F",
    activeChallenges: 0
  }
];

export function getCompanyById(id) {
  return companies.find(c => c.id === id);
}
