import type { Product, ProductCategory } from "./types"

export const categoryLabels: Record<ProductCategory, string> = {
  "cafe-caliente": "Café caliente",
  "bebida-fria": "Bebida fría",
  reposteria: "Repostería",
  merch: "Merch",
}

export const categoryOrder: ProductCategory[] = [
  "cafe-caliente",
  "bebida-fria",
  "reposteria",
  "merch",
]

export const initialProducts: Product[] = [
  {
    id: "p-espresso",
    name: "Espresso Andino",
    description:
      "Extracción corta de nuestro blend de origen, con notas a cacao y panela.",
    price: 5200,
    stock: 48,
    category: "cafe-caliente",
    image:
      "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 184,
  },
  {
    id: "p-cortado",
    name: "Cortado de Panela",
    description: "Espresso doble con un toque de leche vaporizada y panela orgánica.",
    price: 6800,
    stock: 36,
    category: "cafe-caliente",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 122,
  },
  {
    id: "p-capuchino",
    name: "Capuchino Clásico",
    description: "Balance perfecto entre espresso, leche cremosa y espuma sedosa.",
    price: 8500,
    stock: 30,
    category: "cafe-caliente",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 156,
  },
  {
    id: "p-latte-vainilla",
    name: "Latte de Vainilla",
    description: "Leche entera, jarabe de vainilla de Madagascar y espresso.",
    price: 9800,
    stock: 24,
    category: "cafe-caliente",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 143,
  },
  {
    id: "p-mocaccino",
    name: "Mocaccino de Cacao",
    description: "Espresso, chocolate 70% y leche vaporizada coronado con cacao.",
    price: 10500,
    stock: 18,
    category: "cafe-caliente",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 97,
  },
  {
    id: "p-cold-brew",
    name: "Cold Brew de Naranja",
    description: "Extracción en frío por 18 horas con un twist cítrico de naranja.",
    price: 9500,
    stock: 22,
    category: "bebida-fria",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 131,
  },
  {
    id: "p-affogato",
    name: "Affogato",
    description: "Helado artesanal de vainilla ahogado en un espresso caliente.",
    price: 11000,
    stock: 14,
    category: "bebida-fria",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 74,
  },
  {
    id: "p-limonada-cafe",
    name: "Limonada de Café",
    description: "Refrescante mezcla de limón, café frío y un leve toque de miel.",
    price: 8900,
    stock: 20,
    category: "bebida-fria",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 68,
  },
  {
    id: "p-torta-zanahoria",
    name: "Torta de Zanahoria",
    description: "Porción húmeda con especias, nueces y frosting de queso crema.",
    price: 11500,
    stock: 12,
    category: "reposteria",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 88,
  },
  {
    id: "p-croissant",
    name: "Croissant de Mantequilla",
    description: "Hojaldre artesanal horneado cada mañana con mantequilla europea.",
    price: 7200,
    stock: 26,
    category: "reposteria",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 112,
  },
  {
    id: "p-alfajor",
    name: "Alfajor de Dulce de Leche",
    description: "Galleta de maicena que se deshace, rellena de dulce de leche.",
    price: 4500,
    stock: 40,
    category: "reposteria",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 95,
  },
  {
    id: "p-taza-andina",
    name: "Taza de Cerámica Andina",
    description: "Taza hecha a mano por artesanos de Nariño, 300 ml.",
    price: 42000,
    stock: 9,
    category: "merch",
    image:
      "https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=800&q=80",
    featured: true,
    sales: 46,
  },
  {
    id: "p-granos-250",
    name: "Granos de Origen · 250 g",
    description: "Café de especialidad de Huila, tueste medio, notas a panela y durazno.",
    price: 36000,
    stock: 15,
    category: "merch",
    image:
      "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 64,
  },
  {
    id: "p-prensa",
    name: "Prensa Francesa",
    description: "Prensa francesa de vidrio borosilicato y acero inoxidable, 600 ml.",
    price: 89000,
    stock: 6,
    category: "merch",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    featured: false,
    sales: 21,
  },
]
