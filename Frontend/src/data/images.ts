export interface ImageSlotConfig {
  src: string
  alt: string
  label: string
}

export interface GallerySlot extends ImageSlotConfig {
  id: string
  ratio: string
  caption: string
}

/**
 * All image slots in the app live here.
 * Drop your files in `public/assets/...` using the same path and they will
 * render automatically; until then every slot shows a labeled placeholder.
 */
export const imageSlots = {
  authPanel: {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&h=1800&q=80",
    alt: "Barista sirviendo café de origen andino",
    label: "Panel de autenticación",
  },
  dashboardHero: {
    src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&h=800&q=80",
    alt: "Taza de café humeante sobre una mesa de madera",
    label: "Banner del dashboard",
  },
  profileAvatar: {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces&w=400&h=400&q=80",
    alt: "Foto de perfil de Edward Ramírez",
    label: "Avatar de perfil",
  },
} satisfies Record<string, ImageSlotConfig>

export const gallerySlots: GallerySlot[] = [
  {
    id: "barra",
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1000&q=80",
    alt: "Barra de espresso con máquina profesional",
    label: "La barra",
    caption: "Barra de espresso",
    ratio: "aspect-[4/5]",
  },
  {
    id: "grano",
    src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80",
    alt: "Granos de café recién tostados",
    label: "El grano",
    caption: "Tueste medio de Huila",
    ratio: "aspect-square",
  },
  {
    id: "latte-art",
    src: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1000&q=80",
    alt: "Latte con arte en la espuma",
    label: "Latte art",
    caption: "Corazón de espuma",
    ratio: "aspect-[3/4]",
  },
  {
    id: "interior",
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80",
    alt: "Interior cálido de la cafetería",
    label: "El interior",
    caption: "Nuestra sala principal",
    ratio: "aspect-[4/3]",
  },
  {
    id: "reposteria",
    src: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1000&q=80",
    alt: "Vitrina con repostería artesanal",
    label: "Repostería",
    caption: "Horneado del día",
    ratio: "aspect-square",
  },
  {
    id: "equipo",
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
    alt: "Equipo de baristas sonriendo",
    label: "El equipo",
    caption: "Los que hacen posible el café",
    ratio: "aspect-[4/5]",
  },
  {
    id: "origen",
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    alt: "Finca cafetera en la montaña",
    label: "El origen",
    caption: "Fincas aliadas en Huila",
    ratio: "aspect-[3/2]",
  },
  {
    id: "terraza",
    src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1000&q=80",
    alt: "Terraza con mesas y plantas",
    label: "La terraza",
    caption: "Atardeceres con café",
    ratio: "aspect-[4/3]",
  },
  {
    id: "detalle",
    src: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=80",
    alt: "Detalle de taza de cerámica artesanal",
    label: "Detalle",
    caption: "Cerámica de Nariño",
    ratio: "aspect-square",
  },
]
