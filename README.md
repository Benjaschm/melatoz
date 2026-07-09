# Melatoz — Tienda de productos importados de USA

Tienda/catálogo de **productos importados desde Estados Unidos**: artículos originales
y difíciles de encontrar en Chile. La compra se coordina por **WhatsApp** (sin pasarela
de pago). Catálogo, categorías, carrito, promociones y stock gestionados desde un panel
admin con autenticación real (Supabase Auth) y base de datos en la nube (PostgreSQL).

> **Rebrand 2026:** este proyecto antes era solo de melatoninas. Los productos de
> melatonina siguen en el catálogo (categorías "Salud y descanso" y "Kids").
> La versión anterior completa está respaldada en la rama `backup-melatoz-original`.

---

## Cómo volver a la versión anterior (rollback)

```bash
# Ver la versión antigua localmente
git checkout backup-melatoz-original

# Volver al rebrand
git checkout rebrand-imported-products

# Si el rebrand ya se publicó en main y quieres deshacerlo:
git checkout main
git reset --hard backup-melatoz-original
git push --force origin main
```

La rama `backup-melatoz-original` también está en GitHub, así que el respaldo
sobrevive aunque borres la carpeta local.

---

## Arquitectura y seguridad (resumen)

| Componente | Tecnología | Notas de seguridad |
|------------|-----------|--------------------|
| Sitio público | HTML/CSS/JS estático | GitHub Pages / Netlify / Vercel |
| Base de datos | Supabase (PostgreSQL) | Protegida con Row Level Security (RLS) |
| Login admin | Supabase Auth | **No hay contraseñas en el código** |
| Clave en el frontend | `anon` public key | Pública por diseño: sin permisos de escritura sin sesión |

- El visitante anónimo **solo puede leer** productos con `disponible = true`.
- Crear/editar/eliminar **requiere usuario autenticado** (RLS a nivel de base de datos).
- La `service_role` key **nunca** va en el frontend ni en el repo.

---

## Estructura de archivos

```
/
├── index.html          → Página pública (hero, categorías, catálogo, FAQ…)
├── styles.css          → Estilos (tema azul "importados USA")
├── script.js           → Carrito, WhatsApp, filtros, categorías, búsqueda
├── products.js         → Catálogo de RESPALDO + lista CATEGORIES (editable)
├── supabase-config.js  → URL + anon key públicas (seguro exponer)
├── admin.html / admin.js → Panel admin (login + CRUD + categorías)
├── SETUP-SUPABASE.sql  → Setup inicial + MIGRACIÓN del rebrand
├── save-image.mjs      → Utilidad: descargar imagen por URL a assets/products/
└── assets/
    ├── images/         → Imágenes históricas (melatoninas)
    └── products/       → Imágenes de productos nuevos (crear con save-image.mjs)
```

---

## Configurar Supabase

### Si ya tenías el proyecto andando (migración del rebrand)
Ve a **Supabase → SQL Editor** y ejecuta el bloque final de `SETUP-SUPABASE.sql`
(titulado "MIGRACIÓN REBRAND"). Eso agrega las columnas `origen`, `link_referencia`,
`subcategoria`, `notas_admin` y migra la categoría `adultos` → `salud-descanso`.

> Mientras no corras la migración, el sitio funciona igual (el frontend tolera los
> slugs antiguos), pero el admin guardará sin los campos nuevos y te lo avisará.

### Si partes de cero
Ejecuta `SETUP-SUPABASE.sql` completo, crea el usuario admin en
**Authentication → Users** y pega URL + anon key en `supabase-config.js`.

---

## Categorías

Las categorías viven en **`products.js` → `CATEGORIES`**:

```js
const CATEGORIES = [
  { id: "salud-descanso", nombre: "Salud y descanso",  icono: "🌙" },
  { id: "suplementos",    nombre: "Suplementos",       icono: "💊" },
  // …
];
```

**Para agregar una categoría:**
1. Agrega una línea en `CATEGORIES` con `id` (minúsculas-con-guiones), `nombre` e `icono`.
2. Asigna ese `id` como categoría a productos desde el admin (el campo permite escribir categorías nuevas).
3. Listo: el chip de filtro y la card de categoría aparecen solos (solo se muestran categorías con productos).

Si usas en el admin una categoría que no está en `CATEGORIES`, funciona igual:
se muestra con el nombre capitalizado y un ícono genérico 🛍️.

---

## Productos

**Gestión normal: desde `admin.html`** (login → crear/editar/eliminar, precios, promos,
stock, orden por arrastre, filtro por categoría).

Campos por producto: nombre, marca, dosis, cantidad, sabor/variante, descripción,
precio, precio oferta + fechas de promo, stock (con cantidad exacta), etiqueta,
categoría, origen, imagen, link de referencia, destacado, visible, orden.

`products.js` es solo el **respaldo** si Supabase no responde; mantenlo aproximadamente
sincronizado si quieres que el modo offline se vea bien.

---

## Imágenes de productos

### Opción A — Imagen local (recomendado)
1. Descarga la imagen con la utilidad incluida:
   ```bash
   node save-image.mjs "https://ejemplo.com/foto.png" serum-facial-usa
   ```
   Se guarda en `assets/products/serum-facial-usa.png` con nombre limpio.
2. En el admin, usa esa ruta como imagen: `assets/products/serum-facial-usa.png`
3. Guarda la URL original en **Link de referencia** para recordar de dónde vino.
4. Haz commit + push para que la imagen suba al sitio.

### Opción B — URL externa (rápida pero frágil)
Pega la URL directa de la imagen (`https://…/foto.jpg`) en el campo imagen del admin.

**⚠️ Advertencias sobre imágenes externas:**
- Si el sitio de origen borra o mueve la imagen, tu producto queda sin foto
  (se muestra un placeholder automáticamente, pero se ve pobre).
- Algunos sitios bloquean el "hotlinking" y la imagen no cargará.
- Cargar imágenes desde dominios lentos hace tu página más lenta.
- **Derechos:** las fotos de otras tiendas/marcas son material con derechos; úsalas
  solo como referencia temporal y reemplázalas por fotos propias apenas puedas.

### Opción C — Supabase Storage (si quieres todo en la nube)
Supabase incluye Storage con URLs públicas estables. Si el catálogo crece mucho,
crea un bucket `products` en Supabase → Storage, sube ahí las imágenes y usa la
URL pública. Ventaja: no necesitas commit/push por cada imagen.

---

## Publicar

```bash
git add -A && git commit -m "descripción" && git push
```

- La rama `main` es la que publica GitHub Pages.
- El rebrand vive en `rebrand-imported-products`; para publicarlo:
  ```bash
  git checkout main && git merge rebrand-imported-products && git push
  ```

---

## ¿Servidor, Terraform, puerto 22?

**No.** Sitio estático + Supabase gestionado: no hay servidor propio, ni SSH,
ni infraestructura que administrar con Terraform.

---

## Checklist de seguridad antes de publicar

- [ ] RLS activado en la tabla `products` (Supabase → Policies).
- [ ] `supabase-config.js` contiene **solo** la anon key.
- [ ] Usuario admin con contraseña fuerte, no escrita en ningún archivo.
- [ ] `admin.html` con `noindex` (ya incluido).
- [ ] Sin credenciales en el repo.

---

## Créditos

- Diseño y código: generado con Claude Code.
- Fuentes: Google Fonts (Nunito, Playfair Display).
- Marcas y productos pertenecen a sus respectivos dueños.
