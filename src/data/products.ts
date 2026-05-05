import { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: "1",
    name: "Smartphone X1",
    category: "Tecnología",
    description:
      "Pantalla AMOLED de 6.5 pulgadas, procesador octa-core y batería de larga duración.",
    price: "$450",
    image: "📱",
  },
  {
    id: "2",
    name: "Tablet Pro",
    category: "Tecnología",
    description:
      "Tablet de 10 pulgadas ideal para estudiar, leer, trabajar y realizar videollamadas.",
    price: "$320",
    image: "💻",
  },
  {
    id: "3",
    name: "Auriculares BT",
    category: "Audio",
    description:
      "Auriculares inalámbricos con conexión Bluetooth y cancelación de ruido.",
    price: "$80",
    image: "🎧",
  },
  {
    id: "4",
    name: "Cámara Digital",
    category: "Fotografía",
    description:
      "Cámara digital de alta resolución para capturar fotos y videos con buena calidad.",
    price: "$600",
    image: "📷",
  },
  {
    id: "5",
    name: "Smartwatch Fit",
    category: "Accesorios",
    description:
      "Reloj inteligente para controlar pasos, ritmo cardíaco, sueño y notificaciones.",
    price: "$120",
    image: "⌚",
  },
];