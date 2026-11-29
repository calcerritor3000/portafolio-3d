// Contenido real, sacado de https://jorge-calcerrada.expo.app/
// Lo marcado como PENDIENTE se muestra en la escena con un aviso visible (color ámbar).

export const profile = {
  name: 'Jorge Calcerrada',
  fullName: 'Jorge Calcerrada Sánchez-Mateos',
  initials: 'JC.',
  role: 'Desarrollador de Aplicaciones Multiplataforma',
  location: 'Paiporta, Valencia',
  status: 'Disponible para incorporación inmediata',
  tagline: 'Hago apps móviles y web, y las publico.',
  bio: 'Terminé DAM en 2026 después de tres prácticas en empresa. He publicado Taskorit, una app de tareas para Android, iOS y web, y ahora estudio un máster en IA. Uso la IA para ir más rápido, pero reviso cada cambio y las decisiones son mías.',
  // Pizarra "Ahora mismo" de la habitación (datos reales, actualizados en noviembre de 2026)
  facts: ['// ahora mismo', 'Estudiando: máster en IA (Big School)', 'Último proyecto: MenteLoca', 'Busco: mi primer puesto como desarrollador'],
}

export const links = {
  github: 'https://github.com/calcerritor3000',
  githubUser: 'calcerritor3000',
  linkedin: 'https://www.linkedin.com/in/jorge-calcerrada-s%C3%A1nchez-mateos-aa3570333/',
  email: 'calcerradasanchezjorge@gmail.com',
  cv: 'https://jorge-calcerrada.expo.app/cv-jorge-calcerrada.pdf',
  classic: 'https://jorge-calcerrada.expo.app/',
  // Acceso rápido a los proyectos en la web clásica, sin 3D (para quien tiene prisa o un equipo lento)
  projects: 'https://jorge-calcerrada.expo.app/#proyectos',
}

export const projects = [
  {
    id: 'taskorit',
    featured: true,
    kind: 'App móvil · 2026',
    title: 'Taskorit',
    summary: 'Tareas, horario semanal y rachas en una sola app. Android, iOS y web; se instala como PWA y tus datos se quedan en tu dispositivo.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'AsyncStorage'],
    demo: 'https://gestor-tareas.expo.app/',
    image: import.meta.env.BASE_URL + 'projects/taskorit.jpg', // captura real de la demo
    code: 'https://github.com/calcerritor3000/gestor-tareas',
    decision: 'Decisión clave: los datos se quedan en el dispositivo, sin cuentas ni servidor. No hay sincronización, pero nadie tiene que registrarse.',
  },
  {
    id: 'qr',
    kind: 'SaaS · Proyecto personal · 2026',
    title: 'QR para restaurantes',
    summary: 'El cliente escanea un QR en la mesa, ve su cuenta, la divide a partes iguales y paga al instante con Stripe.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'SQLite', 'Stripe', 'PWA'],
    demo: null,
    code: 'https://github.com/calcerritor3000/App-QR',
    art: 'qr',
    decision: 'Decisión clave: las reseñas de 4-5 estrellas van a Google y las de 1-3 a un formulario interno, para que el restaurante se entere antes.',
    note: 'Aún no desplegado: se ejecuta en local',
  },
  {
    id: 'cvn',
    kind: 'TFG · 2025 — 2026',
    title: 'CVN Alertas',
    summary: 'Centraliza alertas ciudadanas en la Comunidad Valenciana: mapa interactivo, datos de DANA y meteorología, y panel de administración.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'PWA'],
    demo: null, // la demo (alertascvn.onrender.com) da 404: se quita hasta que vuelva a estar publicada
    art: 'map',
    code: 'https://github.com/calcerritor3000/TFG-Sistema-de-Gesti-n-de-Alertas---CVN-24-7-Noticias-Calce',
  },
  {
    id: 'fichajes',
    kind: 'Prácticas · TiaTools · 2025 — 2026',
    title: 'Web de fichajes',
    summary: 'Registro de la jornada laboral: fichaje de entradas y salidas, autenticación segura y panel de administración.',
    tech: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    demo: null,
    code: null,
    note: 'Código privado (proyecto de empresa)',
    art: 'clock',
  },
  {
    id: 'menteloca',
    kind: 'Canal de YouTube · IA generativa · 2026',
    title: 'MenteLoca',
    summary: 'Canal de divulgación (ciencia, tecnología y curiosidades) producido con un flujo de IA generativa que he montado yo: guion, voz, imágenes y montaje.',
    tech: ['ChatGPT', 'Claude', 'ElevenLabs', 'DALL·E', 'Prompt engineering'],
    demo: 'https://www.youtube.com/@MenteLoca-y4z',
    demoLabel: 'Ver el canal',
    code: null,
    note: 'Más de 35 vídeos publicados',
    art: 'video',
    logo: import.meta.env.BASE_URL + 'projects/menteloca-logo.png', // logo del canal, recortado en círculo en el cartel
  },
]

// Avatar: si algún día tienes un modelo .glb propio (low-poly, comprimido con Draco), pon su ruta en modelUrl.
// Mientras sea null se usa el avatar de bloques, con estos colores (pelo, piel, ropa).
export const avatar = {
  modelUrl: null,
  colors: {
    skin: '#e3b892',
    hair: '#2b2018',
    top: '#ff8a4c',
    topDetail: '#f3f0e8',
    pants: '#2d2b26',
    shoes: '#3a3730',
  },
}

// Minijuegos del mundo (implementados en src/scene/games/)
export const minigames = [
  { id: 'football', title: 'Reto de goles', hint: '60 segundos contra el portero' },
  { id: 'bowling', title: 'Bolos', hint: '5 tiradas, chutando la bola' },
]
