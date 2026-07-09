// ============================================================
// MELATOZ — Catálogo de productos importados
// ============================================================
// Este archivo es el catálogo DE RESPALDO: se usa solo si
// Supabase no responde. La tienda real se gestiona desde
// admin.html (Supabase). Mantén este archivo como referencia
// del modelo de datos.
//
// CAMPOS POR PRODUCTO:
//   id               → número único, no cambiar una vez creado
//   nombre           → nombre completo del producto
//   marca            → marca del producto (ej: "Natrol")
//   dosis            → dosis/variante por porción si aplica (ej: "10mg")
//   cantidad         → unidades por envase (gomitas, ml, unidades)
//   sabor            → sabor/variante del producto (opcional)
//   descripcion      → texto corto para la card (1-2 oraciones)
//   precio           → precio NORMAL en CLP (número entero, sin puntos)
//   imagen           → ruta local ("assets/products/x.png") o URL https
//   imagenes         → array de rutas/URLs adicionales (opcional)
//   stock            → true si hay stock, false si está agotado
//   stock_cantidad   → null = sin límite · 0 = agotado · N = quedan N
//   disponible       → true para mostrar, false para ocultar
//   etiqueta         → badge: "Nuevo", "Oferta", "Stock limitado",
//                      "Más vendido", "Mejor valor", "Kids"…
//   categoria        → slug de CATEGORIES (ej: "salud-descanso")
//   subcategoria     → texto libre opcional (ej: "melatonina")
//   destacado        → true = producto por defecto en el showcase
//   origen           → de dónde se importa (default "Estados Unidos")
//   link_referencia  → URL de referencia del producto original (opcional)
//   orden            → posición en el catálogo (menor = primero)
//
// CAMPOS DE PROMOCIÓN:
//   promo_activa     → true activa la oferta
//   precio_oferta    → precio con descuento (menor que precio)
//   texto_promo      → etiqueta visible (ej: "Oferta", "Cyber")
//   promo_inicio     → fecha ISO de inicio o null
//   promo_fin        → fecha ISO de término o null
//   El % de descuento se calcula solo. Carrito y WhatsApp usan
//   precio_oferta cuando la promo está activa.
// ============================================================

// Número de WhatsApp de la tienda (con código de país, sin + ni espacios)
const WHATSAPP_NUMBER = "56939060956";

// Horario de atención (se muestra en la sección de contacto)
const HORARIO_ATENCION = "Lunes a Viernes, 10:00 – 20:00 hrs";

// Instagram de la tienda (sin @, dejar vacío si no tienes)
const INSTAGRAM_HANDLE = "melatoz.cl";

// ── CATEGORÍAS DE LA TIENDA ─────────────────────────────────
// Para agregar una categoría: agrega una línea aquí y usa su
// "id" como categoria en los productos (admin permite escribirla).
const CATEGORIES = [
  { id: "salud-descanso", nombre: "Salud y descanso",  icono: "🌙" },
  { id: "suplementos",    nombre: "Suplementos",       icono: "💊" },
  { id: "belleza",        nombre: "Belleza y cuidado", icono: "✨" },
  { id: "snacks",         nombre: "Snacks y dulces",   icono: "🍫" },
  { id: "kids",           nombre: "Kids",              icono: "🧸" },
  { id: "novedades",      nombre: "Novedades",         icono: "🇺🇸" },
];

const PRODUCTS = [
  {
    id: 1,
    nombre: "Melatonina Natrol Kids 1mg",
    marca: "Natrol",
    dosis: "1mg",
    cantidad: 90,
    sabor: "Frambuesa",
    descripcion: "Para niños desde los 4 años. Formato gummy suave con sabor a frambuesa, sin saborizantes artificiales.",
    precio: 12990,
    imagen: "assets/images/natrol-kids-1mg-90.png",
    imagenes: [
      "assets/images/natrol-kids-1mg-90.png",
      "assets/images/supplement-facts-kids-1mg.jpg"
    ],
    stock: true,
    stock_cantidad: null,
    disponible: true,
    etiqueta: "Kids",
    categoria: "kids",
    subcategoria: "melatonina",
    destacado: false,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 1
  },
  {
    id: 2,
    nombre: "Melatonina Natrol 10mg",
    marca: "Natrol",
    dosis: "10mg",
    cantidad: 90,
    sabor: "Frutilla",
    descripcion: "Gomitas de melatonina sabor frutilla, 45 porciones. Original de USA, sin saborizantes artificiales ni OGM.",
    precio: 14990,
    imagen: "assets/images/natrol-10mg-90.png",
    imagenes: [
      "assets/images/natrol-10mg-90.png",
      "assets/images/supplement-facts-10mg-90.jpg"
    ],
    stock: true,
    stock_cantidad: null,
    disponible: true,
    etiqueta: "Más vendido",
    categoria: "salud-descanso",
    subcategoria: "melatonina",
    destacado: true,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 2
  },
  {
    id: 3,
    nombre: "Melatonina Natrol 10mg",
    marca: "Natrol",
    dosis: "10mg",
    cantidad: 140,
    sabor: "Frutilla",
    descripcion: "El formato con más gomitas: 70 porciones sabor frutilla. Ideal si ya la conoces y quieres stock prolongado.",
    precio: 19990,
    imagen: "assets/images/natrol-10mg-140.png",
    imagenes: [
      "assets/images/natrol-10mg-140.png",
      "assets/images/supplement-facts-10mg-140.jpg"
    ],
    stock: true,
    stock_cantidad: null,
    disponible: true,
    etiqueta: "Mejor valor",
    categoria: "salud-descanso",
    subcategoria: "melatonina",
    destacado: false,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 3
  },

  // ── PLACEHOLDERS DE PRUEBA ────────────────────────────────
  // Son ejemplos editables para probar el sistema de categorías.
  // Reemplaza nombre, precio e imagen por productos reales, o
  // ponles disponible: false para ocultarlos.
  {
    id: 4,
    nombre: "Sérum facial importado (placeholder)",
    marca: "Marca USA",
    dosis: "",
    cantidad: 1,
    sabor: "",
    descripcion: "Producto de ejemplo para la categoría Belleza. Edítalo desde el admin con un producto real.",
    precio: 24990,
    imagen: "",
    imagenes: [],
    stock: true,
    stock_cantidad: 5,
    disponible: true,
    etiqueta: "Nuevo",
    categoria: "belleza",
    subcategoria: "",
    destacado: false,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 4
  },
  {
    id: 5,
    nombre: "Snack americano (placeholder)",
    marca: "Marca USA",
    dosis: "",
    cantidad: 1,
    sabor: "",
    descripcion: "Producto de ejemplo para la categoría Snacks y dulces. Edítalo desde el admin con un producto real.",
    precio: 6990,
    imagen: "",
    imagenes: [],
    stock: true,
    stock_cantidad: null,
    disponible: true,
    etiqueta: "Nuevo",
    categoria: "snacks",
    subcategoria: "",
    destacado: false,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 5
  },
  {
    id: 6,
    nombre: "Multivitamínico wellness (placeholder)",
    marca: "Marca USA",
    dosis: "",
    cantidad: 60,
    sabor: "",
    descripcion: "Producto de ejemplo para la categoría Suplementos. Edítalo desde el admin con un producto real.",
    precio: 18990,
    imagen: "",
    imagenes: [],
    stock: true,
    stock_cantidad: 3,
    disponible: true,
    etiqueta: "Stock limitado",
    categoria: "suplementos",
    subcategoria: "",
    destacado: false,
    origen: "Estados Unidos",
    link_referencia: null,
    promo_activa: false,
    precio_oferta: null,
    texto_promo: "Oferta",
    promo_inicio: null,
    promo_fin: null,
    orden: 6
  }
];
