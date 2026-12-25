// Todo el contenido editable de la web está aquí.
const phone = '51993365158';
const message = 'Hola InversoTech, quiero conversar sobre un proyecto.';

export const site = {
  name: 'InversoTech',
  legalName: 'Inverso Technologies E.I.R.L.',
  ruc: '20615027058',
  city: 'Lurigancho, Lima',
  hours: 'Lunes a viernes, de 9:00 a. m. a 6:00 p. m.',
  email: 'contacto@inversotech.pe',
  title: 'InversoTech | Desarrollo de software a medida en Perú',
  description:
    'Software a medida, tiendas e-commerce y facturación electrónica para empresas en Perú. Conversemos sobre tu proyecto.',
  phoneDisplay: '993 365 158',
  phoneHref: `tel:+${phone}`,
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
};

export const services: { title: string; text: string; tags: string[]; href?: string }[] = [
  {
    title: 'Software a medida',
    text: 'ERP, sistemas de gestión y aplicaciones web o móviles que siguen la forma real en que trabaja tu empresa.',
    tags: ['ERP', 'Web', 'Móvil'],
    href: '/software-a-medida/',
  },
  {
    title: 'Tiendas e-commerce',
    text: 'Creamos tu tienda en línea, la mantenemos y te damos soporte para que siga vendiendo.',
    tags: ['WooCommerce', 'Creación', 'Soporte'],
    href: '/tiendas-woocommerce/',
  },
  {
    title: 'Facturación electrónica',
    text: 'Una aplicación y servicio para emitir tus comprobantes electrónicos y tenerlos ordenados.',
    tags: ['Facturas', 'Boletas', 'SUNAT'],
    href: '/facturacion-electronica/',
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

export const appShots = {
  comprobantes: { src: '/app/comprobantes.webp', width: 1600, height: 941, alt: 'Lista de comprobantes de la aplicación de facturación con su estado de cobro y de envío a SUNAT' },
};

export const invoicing = {
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent('Hola InversoTech, quiero información sobre facturación electrónica.')}`,
  features: [
    { title: 'Clientes automáticos', text: 'Escribes el RUC o el DNI y se completan los datos del cliente.' },
    { title: 'Comprobantes electrónicos', text: 'Facturas, boletas y notas de crédito y débito.' },
    { title: 'XML firmado', text: 'Generamos el XML de cada comprobante y lo firmamos digitalmente.' },
    { title: 'Envío a SUNAT', text: 'Enviamos cada comprobante a SUNAT y ves el estado de cada envío.' },
    { title: 'Integración', text: 'Se conecta con tu sistema de ventas o funciona como aplicación propia.' },
  ],
  // Lo que la aplicación hace hoy, agrupado por momento de uso. Cada grupo lleva una captura real (datos de demostración).
  groups: [
    {
      id: 'emite',
      title: 'Emite',
      lead: 'Factura, boleta o nota de venta desde una sola pantalla, con los datos del cliente completados por ti en segundos.',
      shot: { src: '/app/comprobante.webp', width: 1600, height: 1229, alt: 'Detalle de una factura aceptada por SUNAT, con sus productos, totales, cobro y envío al cliente' },
      items: [
        { title: 'Clientes en segundos', text: 'Escribes el RUC o el DNI y se completan solos el nombre o razón social y la dirección. ¿Cliente nuevo? Lo creas sin salir de la venta.' },
        { title: 'XML firmado y envío a SUNAT', text: 'Generamos el XML de cada comprobante, lo firmamos y lo enviamos a SUNAT. Ves el estado de cada envío.' },
        { title: 'Factura, boleta y nota de venta', text: 'Cambias de un documento a otro sin volver al menú, y conviertes una nota de venta en boleta o factura con un clic.' },
        { title: 'Notas de crédito y débito', text: 'Corriges, anulas o ajustas con los motivos que pide SUNAT; la aplicación calcula los saldos.' },
        { title: 'Soles y dólares', text: 'Emites en ambas monedas con el tipo de cambio cargado automáticamente.' },
        { title: 'Tu cliente lo recibe solo', text: 'PDF con QR y XML por correo cuando SUNAT acepta el comprobante (si lo activas), y un enlace para que lo consulte.' },
      ],
    },
    {
      id: 'cobra',
      title: 'Cobra',
      lead: 'Sabes qué te deben, quién está vencido y cuándo vence lo próximo, sin llevar otra hoja de cálculo.',
      shot: { src: '/app/cobranza.webp', width: 1600, height: 941, alt: 'Pantalla Por cobrar con el total pendiente, lo vencido y cada comprobante con su vencimiento' },
      items: [
        { title: 'Cobranza ordenada', text: 'Lista por comprobante o por cliente, con vencidos y por vencer. Recibes el aviso diario de cuentas vencidas.' },
        { title: 'Cobros completos o parciales', text: 'Registras cada cobro con su medio de pago y el saldo se actualiza solo.' },
        { title: 'Venta al crédito y detracción', text: 'Cuotas con vencimientos, cálculo de la detracción y el texto que exige SUNAT, ya incluidos.' },
      ],
    },
    {
      id: 'controla',
      title: 'Controla',
      lead: 'Al abrir la aplicación ves qué emitiste, qué aceptó SUNAT y qué necesita tu atención.',
      shot: { src: '/app/inicio.webp', width: 1600, height: 979, alt: 'Inicio de la aplicación con comprobantes emitidos, aceptación de SUNAT, ventas y gráfico por día' },
      items: [
        { title: 'Te avisamos si algo falla', text: 'Si SUNAT rechaza un comprobante o no se envía, te avisamos a tiempo para corregirlo.' },
        { title: 'Panel de ventas', text: 'Ventas del día y del periodo, comprobantes pendientes y tus mejores clientes.' },
        { title: 'Tu equipo, con permisos', text: 'Varios usuarios y establecimientos; cada persona ve y hace solo lo que le corresponde.' },
        { title: 'Cámbiate sin empezar de cero', text: 'Importa tus clientes y productos desde Excel y exporta tu registro de ventas cuando lo necesites.' },
        { title: 'Guía paso a paso', text: 'Dentro de la aplicación: cómo sacar tu certificado, crear tu usuario SOL y emitir tu primer comprobante.' },
        { title: 'Respaldo diario', text: 'Copias cifradas de tu información, guardadas fuera del servidor.' },
      ],
    },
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
    q: '¿A dónde se envían los comprobantes?',
    a: 'A SUNAT. En la aplicación ves el estado de cada envío y te avisamos si un comprobante es rechazado o no se envía.',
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
    price: 59,
    yearly: 590,
    fit: 'Para negocios que están empezando',
    limits: ['200 comprobantes al mes', '1 usuario', '1 establecimiento', 'Soporte por WhatsApp'],
  },
  {
    name: 'Negocio',
    price: 109,
    yearly: 1090,
    featured: true,
    fit: 'Para negocios con ventas diarias',
    limits: ['1,000 comprobantes al mes', '3 usuarios', '2 establecimientos', 'Soporte por WhatsApp'],
  },
  {
    name: 'Empresa',
    price: 199,
    yearly: 1990,
    fit: 'Para mayor volumen y varios locales',
    limits: ['5,000 comprobantes al mes', '10 usuarios', '5 establecimientos', 'Soporte por WhatsApp'],
  },
];

export const planIncludes = [
  'Facturas, boletas y notas de crédito y débito',
  'XML firmado, PDF y envío a SUNAT',
  'Notas de venta ilimitadas, sin costo adicional',
  'Puesta en marcha incluida: certificado, usuario SOL y primera emisión',
  'Actualizaciones de la aplicación',
];

export const planBenefits = [
  { title: 'Te configuramos todo', text: 'Certificado digital, usuario secundario SOL y primera emisión, contigo.' },
  { title: 'Te ayudamos a cambiarte', text: '¿Vienes de otro sistema? Te acompañamos en el paso para que sigas vendiendo.' },
  { title: 'Vigilamos los rechazos', text: 'Si un comprobante es rechazado o no se envía, te avisamos antes de que venza el plazo.' },
  { title: 'Respondemos rápido', text: 'Contestamos en un máximo de 2 horas, de lunes a viernes de 9:00 a. m. a 6:00 p. m.' },
];

export const planRules = [
  { title: 'Qué cuenta como comprobante', text: 'Cada factura, boleta, nota de crédito o nota de débito emitida. Reenviar o descargar no cuenta, ni tampoco los comprobantes rechazados por SUNAT.' },
  { title: 'Notas de venta', text: 'Son ilimitadas y no cuestan ni cuentan en tu plan. Son documentos internos (por ejemplo, para cotizar o vender sin comprobante): no se envían a SUNAT ni reemplazan a una boleta o factura.' },
  { title: 'Si llegas al límite', text: 'No bloqueamos tus ventas. Cada bloque adicional de 500 comprobantes cuesta S/ 20, y te proponemos cambiar de plan si se repite.' },
  { title: 'Saldo no usado', text: 'Los comprobantes incluidos no se acumulan para el mes siguiente.' },
  { title: 'Pago y permanencia', text: 'Pago mensual o anual por adelantado. El plan anual cuesta 10 meses: pagas 10 y usas 12. Puedes cancelar al terminar el periodo pagado.' },
  { title: 'Certificado digital', text: 'No está incluido. Es del cliente y te orientamos para obtenerlo.' },
  { title: 'Integraciones', text: 'Conectar la aplicación con tu sistema, ERP o tienda en línea se cotiza aparte.' },
  { title: 'Tus datos', text: 'Son tuyos. Si cancelas, te entregamos tus XML y PDF.' },
];

// Páginas de servicio (una por búsqueda que queremos ganar en Google)
export const servicePages = {
  facturacion: {
    title: 'Facturación electrónica para pymes en Perú | InversoTech',
    description:
      'Aplicación de facturación electrónica para negocios en Perú: facturas, boletas y notas con XML firmado y envío a SUNAT. Planes desde S/ 59 al mes.',
    service: 'Facturación electrónica',
    eyebrow: 'Facturación electrónica · Perú',
    h1: 'Facturación electrónica para tu negocio, con acompañamiento',
    lead: 'Te damos la aplicación, creamos tu usuario y te ayudamos hasta que emitas tu primer comprobante.',
  },
  woocommerce: {
    title: 'Tiendas WooCommerce en Perú: creación y soporte | InversoTech',
    description:
      'Creamos tiendas en línea con WooCommerce en Perú y damos soporte y mantenimiento: corrección de errores, velocidad y mejoras.',
    service: 'Creación, soporte y mantenimiento de tiendas WooCommerce',
    eyebrow: 'E-commerce · Perú',
    h1: 'Tiendas WooCommerce: las creamos y las mantenemos vendiendo',
    lead: 'Construimos tu tienda en línea desde cero o cuidamos la que ya tienes.',
    heading: 'En qué te ayudamos',
    items: [
      { title: 'Creación de tiendas', text: 'Armamos tu tienda WooCommerce con tu catálogo, carrito y medios de pago.' },
      { title: 'Mantenimiento', text: 'Actualizaciones de WordPress, WooCommerce y complementos, con respaldo previo.' },
      { title: 'Soporte', text: 'Revisamos fallas en el catálogo, el carrito o el pago y las resolvemos.' },
      { title: 'Mejoras', text: 'Velocidad, nuevas funciones, campañas y ajustes en la experiencia de compra.' },
    ],
    faqs: [
      { q: '¿Crean tiendas desde cero?', a: 'Sí. Definimos contigo el catálogo, los medios de pago y los envíos antes de construirla. Se cotiza según el alcance.' },
      { q: '¿Tienen que rehacer mi tienda actual?', a: 'No necesariamente. Primero revisamos la tienda actual y te decimos qué conviene mantener y qué cambiar.' },
      { q: '¿Pueden conectar mi tienda con la facturación?', a: 'Sí, se puede integrar con nuestra facturación electrónica. La integración se cotiza aparte.' },
      { q: '¿Cuánto cuesta?', a: 'Depende de si es una tienda nueva o una existente y de lo que necesites. Escríbenos y preparamos una cotización.' },
    ],
    client: 'Inche Perú',
    ask: 'Hola InversoTech, quiero información sobre tiendas WooCommerce.',
    cta: 'Cuéntanos sobre tu tienda',
  },
  software: {
    title: 'Desarrollo de software a medida en Lima, Perú | InversoTech',
    description:
      'Desarrollo de software a medida en Lima: ERP, sistemas de ventas, compras y cobranzas, y aplicaciones web y móviles para empresas en Perú.',
    service: 'Desarrollo de software a medida',
    eyebrow: 'Software a medida · Lima, Perú',
    h1: 'Software a medida que sigue la forma en que trabaja tu empresa',
    lead: 'Cuando una herramienta genérica te obliga a trabajar a su manera, construimos la tuya.',
    heading: 'Qué podemos construir',
    items: [
      { title: 'ERP y gestión', text: 'Ventas, compras, pagos, cobros e inventario en un solo sistema.' },
      { title: 'Aplicaciones web', text: 'Paneles, portales y sistemas internos que se usan desde el navegador.' },
      { title: 'Aplicaciones móviles', text: 'Apps para tu equipo o tus clientes, hechas con Flutter.' },
      { title: 'Integraciones', text: 'Conexión entre tus sistemas, tu tienda en línea y la facturación electrónica.' },
    ],
    faqs: [
      { q: '¿Cuánto cuesta un sistema a medida?', a: 'Depende del alcance. Primero entendemos el problema y te presentamos qué se hará y cuánto cuesta antes de empezar.' },
      { q: '¿Con qué tecnologías trabajan?', a: 'PHP y Laravel, Angular, Flutter, PostgreSQL y MariaDB, entre otras.' },
      { q: '¿Qué pasa después de entregarlo?', a: 'Publicamos, capacitamos y seguimos contigo para mantenerlo y mejorarlo.' },
    ],
    client: 'Aces Perú',
    ask: 'Hola InversoTech, quiero conversar sobre un sistema a medida.',
    cta: 'Cuéntanos qué necesitas',
  },
};

export const waLink = (text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
