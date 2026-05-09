// ─── Contacto ───────────────────────────────────────────────
export const WHATSAPP_NUMBER = '34613229549'
export const GYM_PHONE       = '+34 613 229 549'
export const GYM_EMAIL       = 'info@wavesgym.eu'      // ← confirmar email real
export const GYM_INSTAGRAM   = 'https://instagram.com/wavesgcgym'
export const GYM_WEBSITE     = 'https://wavesgym.es'

// ─── Ubicación ──────────────────────────────────────────────
export const GYM_ADDRESS     = 'Calle El Cincel 16-4, Polígono Industrial de Arinaga'
export const GYM_CITY        = 'Agüimes, Las Palmas de Gran Canaria'
export const GYM_ZIP         = '35118'
export const GYM_TRANSPORT   = [
  'Parking gratuito en el polígono',
  'Acceso directo desde la GC-1 salida Arinaga',
  'A 5 min del casco de Agüimes',
]

// ─── Google Maps ─────────────────────────────────────────────
export const GYM_MAPS_EMBED  = 'https://maps.google.com/maps?q=Waves+Gym+Calle+El+Cincel+16+Arinaga+35118+Ag%C3%BCimes&output=embed&hl=es&z=16'
export const GYM_MAPS_LINK   = 'https://maps.google.com/?q=Waves+Gym+Calle+El+Cincel+16,+Pol%C3%ADgono+Industrial+de+Arinaga,+35118+Ag%C3%BCimes'

// ─── Horario de clases ───────────────────────────────────────
// jsDay: 0=Dom 1=Lun 2=Mar 3=Mié 4=Jue 5=Vie 6=Sáb
export const CLASS_SCHEDULE = [
  {
    id: 'mar', label: 'MAR', full: 'Martes', jsDay: 2,
    slots: [
      { time: '07:00', capacity: 8, takenBase: 7, trending: false },
      { time: '09:30', capacity: 8, takenBase: 8, trending: false },
      { time: '18:00', capacity: 8, takenBase: 5, trending: true  },
      { time: '19:30', capacity: 8, takenBase: 6, trending: true  },
      { time: '21:00', capacity: 8, takenBase: 3, trending: false },
    ],
  },
  {
    id: 'jue', label: 'JUE', full: 'Jueves', jsDay: 4,
    slots: [
      { time: '07:00', capacity: 8, takenBase: 6, trending: false },
      { time: '09:30', capacity: 8, takenBase: 8, trending: false },
      { time: '18:00', capacity: 8, takenBase: 4, trending: false },
      { time: '19:30', capacity: 8, takenBase: 7, trending: true  },
      { time: '21:00', capacity: 8, takenBase: 2, trending: false },
    ],
  },
]

export const CLASS_NAME     = 'Método Dual'
export const CLASS_DURATION = 60   // minutos

// ─── Google Reviews ──────────────────────────────────────────
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?sca_esv=3037e92767d15074&sxsrf=ANbL-n4HfnfW_Ov6B_soTS76PEg7bvrWhw:1778229855502&q=waves+gym&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOcGWuLRHEE0hMJaj5fwPFk29miIKZ5AtduuJ6b2obej6g-fCpEN_dld-y8hHaeNcVtRGIT8%3D&uds=ALYpb_ns7xV2GWiKlz0EfJmB6naEwq3oaGqq_RUAEG9OZQw2GSW47nt_qc1ayJMGKCfTDwvdY-1pShGs18bCoX33dzy4UKmwsAF11eP7d67SX-UH2XL7k7s&sa=X&sqi=2&ved=2ahUKEwil3fa2pqmUAxXZSaQEHfazH8UQ3PALegQIGRAE&biw=1536&bih=729&dpr=1.25'
