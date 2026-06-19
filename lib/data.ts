// Capa de datos centralizada.
// Preparada para conectarse en el futuro a un panel de administración / base de datos.
// Por ahora son datos estáticos; un admin podría sustituir estas constantes por consultas.

export type Category =
  | "Honorífico"
  | "Cine"
  | "Música"
  | "Gastronomía"
  | "Empresa"
  | "Solidaridad"
  | "Deporte"
  | "Cultura"

export const CATEGORIES: Category[] = [
  "Honorífico",
  "Cine",
  "Música",
  "Gastronomía",
  "Empresa",
  "Solidaridad",
  "Deporte",
  "Cultura",
]

export interface Winner {
  id: string
  name: string
  category: Category
  year: number
  award: string
  description: string
  image: string
}

export interface Edition {
  id: string
  year: number
  title: string
  venue: string
  date: string
  attendees: string
  highlight: string
  image: string
}

export interface Performance {
  id: string
  artist: string
  act: string
  year: number
  image: string
}

export interface GalleryItem {
  id: string
  caption: string
  year: number
  image: string
}

// Próxima gala — fecha objetivo de la cuenta atrás
export const NEXT_GALA = {
  edition: "X Edición",
  title: "Galardones Arco de Marbella 2026",
  venue: "Hotel Puente Romano · Marbella",
  // Fecha de la próxima gala (formato ISO)
  date: "2026-09-19T20:30:00",
  dateLabel: "19 de Septiembre de 2026 · 20:30h",
}

export const WINNERS: Winner[] = [
  {
    id: "w1",
    name: "Antonio Banderas",
    category: "Cine",
    year: 2025,
    award: "Arco de Oro al Talento Internacional",
    description:
      "Por su trayectoria cinematográfica y su compromiso con la cultura andaluza y marbellí.",
    image: "/winners/winner-1.png",
  },
  {
    id: "w2",
    name: "Chef Dani García",
    category: "Gastronomía",
    year: 2025,
    award: "Arco de Plata a la Excelencia Culinaria",
    description:
      "Reconocimiento a su revolución en la alta cocina mediterránea desde Marbella al mundo.",
    image: "/winners/winner-2.png",
  },
  {
    id: "w3",
    name: "Fundación Mar de Esperanza",
    category: "Solidaridad",
    year: 2025,
    award: "Arco Solidario",
    description:
      "Por su labor incansable en favor de las familias de la Costa del Sol.",
    image: "/winners/winner-3.png",
  },
  {
    id: "w4",
    name: "Vanesa Martín",
    category: "Música",
    year: 2024,
    award: "Arco de Oro a la Música",
    description:
      "Voz malagueña que ha llevado el sentimiento del sur a los grandes escenarios.",
    image: "/winners/winner-4.png",
  },
  {
    id: "w5",
    name: "Grupo Hotelero Costa Brillante",
    category: "Empresa",
    year: 2024,
    award: "Arco a la Innovación Empresarial",
    description:
      "Por situar a Marbella como referente mundial del turismo de lujo sostenible.",
    image: "/winners/winner-5.png",
  },
  {
    id: "w6",
    name: "María José Rienda",
    category: "Deporte",
    year: 2024,
    award: "Arco al Mérito Deportivo",
    description:
      "Una vida dedicada al deporte de élite y a la promoción del deporte femenino.",
    image: "/winners/winner-6.png",
  },
  {
    id: "w7",
    name: "Carlos Saura (in memoriam)",
    category: "Honorífico",
    year: 2023,
    award: "Arco de Honor",
    description:
      "Homenaje póstumo a una de las figuras más universales del cine español.",
    image: "/winners/winner-7.png",
  },
  {
    id: "w8",
    name: "Museo Ralli Marbella",
    category: "Cultura",
    year: 2023,
    award: "Arco a la Difusión Cultural",
    description:
      "Por acercar el gran arte contemporáneo y latinoamericano a la Costa del Sol.",
    image: "/winners/winner-8.png",
  },
  {
    id: "w9",
    name: "Pasión Vega",
    category: "Música",
    year: 2023,
    award: "Arco de Plata a la Música",
    description:
      "La copla y la canción de autor reinventadas con elegancia y emoción.",
    image: "/winners/winner-4.png",
  },
]

export const EDITIONS: Edition[] = [
  {
    id: "e2025",
    year: 2025,
    title: "IX Edición",
    venue: "Marbella Club Hotel",
    date: "Septiembre 2025",
    attendees: "+600 invitados",
    highlight: "La gala de la consagración internacional",
    image: "/editions/edition-2025.png",
  },
  {
    id: "e2024",
    year: 2024,
    title: "VIII Edición",
    venue: "Hotel Don Pepe Gran Meliá",
    date: "Septiembre 2024",
    attendees: "+550 invitados",
    highlight: "Noche de música y talento andaluz",
    image: "/editions/edition-2024.png",
  },
  {
    id: "e2023",
    year: 2023,
    title: "VII Edición",
    venue: "Villa Padierna Palace",
    date: "Septiembre 2023",
    attendees: "+500 invitados",
    highlight: "Homenaje a los grandes maestros",
    image: "/editions/edition-2023.png",
  },
]

export const PERFORMANCES: Performance[] = [
  {
    id: "p1",
    artist: "Orquesta Filarmónica de Málaga",
    act: "Apertura sinfónica de la gala",
    year: 2025,
    image: "/performances/perf-1.png",
  },
  {
    id: "p2",
    artist: "Diana Navarro",
    act: "Actuación estelar de clausura",
    year: 2025,
    image: "/performances/perf-2.png",
  },
  {
    id: "p3",
    artist: "Ballet Flamenco de Andalucía",
    act: "Espectáculo de danza en directo",
    year: 2024,
    image: "/performances/perf-3.png",
  },
  {
    id: "p4",
    artist: "Manuel Carrasco",
    act: "Concierto sorpresa",
    year: 2024,
    image: "/performances/perf-4.png",
  },
]

export const GALLERY: GalleryItem[] = [
  { id: "g1", caption: "Alfombra roja", year: 2025, image: "/gallery/gal-1.png" },
  { id: "g2", caption: "Entrega del Arco de Oro", year: 2025, image: "/gallery/gal-2.png" },
  { id: "g3", caption: "Photocall oficial", year: 2025, image: "/gallery/gal-3.png" },
  { id: "g4", caption: "Cena de gala", year: 2024, image: "/gallery/gal-4.png" },
  { id: "g5", caption: "Actuación en directo", year: 2024, image: "/gallery/gal-5.png" },
  { id: "g6", caption: "Invitados de honor", year: 2023, image: "/gallery/gal-6.png" },
]

export const YEARS = Array.from(
  new Set([...WINNERS.map((w) => w.year), ...EDITIONS.map((e) => e.year)]),
).sort((a, b) => b - a)
