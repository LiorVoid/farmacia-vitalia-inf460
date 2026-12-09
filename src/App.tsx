import { FormEvent, useEffect, useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Facebook,
  Globe2,
  HeartPulse,
  Instagram,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Palette,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  Type,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Language = 'es' | 'en';
type Page = 'inicio' | 'productos' | 'servicios' | 'galeria' | 'contacto';
type Theme = 'coast' | 'garden' | 'sunrise';
type FontChoice = 'modern' | 'editorial' | 'humanist';
type TextSize = 'small' | 'medium' | 'normal' | 'large' | 'xlarge';
type Localized = { es: string; en: string };

type Product = {
  name: Localized;
  category: Localized;
  description: Localized;
  price: string;
  image: string;
  featured?: boolean;
};

type Service = {
  title: Localized;
  description: Localized;
  icon: LucideIcon;
};

type GalleryItem = {
  title: Localized;
  detail: Localized;
  image: string;
  tag: Localized;
};

type ApiRecord = {
  openfda?: {
    brand_name?: string[];
    generic_name?: string[];
  };
  purpose?: string[];
  warnings?: string[];
};

const photos = {
  pharmacy: 'https://images.pexels.com/photos/8657368/pexels-photo-8657368.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pharmacist: 'https://images.pexels.com/photos/8657300/pexels-photo-8657300.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  oils: 'https://images.pexels.com/photos/8657378/pexels-photo-8657378.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  wellness: 'https://images.pexels.com/photos/7526067/pexels-photo-7526067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cosmetics: 'https://images.pexels.com/photos/27544682/pexels-photo-27544682.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const labels: Record<Language, Record<string, string>> = {
  es: {
    home: 'Inicio',
    products: 'Productos',
    services: 'Servicios',
    gallery: 'Galería',
    contact: 'Contacto',
    font: 'Tipografía',
    palette: 'Paleta',
    size: 'Tamaño',
    small: 'Pequeño',
    medium: 'Medio',
    normal: 'Normal',
    large: 'Grande',
    xlarge: 'Extragrande',
    modern: 'Moderna',
    editorial: 'Editorial',
    humanist: 'Humanista',
    coast: 'Costa',
    garden: 'Jardín',
    sunrise: 'Amanecer',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Cambiar idioma',
    heroEyebrow: 'Cuidado cercano, todos los días',
    heroTitle: 'Bienestar que se siente en casa.',
    heroText: 'En Vitalia encuentras orientación confiable, productos seleccionados y un equipo que te acompaña con calidez.',
    viewProducts: 'Ver productos',
    visitUs: 'Visítanos',
    trusted: 'Tu farmacia de confianza',
    trustedText: 'Un espacio pensado para cuidar lo importante: tu salud, tu tiempo y la tranquilidad de tu familia.',
    prescription: 'Orientación responsable',
    prescriptionText: 'Te ayudamos a entender tus opciones con información clara y atención humana.',
    everyday: 'Para tu día a día',
    everydayText: 'Selección de bienestar, cuidado personal y medicamentos esenciales en un solo lugar.',
    fresh: 'Siempre cerca',
    freshText: 'Horarios amplios y canales simples para que recibir cuidado sea fácil.',
    explore: 'Explora Vitalia',
    exploreText: 'Conoce nuestros productos, servicios y la forma en que trabajamos para acompañarte mejor.',
    seeServices: 'Conocer servicios',
    featured: 'Selección Vitalia',
    featuredText: 'Soluciones pensadas para tus rutinas de cuidado.',
    categories: 'Categorías',
    all: 'Todos',
    pain: 'Alivio',
    wellness: 'Bienestar',
    personalCare: 'Cuidado personal',
    baby: 'Bebé y familia',
    examplePrice: 'Precio de ejemplo',
    apiTitle: 'Información de salud, con fuente',
    apiText: 'Consultamos una fuente pública para mostrar referencias generales sobre etiquetas de medicamentos. Esta información no reemplaza la orientación profesional.',
    apiSource: 'Fuente: OpenFDA · Drug Label API',
    apiLoading: 'Consultando información pública…',
    apiError: 'No pudimos cargar la información ahora. Intenta nuevamente más tarde.',
    apiEmpty: 'No encontramos resultados disponibles.',
    purpose: 'Uso general indicado',
    warning: 'Advertencia',
    servicesTitle: 'Servicios que simplifican tu cuidado',
    servicesIntro: 'Atención práctica y cercana para acompañarte antes, durante y después de tu compra.',
    serviceAdvice: 'Orientación farmacéutica',
    serviceAdviceText: 'Resuelve dudas generales sobre el uso indicado en el envase y las recomendaciones del fabricante.',
    serviceOrders: 'Pedidos para retirar',
    serviceOrdersText: 'Coordina tus productos con anticipación y retíralos en nuestra farmacia sin esperas innecesarias.',
    serviceDelivery: 'Despacho en la ciudad',
    serviceDeliveryText: 'Recibe tus productos de cuidado en zonas cercanas, sujeto a disponibilidad y horarios.',
    serviceWellness: 'Cuidado preventivo',
    serviceWellnessText: 'Encuentra opciones para higiene, descanso, protección solar y bienestar cotidiano.',
    hours: 'Horarios de atención',
    hoursWeek: 'Lunes a viernes',
    hoursWeekTime: '08:00 — 20:30',
    hoursSaturday: 'Sábados',
    hoursSaturdayTime: '09:00 — 18:00',
    hoursSunday: 'Domingos',
    hoursSundayTime: '09:30 — 14:00',
    galleryTitle: 'Un lugar para cuidarte',
    galleryIntro: 'Descubre nuestro espacio y una selección de productos elegidos para acompañar tus rutinas.',
    contactTitle: 'Hablemos de tu bienestar',
    contactIntro: 'Envíanos tu consulta y te responderemos con la orientación que necesitas.',
    contactInfo: 'Información de contacto',
    address: 'Av. Providencia 1450, Santiago',
    phone: '+56 2 2345 6789',
    email: 'hola@farmaciavitalia.cl',
    mapTitle: 'Encuéntranos en Santiago',
    mapText: 'Estamos en el corazón de Providencia, cerca de transporte público y servicios de la comunidad.',
    name: 'Nombre completo',
    emailLabel: 'Correo electrónico',
    phoneLabel: 'Teléfono (opcional)',
    message: '¿En qué podemos ayudarte?',
    send: 'Enviar consulta',
    sending: 'Enviando…',
    required: 'Completa los campos requeridos.',
    success: 'Tu consulta fue enviada. Gracias por escribirnos.',
    formError: 'No pudimos enviar tu consulta. Intenta nuevamente.',
    noConfig: 'El formulario estará disponible cuando se conecte la base de datos.',
    mapOpen: 'Abrir mapa',
    disclaimer: 'La información publicada es general y no sustituye la evaluación de un profesional de la salud.',
    footerTagline: 'Cuidado confiable para cada etapa de tu vida.',
    rights: 'Farmacia Vitalia · Proyecto académico INF460',
    backTop: 'Volver arriba',
    learnMore: 'Saber más',
    productsCount: 'productos destacados',
    availability: 'Disponible en tienda',
  },
  en: {
    home: 'Home',
    products: 'Products',
    services: 'Services',
    gallery: 'Gallery',
    contact: 'Contact',
    font: 'Typeface',
    palette: 'Palette',
    size: 'Text size',
    small: 'Small',
    medium: 'Medium',
    normal: 'Normal',
    large: 'Large',
    xlarge: 'Extra large',
    modern: 'Modern',
    editorial: 'Editorial',
    humanist: 'Humanist',
    coast: 'Coast',
    garden: 'Garden',
    sunrise: 'Sunrise',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Change language',
    heroEyebrow: 'Thoughtful care, every day',
    heroTitle: 'Wellbeing that feels like home.',
    heroText: 'At Vitalia you will find trusted guidance, selected products and a team that cares for you with warmth.',
    viewProducts: 'View products',
    visitUs: 'Visit us',
    trusted: 'Your trusted pharmacy',
    trustedText: 'A space designed to care for what matters: your health, your time and your family’s peace of mind.',
    prescription: 'Responsible guidance',
    prescriptionText: 'We help you understand your options with clear information and human attention.',
    everyday: 'For every day',
    everydayText: 'Wellbeing, personal care and essential medicines selected in one place.',
    fresh: 'Always close',
    freshText: 'Extended hours and simple channels make care easy to access.',
    explore: 'Explore Vitalia',
    exploreText: 'Discover our products, services and the way we work to support you better.',
    seeServices: 'Explore services',
    featured: 'Vitalia selection',
    featuredText: 'Thoughtful solutions for your everyday care routines.',
    categories: 'Categories',
    all: 'All',
    pain: 'Relief',
    wellness: 'Wellbeing',
    personalCare: 'Personal care',
    baby: 'Baby & family',
    examplePrice: 'Example price',
    apiTitle: 'Health information, with a source',
    apiText: 'We consult a public source to show general references from medicine labels. This information does not replace professional guidance.',
    apiSource: 'Source: OpenFDA · Drug Label API',
    apiLoading: 'Checking public information…',
    apiError: 'We could not load the information right now. Please try again later.',
    apiEmpty: 'No results are currently available.',
    purpose: 'General indicated use',
    warning: 'Warning',
    servicesTitle: 'Services that make care simpler',
    servicesIntro: 'Practical, personal attention to support you before, during and after your purchase.',
    serviceAdvice: 'Pharmacy guidance',
    serviceAdviceText: 'Get general help understanding the use indicated on the package and manufacturer guidance.',
    serviceOrders: 'Order for pickup',
    serviceOrdersText: 'Arrange your products ahead of time and pick them up without unnecessary waits.',
    serviceDelivery: 'City delivery',
    serviceDeliveryText: 'Receive care products in nearby areas, subject to availability and opening hours.',
    serviceWellness: 'Preventive care',
    serviceWellnessText: 'Find options for hygiene, sleep, sun protection and everyday wellbeing.',
    hours: 'Opening hours',
    hoursWeek: 'Monday to Friday',
    hoursWeekTime: '08:00 — 20:30',
    hoursSaturday: 'Saturday',
    hoursSaturdayTime: '09:00 — 18:00',
    hoursSunday: 'Sunday',
    hoursSundayTime: '09:30 — 14:00',
    galleryTitle: 'A place to care for yourself',
    galleryIntro: 'Discover our space and a selection of products chosen to support your routines.',
    contactTitle: 'Let’s talk about your wellbeing',
    contactIntro: 'Send us your question and we will reply with the guidance you need.',
    contactInfo: 'Contact information',
    address: '1450 Providencia Ave, Santiago',
    phone: '+56 2 2345 6789',
    email: 'hello@farmaciavitalia.cl',
    mapTitle: 'Find us in Santiago',
    mapText: 'We are in the heart of Providencia, close to public transport and community services.',
    name: 'Full name',
    emailLabel: 'Email address',
    phoneLabel: 'Phone (optional)',
    message: 'How can we help?',
    send: 'Send message',
    sending: 'Sending…',
    required: 'Please complete the required fields.',
    success: 'Your message was sent. Thank you for reaching out.',
    formError: 'We could not send your message. Please try again.',
    noConfig: 'The form will be available once the database is connected.',
    mapOpen: 'Open map',
    disclaimer: 'Published information is general and does not replace a professional health assessment.',
    footerTagline: 'Trusted care for every stage of life.',
    rights: 'Farmacia Vitalia · INF460 academic project',
    backTop: 'Back to top',
    learnMore: 'Learn more',
    productsCount: 'featured products',
    availability: 'Available in store',
  },
};

const products: Product[] = [
  {
    name: { es: 'Paracetamol 500 mg', en: 'Paracetamol 500 mg' },
    category: { es: 'Alivio', en: 'Relief' },
    description: { es: 'Presentación de 20 comprimidos para el alivio general indicado en el envase.', en: '20-tablet pack for general relief as indicated on the package.' },
    price: '$3.990',
    image: photos.wellness,
    featured: true,
  },
  {
    name: { es: 'Complejo vitamínico diario', en: 'Daily vitamin complex' },
    category: { es: 'Bienestar', en: 'Wellbeing' },
    description: { es: 'Fórmula de vitaminas para complementar una rutina equilibrada.', en: 'Vitamin formula to complement a balanced routine.' },
    price: '$8.490',
    image: photos.oils,
    featured: true,
  },
  {
    name: { es: 'Protector solar SPF 50+', en: 'SPF 50+ sunscreen' },
    category: { es: 'Cuidado personal', en: 'Personal care' },
    description: { es: 'Protección facial de textura ligera para uso diario.', en: 'Lightweight facial protection for everyday use.' },
    price: '$11.990',
    image: photos.cosmetics,
    featured: true,
  },
  {
    name: { es: 'Crema hidratante familiar', en: 'Family moisturizing cream' },
    category: { es: 'Cuidado personal', en: 'Personal care' },
    description: { es: 'Cuidado suave para manos y cuerpo, ideal para toda la familia.', en: 'Gentle hand and body care for the whole family.' },
    price: '$6.990',
    image: photos.cosmetics,
  },
  {
    name: { es: 'Termómetro digital', en: 'Digital thermometer' },
    category: { es: 'Bebé y familia', en: 'Baby & family' },
    description: { es: 'Lectura rápida y pantalla fácil de ver para el hogar.', en: 'Fast reading and easy-to-see display for the home.' },
    price: '$7.990',
    image: photos.pharmacy,
  },
  {
    name: { es: 'Gel de manos 70%', en: '70% hand gel' },
    category: { es: 'Bebé y familia', en: 'Baby & family' },
    description: { es: 'Formato práctico para llevar y mantener tus manos limpias.', en: 'Practical format to carry and keep your hands clean.' },
    price: '$2.490',
    image: photos.pharmacist,
  },
];

const services: Service[] = [
  { title: { es: 'Orientación farmacéutica', en: 'Pharmacy guidance' }, description: { es: 'Resuelve dudas generales sobre el uso indicado en el envase y las recomendaciones del fabricante.', en: 'Get general help understanding package directions and manufacturer guidance.' }, icon: Stethoscope },
  { title: { es: 'Pedidos para retirar', en: 'Order for pickup' }, description: { es: 'Coordina tus productos con anticipación y retíralos en nuestra farmacia.', en: 'Arrange your products ahead of time and pick them up at our pharmacy.' }, icon: PackageCheck },
  { title: { es: 'Despacho en la ciudad', en: 'City delivery' }, description: { es: 'Recibe tus productos de cuidado en zonas cercanas, sujeto a disponibilidad.', en: 'Receive care products in nearby areas, subject to availability.' }, icon: Truck },
  { title: { es: 'Cuidado preventivo', en: 'Preventive care' }, description: { es: 'Encuentra opciones para higiene, descanso, protección solar y bienestar cotidiano.', en: 'Find options for hygiene, sleep, sun protection and everyday wellbeing.' }, icon: ShieldCheck },
];

const galleryItems: GalleryItem[] = [
  { title: { es: 'Atención cercana', en: 'Personal attention' }, detail: { es: 'Un espacio luminoso donde cada consulta recibe tiempo y cuidado.', en: 'A bright space where every question receives time and care.' }, image: photos.pharmacy, tag: { es: 'Nuestra farmacia', en: 'Our pharmacy' } },
  { title: { es: 'Equipo preparado', en: 'A prepared team' }, detail: { es: 'Personas listas para orientarte con claridad y amabilidad.', en: 'People ready to guide you with clarity and warmth.' }, image: photos.pharmacist, tag: { es: 'El equipo', en: 'The team' } },
  { title: { es: 'Bienestar natural', en: 'Natural wellbeing' }, detail: { es: 'Alternativas de cuidado personal para sumar a tus rutinas.', en: 'Personal care alternatives to add to your routines.' }, image: photos.oils, tag: { es: 'Bienestar', en: 'Wellbeing' } },
  { title: { es: 'Selección esencial', en: 'Essential selection' }, detail: { es: 'Productos cotidianos elegidos por su utilidad y calidad.', en: 'Everyday products chosen for usefulness and quality.' }, image: photos.wellness, tag: { es: 'Productos', en: 'Products' } },
  { title: { es: 'Cuidado de la piel', en: 'Skin care' }, detail: { es: 'Protección e hidratación para acompañar cada estación.', en: 'Protection and hydration for every season.' }, image: photos.cosmetics, tag: { es: 'Cuidado personal', en: 'Personal care' } },
];

const navItems: { page: Page; label: string }[] = [
  { page: 'inicio', label: 'home' },
  { page: 'productos', label: 'products' },
  { page: 'servicios', label: 'services' },
  { page: 'galeria', label: 'gallery' },
  { page: 'contacto', label: 'contact' },
];

const getLocalized = (value: Localized, language: Language): string => value[language];

function parsePage(hash: string): Page {
  const page = hash.replace('#', '') as Page;
  return navItems.some((item) => item.page === page) ? page : 'inicio';
}

function Header({ page, language, theme, font, textSize, onNavigate, onLanguageChange, onThemeChange, onFontChange, onTextSizeChange }: {
  page: Page;
  language: Language;
  theme: Theme;
  font: FontChoice;
  textSize: TextSize;
  onNavigate: (nextPage: Page) => void;
  onLanguageChange: (next: Language) => void;
  onThemeChange: (next: Theme) => void;
  onFontChange: (next: FontChoice) => void;
  onTextSizeChange: (next: TextSize) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const l = (key: string): string => labels[language][key] ?? key;

  const navigate = (nextPage: Page): void => {
    setMobileOpen(false);
    onNavigate(nextPage);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={() => navigate('inicio')} aria-label="Farmacia Vitalia">
          <span className="brand-mark"><HeartPulse size={22} strokeWidth={2.5} /></span>
          <span className="brand-copy"><strong>VITALIA</strong><small>FARMACIA &amp; BIENESTAR</small></span>
        </button>

        <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item.page} className={page === item.page ? 'nav-link active' : 'nav-link'} onClick={() => navigate(item.page)} aria-current={page === item.page ? 'page' : undefined}>
              {l(item.label)}
            </button>
          ))}
          <button className="nav-cta" onClick={() => navigate('contacto')}><span>{l('visitUs')}</span><ArrowRight size={16} /></button>
        </nav>

        <div className="header-actions">
          <div className="header-select language-select">
            <Globe2 size={16} aria-hidden="true" />
            <label className="sr-only" htmlFor="language-select">{l('language')}</label>
            <select id="language-select" value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} aria-label={l('language')}>
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
          </div>
          <button className="mobile-menu-button" onClick={() => setMobileOpen((isOpen) => !isOpen)} aria-label={mobileOpen ? l('closeMenu') : l('openMenu')} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div className="settings-bar">
        <div className="settings-inner">
          <div className="setting-control"><Type size={15} aria-hidden="true" /><label htmlFor="font-select">{l('font')}</label><select id="font-select" value={font} onChange={(event) => onFontChange(event.target.value as FontChoice)}><option value="modern">{l('modern')}</option><option value="editorial">{l('editorial')}</option><option value="humanist">{l('humanist')}</option></select><ChevronDown size={13} aria-hidden="true" /></div>
          <div className="setting-control"><Palette size={15} aria-hidden="true" /><label htmlFor="theme-select">{l('palette')}</label><select id="theme-select" value={theme} onChange={(event) => onThemeChange(event.target.value as Theme)}><option value="coast">{l('coast')}</option><option value="garden">{l('garden')}</option><option value="sunrise">{l('sunrise')}</option></select><ChevronDown size={13} aria-hidden="true" /></div>
          <div className="setting-control"><Type size={15} aria-hidden="true" /><label htmlFor="size-select">{l('size')}</label><select id="size-select" value={textSize} onChange={(event) => onTextSizeChange(event.target.value as TextSize)}><option value="small">{l('small')}</option><option value="medium">{l('medium')}</option><option value="normal">{l('normal')}</option><option value="large">{l('large')}</option><option value="xlarge">{l('xlarge')}</option></select><ChevronDown size={13} aria-hidden="true" /></div>
        </div>
      </div>
    </header>
  );
}

function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="section-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
}

function HomePage({ language, onNavigate }: { language: Language; onNavigate: (page: Page) => void }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return (
    <main>
      <section className="hero-section">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="page-shell hero-content">
          <span className="eyebrow light"><Sparkles size={15} /> {l('heroEyebrow')}</span>
          <h1>{l('heroTitle')}</h1>
          <p>{l('heroText')}</p>
          <div className="hero-actions"><button className="button button-primary" onClick={() => onNavigate('productos')}>{l('viewProducts')} <ArrowRight size={17} /></button><button className="button button-ghost" onClick={() => onNavigate('contacto')}>{l('visitUs')}</button></div>
          <div className="hero-note"><CheckCircle2 size={17} /> <span>{l('availability')}</span></div>
        </div>
        <div className="hero-scroll"><span>SCROLL</span><span className="scroll-line" /></div>
      </section>

      <section className="intro-section page-shell">
        <div className="intro-copy"><span className="eyebrow">01 / {l('home')}</span><h2>{l('trusted')}</h2><p>{l('trustedText')}</p><button className="text-link" onClick={() => onNavigate('servicios')}>{l('seeServices')} <ArrowRight size={16} /></button></div>
        <div className="benefit-grid"><article className="benefit-card"><div className="icon-disc"><ShieldCheck size={22} /></div><h3>{l('prescription')}</h3><p>{l('prescriptionText')}</p></article><article className="benefit-card highlighted"><div className="icon-disc"><Pill size={22} /></div><h3>{l('everyday')}</h3><p>{l('everydayText')}</p></article><article className="benefit-card"><div className="icon-disc"><Clock3 size={22} /></div><h3>{l('fresh')}</h3><p>{l('freshText')}</p></article></div>
      </section>

      <section className="feature-band"><div className="page-shell feature-layout"><div><span className="eyebrow light">02 / VITALIA</span><h2>{l('explore')}</h2><p>{l('exploreText')}</p></div><button className="button button-light" onClick={() => onNavigate('galeria')}>{l('learnMore')} <ArrowRight size={17} /></button></div></section>
    </main>
  );
}

function ProductCard({ product, language }: { product: Product; language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return <article className="product-card"><div className="product-image-wrap"><img src={product.image} alt={getLocalized(product.name, language)} /><span className="product-category">{getLocalized(product.category, language)}</span></div><div className="product-body"><h3>{getLocalized(product.name, language)}</h3><p>{getLocalized(product.description, language)}</p><div className="product-meta"><strong>{product.price}</strong><span>{l('examplePrice')}</span></div></div></article>;
}

function ProductsPage({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  const [category, setCategory] = useState('all');
  const categoryOptions = [{ id: 'all', label: l('all') }, { id: 'Alivio', label: l('pain') }, { id: 'Bienestar', label: l('wellness') }, { id: 'Cuidado personal', label: l('personalCare') }, { id: 'Bebé y familia', label: l('baby') }];
  const visibleProducts = useMemo(() => category === 'all' ? products : products.filter((product) => product.category.es === category), [category]);
  return <main className="page-shell page-content"><SectionIntro eyebrow="02 / VITALIA" title={l('featured')} description={l('featuredText')} /><div className="category-row" aria-label={l('categories')}><span className="category-label"><Search size={16} /> {l('categories')}</span>{categoryOptions.map((option) => <button key={option.id} className={category === option.id ? 'category-button active' : 'category-button'} onClick={() => setCategory(option.id)}>{option.label}</button>)}</div><div className="products-grid">{visibleProducts.map((product) => <ProductCard key={product.name.es} product={product} language={language} />)}</div></main>;
}

function HealthApiPanel({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  const [records, setRecords] = useState<ApiRecord[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    let cancelled = false;
    const loadRecords = async (): Promise<void> => {
      setStatus('loading');
      try {
        const response = await fetch('https://api.fda.gov/drug/label.json?search=purpose%3Aanalgesic&limit=3');
        if (!response.ok) throw new Error('API request failed');
        const payload: unknown = await response.json();
        const rawResults = typeof payload === 'object' && payload !== null && 'results' in payload ? (payload as { results?: unknown }).results : [];
        const safeRecords = Array.isArray(rawResults) ? rawResults.filter((record): record is ApiRecord => typeof record === 'object' && record !== null) : [];
        if (!cancelled) { setRecords(safeRecords); setStatus('ready'); }
      } catch {
        if (!cancelled) setStatus('error');
      }
    };
    void loadRecords();
    return () => { cancelled = true; };
  }, []);

  return <section className="api-panel"><div className="api-heading"><div className="api-icon"><Activity size={21} /></div><div><span className="eyebrow">03 / OPENFDA</span><h2>{l('apiTitle')}</h2><p>{l('apiText')}</p></div></div>{status === 'loading' && <div className="api-state"><span className="loader" />{l('apiLoading')}</div>}{status === 'error' && <div className="api-state error"><span>!</span>{l('apiError')}</div>}{status === 'ready' && records.length === 0 && <div className="api-state">{l('apiEmpty')}</div>}{status === 'ready' && records.length > 0 && <div className="api-results">{records.map((record, index) => { const name = record.openfda?.brand_name?.[0] ?? record.openfda?.generic_name?.[0] ?? `Medicine ${index + 1}`; const purpose = record.purpose?.[0] ?? l('purpose'); const warning = record.warnings?.[0]; return <article className="api-result" key={`${name}-${index}`}><span className="result-number">0{index + 1}</span><div><h3>{name}</h3><p><strong>{l('purpose')}:</strong> {purpose.slice(0, 150)}{purpose.length > 150 ? '…' : ''}</p>{warning && <p className="warning-text"><strong>{l('warning')}:</strong> {warning.slice(0, 120)}{warning.length > 120 ? '…' : ''}</p>}</div></article>; })}</div>}<a className="source-link" href="https://open.fda.gov/apis/drug/label/" target="_blank" rel="noreferrer">{l('apiSource')} <ArrowRight size={15} /></a></section>;
}

function ServicesPage({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return <main className="page-shell page-content"><SectionIntro eyebrow="03 / VITALIA" title={l('servicesTitle')} description={l('servicesIntro')} /><div className="services-grid">{services.map((service, index) => { const Icon = service.icon; return <article className="service-card" key={service.title.es}><span className="service-index">0{index + 1}</span><div className="service-icon"><Icon size={25} /></div><h2>{getLocalized(service.title, language)}</h2><p>{getLocalized(service.description, language)}</p><button className="text-link" type="button">{l('learnMore')} <ArrowRight size={15} /></button></article>; })}</div><HealthApiPanel language={language} /></main>;
}

function GalleryPage({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return <main className="page-shell page-content"><SectionIntro eyebrow="04 / VITALIA" title={l('galleryTitle')} description={l('galleryIntro')} /><div className="gallery-grid">{galleryItems.map((item, index) => <figure className={`gallery-card gallery-${index + 1}`} key={item.title.es}><img src={item.image} alt={getLocalized(item.title, language)} /><figcaption><span>{getLocalized(item.tag, language)}</span><h2>{getLocalized(item.title, language)}</h2><p>{getLocalized(item.detail, language)}</p></figcaption></figure>)}</div></main>;
}

function ContactForm({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setStatus('error'); return; }
    if (!supabase) { setStatus('error'); return; }
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() || null, message: form.message.trim() });
    if (error) { setStatus('error'); return; }
    setForm({ name: '', email: '', phone: '', message: '' });
    setStatus('success');
  };
  const updateField = (field: keyof typeof form, value: string): void => setForm((current) => ({ ...current, [field]: value }));
  return <form className="contact-form" onSubmit={(event) => void submit(event)}><div className="form-row"><label>{l('name')}<input type="text" value={form.name} onChange={(event) => updateField('name', event.target.value)} required minLength={2} maxLength={120} /></label><label>{l('emailLabel')}<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} required maxLength={254} /></label></div><label>{l('phoneLabel')}<input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} maxLength={40} /></label><label>{l('message')}<textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} required minLength={10} maxLength={2000} rows={5} /></label><div className="form-footer"><button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? l('sending') : l('send')} <ArrowRight size={17} /></button>{status === 'success' && <span className="form-message success"><CheckCircle2 size={16} />{l('success')}</span>}{status === 'error' && <span className="form-message error">{supabase ? l('formError') : l('noConfig')}</span>}</div></form>;
}

function ContactPage({ language }: { language: Language }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return <main className="page-shell page-content contact-page"><SectionIntro eyebrow="05 / VITALIA" title={l('contactTitle')} description={l('contactIntro')} /><div className="contact-layout"><div className="contact-card"><div className="contact-card-heading"><span className="eyebrow">{l('contactInfo')}</span><HeartPulse size={28} /></div><div className="contact-list"><a href="tel:+56223456789"><Phone size={17} /><span>{l('phone')}</span></a><a href="mailto:hola@farmaciavitalia.cl"><Mail size={17} /><span>{l('email')}</span></a><div><MapPin size={17} /><span>{l('address')}</span></div></div><div className="hours-block"><h2>{l('hours')}</h2><div><span>{l('hoursWeek')}</span><strong>{l('hoursWeekTime')}</strong></div><div><span>{l('hoursSaturday')}</span><strong>{l('hoursSaturdayTime')}</strong></div><div><span>{l('hoursSunday')}</span><strong>{l('hoursSundayTime')}</strong></div></div></div><div className="form-wrap"><ContactForm language={language} /><p className="disclaimer">{l('disclaimer')}</p></div></div><div className="map-section"><div><span className="eyebrow">{l('mapTitle')}</span><h2>{l('address')}</h2><p>{l('mapText')}</p><a className="text-link" href="https://www.openstreetmap.org/?mlat=-33.4269&mlon=-70.6117#map=17/-33.4269/-70.6117" target="_blank" rel="noreferrer">{l('mapOpen')} <ArrowRight size={16} /></a></div><iframe title={l('mapTitle')} src="https://www.openstreetmap.org/export/embed.html?bbox=-70.622%2C-33.434%2C-70.602%2C-33.420&layer=mapnik&marker=-33.4269%2C-70.6117" loading="lazy" /></div></main>;
}

function Footer({ language, onNavigate }: { language: Language; onNavigate: (page: Page) => void }) {
  const l = (key: string): string => labels[language][key] ?? key;
  return <footer className="site-footer"><div className="page-shell footer-grid"><div className="footer-brand"><button className="brand footer-logo" onClick={() => onNavigate('inicio')}><span className="brand-mark"><HeartPulse size={22} strokeWidth={2.5} /></span><span className="brand-copy"><strong>VITALIA</strong><small>FARMACIA &amp; BIENESTAR</small></span></button><p>{l('footerTagline')}</p></div><div className="footer-column"><h3>{l('products')}</h3><button onClick={() => onNavigate('productos')}>{l('wellness')}</button><button onClick={() => onNavigate('productos')}>{l('personalCare')}</button><button onClick={() => onNavigate('productos')}>{l('baby')}</button></div><div className="footer-column"><h3>{l('contact')}</h3><a href="tel:+56223456789">{l('phone')}</a><a href="mailto:hola@farmaciavitalia.cl">{l('email')}</a><button onClick={() => onNavigate('contacto')}>{l('address')}</button></div><div className="footer-social"><h3>Social</h3><div><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a></div></div></div><div className="page-shell footer-bottom"><span>{l('rights')}</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{l('backTop')} ↑</button></div></footer>;
}

function App() {
  const [page, setPage] = useState<Page>(() => parsePage(window.location.hash));
  const [language, setLanguage] = useState<Language>('es');
  const [theme, setTheme] = useState<Theme>('coast');
  const [font, setFont] = useState<FontChoice>('modern');
  const [textSize, setTextSize] = useState<TextSize>('normal');

  useEffect(() => {
    const handleLocationChange = (): void => setPage(parsePage(window.location.hash));
    window.addEventListener('hashchange', handleLocationChange);
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const navigate = (nextPage: Page): void => {
    if (window.location.hash !== `#${nextPage}`) window.location.hash = nextPage;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <div className="app-shell" data-theme={theme} data-font={font} data-text-size={textSize}><Header page={page} language={language} theme={theme} font={font} textSize={textSize} onNavigate={navigate} onLanguageChange={setLanguage} onThemeChange={setTheme} onFontChange={setFont} onTextSizeChange={setTextSize} />{page === 'inicio' && <HomePage language={language} onNavigate={navigate} />}{page === 'productos' && <ProductsPage language={language} />}{page === 'servicios' && <ServicesPage language={language} />}{page === 'galeria' && <GalleryPage language={language} />}{page === 'contacto' && <ContactPage language={language} />}<Footer language={language} onNavigate={navigate} /></div>;
}

export default App;
