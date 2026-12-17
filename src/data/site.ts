// Todo el contenido editable de la web está aquí.
const phone = '51993365158';
const message = 'Hola InversoTech, quiero conversar sobre un proyecto.';

export const site = {
  name: 'InversoTech',
  legalName: 'Inverso Technologies E.I.R.L.',
  ruc: '20615027058',
  city: 'Lurigancho, Lima',
  hours: 'Lunes a viernes, de 9:00 a. m. a 6:00 p. m.',
  email: 'inversotech.pe@gmail.com',
  title: 'InversoTech | Desarrollo de software a medida en Perú',
  description:
    'Software a medida, soporte e-commerce y facturación electrónica para empresas en Perú. Conversemos sobre tu proyecto.',
  phoneDisplay: '993 365 158',
  phoneHref: `tel:+${phone}`,
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
};

export const services: { title: string; text: string; tags: string[]; href?: string }[] = [
  {
    title: 'Software a medida',
    text: 'ERP, sistemas de gestión y aplicaciones web o móviles que siguen la forma real en que trabaja tu empresa.',
    tags: ['ERP', 'Web', 'Móvil'],
  },
  {
    title: 'Soporte e-commerce',
    text: 'Mantenemos y mejoramos tu tienda en línea para que siga vendiendo sin contratiempos.',
    tags: ['WooCommerce', 'Mantenimiento', 'Mejoras'],
  },
  {
    title: 'Facturación electrónica',
    text: 'Una aplicación y servicio para emitir tus comprobantes electrónicos y tenerlos ordenados.',
    tags: ['Facturas', 'Boletas', 'SUNAT'],
    href: '#facturacion',
  },
];

export const steps = [
  { title: 'Entendemos', text: 'Escuchamos el problema y cómo trabajas hoy, antes de hablar de tecnología.' },
  { title: 'Diseñamos', text: 'Ves las pantallas y el alcance antes de que se programe.' },
  { title: 'Construimos', text: 'Entregamos por avances que puedes probar y corregir.' },
  { title: 'Acompañamos', text: 'Publicamos, capacitamos y seguimos contigo después del lanzamiento.' },
];

export const principles = [
  { title: 'Trato directo', text: 'Hablas con quien construye tu producto.' },
  { title: 'Alcance claro', text: 'Sabes qué se hace, cuándo y cuánto cuesta antes de empezar.' },
  { title: 'Pensado para durar', text: 'Código ordenado y documentado, fácil de mantener y de hacer crecer.' },
];

export const instagram = { handle: '@inversotech.pe', url: 'https://www.instagram.com/inversotech.pe/' };

// Para mostrar el logo de un cliente, guarda el archivo en public/clientes/ y añade `logo: '/clientes/archivo.svg'`.
export const clients: { name: string; logo?: string; kind: string; title: string; text: string; tags: string[] }[] = [
  {
    name: 'Inche Perú',
    logo: '/clientes/inche.png',
    kind: 'Soporte e-commerce',
    title: 'Tienda en línea con WooCommerce',
    text: 'Trabajamos con su tienda WooCommerce, el canal de venta en línea de la empresa.',
    tags: ['WooCommerce', 'Tienda en línea'],
  },
  {
    name: 'Aces Perú',
    logo: '/clientes/aces.png',
    kind: 'Software a medida',
    title: 'ERP a medida para la gestión de la imprenta',
    text: 'Un sistema que reúne ventas, compras, pagos y cobros, entre otros procesos del negocio.',
    tags: ['ERP', 'Ventas', 'Compras', 'Pagos y cobros'],
  },
];

export const invoicing = {
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent('Hola InversoTech, quiero información sobre facturación electrónica.')}`,
  features: [
    { title: 'Comprobantes electrónicos', text: 'Facturas, boletas y notas de crédito y débito.' },
    { title: 'XML firmado', text: 'Generamos el XML de cada comprobante y lo firmamos digitalmente.' },
    { title: 'Envío a SUNAT u OSE', text: 'Según lo que corresponda a tu empresa, con el estado de cada envío.' },
    { title: 'Integración', text: 'Se conecta con tu sistema de ventas o funciona como aplicación propia.' },
  ],
};

export const faqs = [
  {
    q: '¿Cómo empiezo?',
    a: 'Creamos tu usuario en la aplicación, configuramos tu certificado digital y tu usuario secundario SOL, y empiezas a emitir.',
  },
  {
    q: '¿Tengo que entregar mi Clave SOL principal?',
    a: 'No. Para enviar los comprobantes se usa un usuario secundario SOL con permisos solo para facturación, que puedes dar de baja cuando quieras.',
  },
  {
    q: '¿Envían los comprobantes a SUNAT o a una OSE?',
    a: 'Según lo que corresponda a tu empresa. Si estás obligado a usar un Operador de Servicios Electrónicos (OSE), enviamos a la OSE; si no, a SUNAT.',
  },
  {
    q: '¿Necesito un certificado digital?',
    a: 'Sí, cada XML se firma con un certificado digital. Te orientamos sobre cómo obtenerlo y configurarlo.',
  },
  {
    q: '¿Se puede integrar con el sistema que ya uso?',
    a: 'Sí. Podemos conectarla con tu sistema de ventas, ERP o tienda en línea. Antes revisamos cómo está construido y te decimos qué se necesita.',
  },
  {
    q: '¿Qué comprobantes puedo emitir?',
    a: 'Facturas, boletas y sus notas de crédito y débito. Si necesitas otro documento, consúltanos.',
  },
  {
    q: '¿Qué recibe mi cliente?',
    a: 'La representación impresa en PDF y el archivo XML del comprobante.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de cuántos comprobantes emites; revisa la página de planes. Las integraciones con otros sistemas se cotizan aparte.',
  },
];

// Precios aprobados. Con `false` vuelve el aviso de borrador y /planes deja de indexarse.
export const plansApproved = true;

export const plans = [
  {
    name: 'Emprende',
    price: 39,
    yearly: 390,
    fit: 'Para negocios que están empezando',
    limits: ['200 comprobantes al mes', '1 usuario', '1 establecimiento', 'Soporte por WhatsApp'],
  },
  {
    name: 'Negocio',
    price: 79,
    yearly: 790,
    featured: true,
    fit: 'Para negocios con ventas diarias',
    limits: ['1,000 comprobantes al mes', '3 usuarios', '2 establecimientos', 'Soporte por WhatsApp'],
  },
  {
    name: 'Empresa',
    price: 149,
    yearly: 1490,
    fit: 'Para mayor volumen y varios locales',
    limits: ['5,000 comprobantes al mes', '10 usuarios', '5 establecimientos', 'Soporte por WhatsApp'],
  },
];

export const planIncludes = [
  'Facturas, boletas y notas de crédito y débito',
  'XML firmado, PDF y envío a SUNAT u OSE',
  'Actualizaciones de la aplicación',
];

export const planBenefits = [
  { title: 'Te configuramos todo', text: 'Certificado digital, usuario secundario SOL y primera emisión, contigo.' },
  { title: 'Te ayudamos a cambiarte', text: '¿Vienes de otro sistema? Te acompañamos en el paso para que sigas vendiendo.' },
  { title: 'Vigilamos los rechazos', text: 'Si un comprobante es rechazado o no se envía, te avisamos antes de que venza el plazo.' },
  { title: 'Respondemos rápido', text: 'Contestamos en un máximo de 2 horas, de lunes a viernes de 9:00 a. m. a 6:00 p. m.' },
];

export const planRules = [
  { title: 'Qué cuenta como comprobante', text: 'Cada factura, boleta, nota de crédito o nota de débito emitida. Reenviar o descargar no cuenta.' },
  { title: 'Si llegas al límite', text: 'No bloqueamos tus ventas. Cada bloque adicional de 500 comprobantes cuesta S/ 20, y te proponemos cambiar de plan si se repite.' },
  { title: 'Saldo no usado', text: 'Los comprobantes incluidos no se acumulan para el mes siguiente.' },
  { title: 'Pago y permanencia', text: 'Pago mensual o anual por adelantado. El plan anual cuesta 10 meses. Puedes cancelar al terminar el periodo pagado.' },
  { title: 'Certificado digital', text: 'No está incluido. Es del cliente y te orientamos para obtenerlo.' },
  { title: 'Integraciones', text: 'Conectar la aplicación con tu sistema, ERP o tienda en línea se cotiza aparte.' },
  { title: 'Tus datos', text: 'Son tuyos. Si cancelas, te entregamos tus XML y PDF.' },
];
