/**
 * save-image.mjs — Descarga una imagen a assets/products/
 *
 * Uso:
 *   node save-image.mjs <url-de-la-imagen> <nombre-limpio>
 *
 * Ejemplo:
 *   node save-image.mjs "https://ejemplo.com/foto.png" serum-facial-usa
 *   → guarda assets/products/serum-facial-usa.png
 *
 * Luego en el admin usa como imagen:
 *   assets/products/serum-facial-usa.png
 *
 * Notas:
 * - Solo descarga la URL que TÚ proporcionas (nada de scraping).
 * - Respeta los derechos de las imágenes: usa fotos propias o con
 *   permiso; las de tiendas ajenas son solo referencia temporal.
 * - El nombre se limpia automáticamente (minúsculas, guiones).
 */

import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'assets', 'products');

const [url, rawName] = process.argv.slice(2);

if (!url || !rawName) {
  console.log('\nUso: node save-image.mjs <url-de-la-imagen> <nombre-limpio>\n');
  console.log('Ejemplo: node save-image.mjs "https://ejemplo.com/foto.png" serum-facial-usa\n');
  process.exit(1);
}

const EXT_BY_TYPE = {
  'image/png':  '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif':  '.gif',
};

const name = rawName
  .toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g, '')  // sin tildes
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

try {
  console.log(`\nDescargando: ${url}`);
  const res = await fetch(url, { redirect: 'follow' });

  if (!res.ok) {
    console.error(`✗ Error HTTP ${res.status} — revisa que la URL sea accesible.`);
    process.exit(1);
  }

  const type = (res.headers.get('content-type') || '').split(';')[0].trim();
  const ext  = EXT_BY_TYPE[type];

  if (!ext) {
    console.error(`✗ La URL no es una imagen (content-type: ${type || 'desconocido'}).`);
    console.error('  Asegúrate de copiar la URL directa de la imagen (click derecho → Copiar dirección de la imagen).');
    process.exit(1);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  const MAX_MB = 15;
  if (buf.length > MAX_MB * 1024 * 1024) {
    console.error(`✗ Imagen demasiado grande (${(buf.length / 1048576).toFixed(1)}MB > ${MAX_MB}MB).`);
    process.exit(1);
  }

  await mkdir(DIR, { recursive: true });
  const file = join(DIR, name + ext);
  await writeFile(file, buf);

  console.log(`✓ Guardada: assets/products/${name}${ext}  (${(buf.length / 1024).toFixed(0)}KB)`);
  console.log(`\nEn el admin, usa como imagen:\n  assets/products/${name}${ext}`);
  console.log(`\nY guarda la URL original en "Link de referencia" para recordar de dónde vino.\n`);
} catch (err) {
  console.error(`✗ No se pudo descargar: ${err.message}`);
  process.exit(1);
}
