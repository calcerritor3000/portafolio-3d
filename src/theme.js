// Paleta: la misma identidad que la web clásica (fondo cálido casi negro y acento terracota), sin morados ni neones.
export const theme = {
  bg: '#131311',
  accent: '#ff8a4c',
  text: '#f3f0e8',
  textMuted: '#c2bdb0',
  pending: '#f5b84a', // marca visual para huecos de contenido pendiente

  ground: '#2b2a24',
  path: '#3a372f',
  plaza: '#45413a',
  zone: '#302d27',
  trunk: '#4a3a32',
  foliage: ['#3f5a45', '#4f6141', '#36594f'],
  rock: '#55524a',
  wood: '#6b4f3f',
  woodDark: '#4a3629',
  wall: '#e9e4d8',
  wallOuter: '#a39d8f',
  floor: '#8a6a52',
  board: '#1c1b17',
}

// Cielo y luz según la hora (botón día/noche)
export const sky = {
  night: { bg: '#131311', fogFar: 62, sun: 1.7, sunColor: '#ffe9d1', hemi: 1.45, hemiSky: '#b9b2a0', hemiGround: '#2b2a24', ground: '#2b2a24' },
  day: { bg: '#a9bff0', fogFar: 85, sun: 2.8, sunColor: '#fff1d6', hemi: 1.5, hemiSky: '#ffffff', hemiGround: '#6f7a5c', ground: '#5d7a55' },
}

export const FONT_BOLD = import.meta.env.BASE_URL + 'fonts/inter-latin-700-normal.woff'
export const FONT_REGULAR = import.meta.env.BASE_URL + 'fonts/inter-latin-400-normal.woff'
export const FONT_MONO = import.meta.env.BASE_URL + 'fonts/jetbrains-mono-latin-500-normal.woff'
