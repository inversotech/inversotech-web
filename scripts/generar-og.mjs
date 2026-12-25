// Genera las imágenes para compartir (1200×630) en public/og/.
// Uso: node scripts/generar-og.mjs   (si cambias textos o el logo)
// Composición centrada y con márgenes amplios: WhatsApp, Facebook y LinkedIn recortan los bordes de forma distinta.
import sharp from 'sharp';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const INK = '#101c45', ACCENT = '#f0521d', MUTED = '#5b6480';
const pages = {
  inicio: { lines: ['Tecnolog<IA>IA</IA> que entiende', 'tu negocio y acelera', 'tus resultados'], sub: 'Software a medida · Tiendas e-commerce · Facturación electrónica' },
  'facturacion-electronica': { lines: ['Facturación electrónica', 'para tu negocio, con', 'acompañamiento'], sub: 'Facturas, boletas y notas · Envío a SUNAT' },
  planes: { lines: ['Planes claros,', 'sin letra chica'], sub: 'Facturación electrónica para tu negocio' },
  'tiendas-woocommerce': { lines: ['Tiendas WooCommerce:', 'las creamos y las', 'mantenemos vendiendo'], sub: 'Creación, soporte y mantenimiento' },
  'software-a-medida': { lines: ['Software a medida que', 'sigue la forma en que', 'trabaja tu empresa'], sub: 'ERP, ventas, compras y cobranzas' },
};

const font = "font-family=\"Helvetica Neue, Helvetica, Arial, sans-serif\"";
const logo = await sharp(readFileSync('public/brand/logo.svg'), { density: 300 }).resize({ width: 440 }).png().toBuffer();
const lh = (await sharp(logo).metadata()).height;
mkdirSync('public/og', { recursive: true });

for (const [slug, p] of Object.entries(pages)) {
  const start = 270 - (p.lines.length === 2 ? 0 : 0);
  const text = p.lines
    .map((l, i) => `<text x="600" y="${start + i * 68}" text-anchor="middle" font-size="56" font-weight="700" fill="${INK}" ${font}>${l.replace('<IA>', `<tspan fill="${ACCENT}">`).replace('</IA>', '</tspan>')}</text>`)
    .join('');
  const subY = start + (p.lines.length - 1) * 68 + 62;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#fff"/>
    <rect x="572" y="${60 + lh + 34}" width="56" height="4" fill="${ACCENT}"/>
    ${text}
    <text x="600" y="${subY}" text-anchor="middle" font-size="26" fill="${MUTED}" ${font}>${p.sub}</text>
    <text x="600" y="585" text-anchor="middle" font-size="24" fill="${MUTED}" ${font}>www.inversotech.pe</text>
  </svg>`;
  const out = await sharp(Buffer.from(svg)).composite([{ input: logo, left: 380, top: 60 }]).png({ compressionLevel: 9 }).toBuffer();
  writeFileSync(`public/og/${slug}.png`, out);
  console.log(slug, out.length);
}
