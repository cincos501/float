import React, { useState } from 'react';
import type { FC } from 'react';
import contactoImg from './assets/modulos/contacto.png';
import galeriaImg from './assets/modulos/galeria.png';
import redesImg from './assets/modulos/redes.png';
import analyticsImg from './assets/modulos/analytics.png';
import phoneMockupImg from './assets/mockup-tarjeta.png';
// Importamos los íconos requeridos de Lucide React
import {
    QrCode, Store, Link, Key, User, Phone, AtSign, MapPin,
    Play, Facebook, Youtube, CheckCircle, Briefcase,
    Sparkles, Building, Clapperboard, CreditCard, Calendar, Camera,
    Menu, X, TrendingUp, Zap, Globe, MessageSquare,
    ZoomIn,
} from 'lucide-react';

// ====================================================================
//                       1. TIPOS DE TYPESCRIPT
// ====================================================================

// Definición de todos los nombres de íconos que se usan como strings.
const ICON_COMPONENTS = {
    Store, QrCode, Camera, Link, Calendar, Key, User, Briefcase, Phone,
    AtSign, Sparkles, MapPin, Building, Clapperboard, CreditCard, CheckCircle,
    TrendingUp, Zap, Globe, MessageSquare, ZoomIn,
};
type IconName = keyof typeof ICON_COMPONENTS;

interface NavLink {
    name: string;
    href: string;
}

interface BenefitItem {
    title: string;
    icon: IconName;
    desc: string; // Descripción corta
    longDesc: string; // Descripción larga para el modal
}

interface RequirementItem {
    title: string;
    icon: IconName;
    desc: string; 
}

interface RequirementItemProps {
    title: string;
    icon: IconName;
    desc: string; 
}

interface TutorialVideo {
    title: string;
    desc: string;
    youtubeId: string;
}

interface ModuleItem {
    title: string;
    desc: string; 
    imageUrl: string; 
}

// Interfaces para props de componentes
// ¡CORRECCIÓN! Se añade className?: string; para la animación escalonada
interface BenefitCardProps extends BenefitItem {
    onClick: () => void; // Prop para manejar el evento de clic
    className?: string; // Clase opcional para animaciones (staggered delay)
}

interface TutorialCardProps {
    title: string;
    desc: string;
    youtubeId: string;
}

// ====================================================================
//                 2. DATOS QUEMADOS Y ENLACES FINALES (CON DESCRIPCIONES LARGAS)
// ====================================================================

// --- ENLACES FINALES ---
const WHATSAPP_LINK = 'https://api.whatsapp.com/send/?phone=%2B59177171702';
const CTA_LINK = WHATSAPP_LINK;
const PLACEHOLDER_PRIVACY_URL = '/politica-privacidad';
const PLACEHOLDER_TERMS_URL = '/terminos-servicio';
const PLACEHOLDER_PRICING_URL = '/planes';

// --- PLACEHOLDERS DE IMAGEN MÁS REALISTAS ---
const PHONE_MOCKUP_URL = phoneMockupImg;;
const VIDEO_THUMBNAIL_URL = 'https://images.unsplash.com/photo-1496262967815-bf0bfe404d0c?fit=crop&w=480&h=270&q=80';

const NAV_LINKS: NavLink[] = [
    { name: "Beneficios", href: "#beneficios" },
    { name: "Módulos", href: "#modulos" },
    { name: "Requisitos", href: "#requisitos" },
    { name: "Tutoriales", href: "#tutoriales" },
];

const BENEFIT_ITEMS: BenefitItem[] = [
    { 
        title: "E-commerce Integrado", 
        icon: 'Store', 
        desc: "Vende tus productos y cobra directamente a través de tu tarjeta digital.",
        longDesc: "Integra una tienda online completa dentro de tu tarjeta digital. Tus clientes pueden navegar por tu catálogo, añadir productos al carrito y pagar de forma segura con tarjeta de crédito o débito, todo sin salir de tu perfil digital. Es la manera más rápida y eficiente de empezar a vender online."
    },
    { 
        title: "Directorio Inteligente", 
        icon: 'Globe', 
        desc: "Sé visible en el buscador principal para que cualquier persona te encuentre por rubro o servicio.",
        longDesc: "Aumenta tu visibilidad. Nuestra plataforma te posiciona en un directorio segmentado por rubro y ubicación. Esto asegura que clientes potenciales que buscan activamente tus servicios te encuentren fácilmente, incrementando el tráfico cualificado a tu perfil."
    },
    { 
        title: "Galería Digital Pro", 
        icon: 'Camera', 
        desc: "Muestra tu mejor contenido de fotos y videos con presentaciones profesionales.",
        longDesc: "Una galería multimedia de alta calidad. Sube fotos y videos de tus productos, servicios o portafolio. Está optimizada para carga rápida y visualización en cualquier dispositivo, ofreciendo una experiencia inmersiva que captura la atención de tus visitantes."
    },
    { 
        title: "Enlaces de Redes Sociales", 
        icon: 'Link', 
        desc: "Conecta todos tus perfiles sociales, páginas web y WhatsApp en un solo lugar.",
        longDesc: "Centraliza tu presencia digital. Un solo enlace te permite dirigir a tus clientes a todas tus redes sociales (Facebook, Instagram, TikTok, LinkedIn) y sitios web importantes. Maximiza el seguimiento y reduce la fricción para que los clientes te contacten o sigan."
    },
    { 
        title: "Agenda y Reservas", 
        icon: 'Calendar', 
        desc: "Permite a tus clientes agendar citas o hacer reservas de hotel directamente desde tu tarjeta.",
        longDesc: "Simplifica la gestión de reservas y citas. Tus clientes pueden ver tu disponibilidad en tiempo real y agendar un servicio o reservar una habitación (si eres un hotel) de forma autónoma. Recibe notificaciones instantáneas y optimiza tu tiempo de atención al cliente."
    },
    { 
        title: "Soporte y Capacitación Continua", 
        icon: 'TrendingUp',
        desc: "Sistema en constante mejora, con soporte técnico y guías de uso incluidas.",
        longDesc: "No estás solo. Ofrecemos soporte técnico dedicado y una biblioteca de tutoriales en video para que siempre sepas cómo aprovechar al máximo todas las funciones. Nuestro sistema se actualiza constantemente con nuevas herramientas para mantenerte competitivo."
    },
];

const REQUIREMENTS_ITEMS: RequirementItem[] = [
    { 
        title: "Logo de tu Marca", 
        icon: 'Sparkles', 
        desc: "Envíanos tu logo en formato vectorial (SVG, AI, EPS) o de alta resolución (PNG)." 
    },
    { 
        title: "Imágenes y Videos", 
        icon: 'Camera', 
        desc: "Una selección de fotos o videos de alta calidad que muestren tus productos o servicios." 
    },
    { 
        title: "Información de Contacto", 
        icon: 'Phone', 
        desc: "Proporciona los números de teléfono, correos electrónicos y dirección que deseas incluir." 
    },
    { 
        title: "Colores de Marca", 
        icon: 'CreditCard',
        desc: "Especifica los códigos hexadecimales de tus colores primarios y secundarios." 
    },
    { 
        title: "Redes Sociales", 
        icon: 'Link', 
        desc: "Los enlaces a todos tus perfiles profesionales como LinkedIn, Instagram, Facebook, etc." 
    },
    { 
        title: "Biografía de la Empresa", 
        icon: 'Briefcase', 
        desc: "Un breve texto que describa tu empresa, misión o los servicios que ofreces." 
    },
];
const TUTORIAL_VIDEOS: TutorialVideo[] = [
    { title: "¿Qué es una Tarjeta Digital?", desc: "Cómo funciona, Beneficios, Módulos, etc.", youtubeId: "pQHBctQZn-4" },
    { title: "¿Cómo personalizar tu Tarjeta Digital?", desc: "¡Personaliza tu Tarjeta Digital para brindar la mejor presentación de tu negocio!", youtubeId: "b7t8om-w318" },
    { title: "¿Cómo crear horarios?", desc: "¡Crea horarios en tu Tarjeta Digital para brindar las mejores opciones a tus clientes!", youtubeId: "ugl64NwSXa0" },
    { title: "¿Cómo instalar la app?", desc: "Descarga la aplicación FloAp en 4 simples pasos.", youtubeId: "Evg5I2rBJA4" },
];

const MODULES: ModuleItem[] = [
    { 
        title: 'Contacto Centralizado', 
        desc: 'Toda tu información de contacto en un solo lugar y fácil de compartir.', 
        imageUrl: contactoImg
    },
    { 
        title: 'Galería Multimedia', 
        desc: 'Muestra tus productos y servicios con imágenes y videos de alta calidad.', 
        imageUrl: galeriaImg
    },
    { 
        title: 'Enlaces Sociales', 
        desc: 'Conecta todas tus redes sociales y aumenta el alcance de tu marca.', 
        imageUrl: redesImg
    },
    { 
        title: 'Analíticas y QR', 
        desc: 'Mide el impacto de tu tarjeta y comparte tu perfil de manera inteligente.', 
        imageUrl: analyticsImg
    },
];

const COMPANY_LOGOS_URLS: string[] = [
    'https://cdn.svgporn.com/logos/google.svg',
    'https://cdn.svgporn.com/logos/microsoft.svg',
    'https://cdn.svgporn.com/logos/airbnb.svg',
    'https://cdn.svgporn.com/logos/netflix.svg',
    'https://cdn.svgporn.com/logos/paypal.svg',
    'https://cdn.svgporn.com/logos/spotify.svg',
    'https://cdn.svgporn.com/logos/amazon-aws.svg',
    'https://cdn.svgporn.com/logos/slack.svg',
];


// ====================================================================
//                     3. COMPONENTES REUTILIZABLES
// ====================================================================

// Componente Wrapper para Íconos tipado
const IconWrapper: FC<{ iconName: IconName, size?: number, className?: string }> = ({ iconName, size = 24, className = '' }) => {
    const IconComponent = ICON_COMPONENTS[iconName] || CheckCircle;
    return <IconComponent size={size} className={className} />;
};

// Componente para Títulos de Sección
const SectionTitle: FC<{ title: string, subtitle?: string }> = ({ title, subtitle }) => (
    <header className="text-center mb-12">
        {subtitle && (
            <p className="text-lg font-semibold text-indigo-500 mb-2 animate-fade-in-up delay-100">
                {subtitle}
            </p>
        )}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight animate-fade-in-up delay-200">
            {title}
        </h2>
    </header>
);

// --- Nuevo Componente: Modal de Detalle de Beneficio ---
interface BenefitDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description: string;
    icon: IconName;
}

const BenefitDetailModal: FC<BenefitDetailModalProps> = ({ isOpen, onClose, title, description, icon }) => {
    if (!isOpen) return null;

    return (
        // Overlay - fade in animation
        <div 
            className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            {/* Modal Content - scale and fade in animation */}
            <div 
                className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full transform transition-all duration-300 animate-fade-in-up md:scale-100 scale-95"
                onClick={(e) => e.stopPropagation()} // Previene que el clic cierre el modal
            >
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center">
                        <div className="w-14 h-14 mr-4 rounded-full bg-indigo-50 border-4 border-indigo-200 text-indigo-700 flex items-center justify-center flex-shrink-0">
                            <IconWrapper iconName={icon} size={30} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
                        aria-label="Cerrar modal"
                    >
                        <X size={24} />
                    </button>
                </div>

                <p className="text-gray-600 text-base leading-relaxed border-t pt-4 mt-2">
                    {description}
                </p>
            </div>
        </div>
    );
};

// --- Componente de Tarjeta de Beneficio Mejorado ---
// ¡CORRECCIÓN! Se acepta la prop className
const BenefitCard: FC<BenefitCardProps> = ({ title, desc, icon, onClick, className = '' }) => {
    return (
        <div 
            // ¡CORRECCIÓN! Se usa el template literal para incluir className
            className={`group p-6 bg-white rounded-xl shadow-lg border-b-4 border-transparent cursor-pointer hover:shadow-2xl hover:border-indigo-500 transform transition-all duration-300 hover:scale-[1.03] animate-fade-in-up ${className}`} 
            onClick={onClick}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-indigo-50 border-4 border-indigo-200 text-indigo-700 transition-all duration-300 group-hover:bg-indigo-700 group-hover:text-white group-hover:scale-110">
                    <IconWrapper iconName={icon} size={28} />
                </div>
                {/* Ícono de 'Ver más' para indicar la acción */}
                <ZoomIn className="w-6 h-6 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-indigo-700 transition-colors">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
        </div>
    );
};

// Componente para las tarjetas de requisitos
const RequirementCard: FC<RequirementItemProps> = ({ title, desc, icon }) => {
    return (
        <div className="flex flex-1 gap-4 rounded-xl border border-gray-100 bg-white p-6 flex-col text-left hover:shadow-xl hover:border-indigo-500 transition-all duration-300 transform hover:translate-y-[-4px] animate-fade-in-up">
            {/* Ícono */}
            <div className="text-indigo-700">
                <IconWrapper iconName={icon} size={32} />
            </div>
            
            {/* Contenido */}
            <div className="flex flex-col gap-1">
                <h3 className="text-gray-900 text-lg font-bold leading-tight">{title}</h3>
                <p className="text-gray-500 text-sm font-normal leading-normal">{desc}</p>
            </div>
        </div>
    );
};

const TutorialCard: FC<TutorialCardProps> = ({ title, desc, youtubeId }) => {
    const videoUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

    return (
        <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:ring-4 ring-indigo-500/50 cursor-pointer transform hover:scale-105 animate-fade-in-up"
        >
            <div className="relative aspect-video">
                <img 
                    src={VIDEO_THUMBNAIL_URL} 
                    alt={`Thumbnail for ${title}`} 
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105" 
                    onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                        e.currentTarget.onerror = null; 
                        e.currentTarget.src = 'https://placehold.co/480x270/D8D8F5/454F5E?text=TUTORIAL+DE+CONFIGURACI%C3%93N'; 
                    }} 
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-indigo-700/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center text-indigo-700 transition-all duration-300 group-hover:scale-110">
                        <Play size={32} fill="currentColor" />
                    </div>
                </div>
            </div>
            <div className="p-4 bg-white border-t border-gray-100">
                <h4 className="text-base font-bold text-gray-800 mb-1 group-hover:text-indigo-700 transition duration-150">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
            </div>
        </a>
    );
};

// Componente para las tarjetas de módulos
const ModuleCard: FC<ModuleItem> = ({ title, desc, imageUrl }) => (
    <div className="snap-center flex-shrink-0 flex flex-col gap-4 rounded-xl bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full sm:w-64 lg:w-72 border border-gray-100 transform hover:scale-[1.02] transition-transform animate-fade-in-up">
        {/* Imagen */}
        <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl overflow-hidden">
            <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover transition duration-300 hover:scale-110"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                    e.currentTarget.onerror = null; 
                    e.currentTarget.src = 'https://placehold.co/600x400/CCCCCC/000000?text=Module+Image'; 
                }}
            />
        </div>
        
        {/* Contenido */}
        <div className="flex flex-col flex-1 justify-between p-6 pt-0 gap-4">
            <div>
                <p className="text-gray-900 text-lg font-bold leading-normal">{title}</p>
                <p className="text-gray-500 text-sm font-normal leading-normal mt-1">{desc}</p>
            </div>
            {/* Botón CTA funcional */}
            <a
                href={CTA_LINK}
                className="flex min-w-[84px] items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-indigo-700/10 text-indigo-700 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-indigo-700/20 transition-colors"
            >
                <span className="truncate">Ver más</span>
            </a>
        </div>
    </div>
);

// Componente para los logos de empresa
const CompanyLogo: FC<{ logoUrl: string, alt: string }> = ({ logoUrl, alt }) => {
    return (
        <div className="flex-shrink-0 w-32 h-32 bg-white rounded-full shadow-lg border-4 border-indigo-100 flex items-center justify-center overflow-hidden transform transition-all duration-300 hover:scale-110 hover:shadow-xl">
            <img 
                src={logoUrl} 
                alt={alt} 
                className="w-full h-full object-contain p-4"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                    e.currentTarget.onerror = null; 
                    e.currentTarget.src = 'https://placehold.co/128x128/D8D8F5/6528F7?text=LOGO+'; 
                }}
            />
        </div>
    );
};

// Helper para iconos sociales
const SocialIcon: FC<{ href: string, Icon: React.ElementType, title?: string }> = ({ href, Icon, title }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={title || 'Red Social'}
        className="text-gray-400 hover:text-white transition duration-150 transform hover:scale-125"
    >
        <Icon className="w-6 h-6 fill-current" />
    </a>
);


// ====================================================================
//                       4. LAYOUT COMPONENTS
// ====================================================================

const Header: FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-indigo-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
                {/* Logo/Title */}
                <a href="#hero" className="text-2xl font-extrabold text-indigo-700 flex items-center gap-2 transform transition duration-300 hover:scale-105">
                    <QrCode className="h-7 w-7 text-indigo-500" />
                    Floap
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-10">
                    {NAV_LINKS.map((item) => (
                        <a key={item.name} href={item.href} className="text-gray-700 text-lg font-medium hover:text-indigo-700 transition duration-150 relative group">
                            {item.name}
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                        </a>
                    ))}
                </nav>

                {/* Call to Action Button */}
                <div className="hidden md:block">
                    <a
                        href={CTA_LINK}
                        className="px-6 py-3 font-semibold rounded-full bg-indigo-700 text-white shadow-xl shadow-indigo-700/30 hover:bg-indigo-600 transition duration-300 transform hover:scale-105 uppercase"
                    >
                        ¡Elige tu plan!
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 rounded-lg text-indigo-700 hover:bg-indigo-50 transition"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`md:hidden bg-white shadow-xl border-t border-gray-100 absolute w-full transform transition-all duration-300 ${
                isMenuOpen ? 'opacity-100 max-h-screen' : 'opacity-0 max-h-0 overflow-hidden'
            }`}>
                <nav className="flex flex-col px-4 py-4 space-y-3">
                    {NAV_LINKS.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="block py-3 px-4 rounded-lg text-gray-800 font-medium hover:bg-indigo-50 hover:text-indigo-700 transition duration-150"
                        >
                            {item.name}
                        </a>
                    ))}
                    <a
                        href={CTA_LINK}
                        onClick={() => setIsMenuOpen(false)}
                        className="block text-center mt-4 px-4 py-3 font-bold rounded-full bg-indigo-700 text-white shadow-md hover:bg-indigo-500 transition duration-300 uppercase"
                    >
                        ¡Elige tu plan!
                    </a>
                </nav>
            </div>
        </header>
    );
};

const HeroSection: FC = () => (
    <section id="hero" className="hero-section relative overflow-hidden pt-24 pb-32 min-h-screen flex items-center bg-gradient-to-br from-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content (Text and CTA) */}
            <div className="text-center md:text-left animate-fade-in-left">
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-snug text-gray-900 mb-4">
                    ¡DIGITALÍZATE CON <span className="text-indigo-700 transform inline-block hover:scale-105 transition-transform">FLOAP!</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto md:mx-0">
                    Toda la información de tu empresa... ¡EN UN SOLO LUGAR! Un solo link, infinitas posibilidades.
                </p>
                <a
                    href={CTA_LINK}
                    className="inline-block px-10 py-4 text-xl font-bold rounded-full bg-indigo-700 text-white shadow-2xl shadow-indigo-700/50 hover:bg-indigo-600 transition duration-300 transform hover:scale-105 uppercase tracking-wide"
                >
                    CONSIGUE TU TARJETA DIGITAL
                </a>
            </div>

            {/* Right Content (Mockup/Image Placeholder) */}
            <div className="flex justify-center md:justify-end relative animate-fade-in-right">
                {/* Mockup de teléfono con estilo elegante y animación sutil en móvil */}
                <div 
                    className="w-full max-w-xs h-[40rem] border-[12px] border-gray-900 bg-gray-900 rounded-[3rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500 
                    /* Animación extra para móvil (bounce) */
                    md:animate-none animate-bounce-slow"
                >
                    <img
                        src={PHONE_MOCKUP_URL}
                        alt="Mockup de Tarjeta Digital Floap en un móvil"
                        className="w-full h-full object-cover rounded-[2.2rem]"
                        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                            e.currentTarget.onerror = null; 
                            e.currentTarget.src = '/assets/mockup-tarjeta.png'; 
                        }}
                    />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-2 bg-gray-700 rounded-full"></div>
                </div>
            </div>
        </div>
    </section>
);

// --- SECCIÓN DE BENEFICIOS (IMPLEMENTACIÓN DE MODAL) ---
const BenefitsSection: FC = () => {
    const [selectedBenefit, setSelectedBenefit] = useState<BenefitItem | null>(null);

    return (
        <section id="beneficios" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle title="BENEFICIOS CLAVE" subtitle="Una herramienta, múltiples funcionalidades" />
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {BENEFIT_ITEMS.map((item, index) => (
                        <BenefitCard 
                            key={index} 
                            {...item} 
                            // Escalado de animación gradual (staggering)
                            className={`delay-${index * 100}`}
                            onClick={() => setSelectedBenefit(item)}
                        />
                    ))}
                </div>
            </div>
            
            {/* Modal de Detalle */}
            {selectedBenefit && (
                <BenefitDetailModal
                    isOpen={!!selectedBenefit}
                    onClose={() => setSelectedBenefit(null)}
                    title={selectedBenefit.title}
                    description={selectedBenefit.longDesc}
                    icon={selectedBenefit.icon}
                />
            )}
        </section>
    );
};

const ModulesSection: FC = () => (
    <section id="modulos" className="py-24 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Título de Módulos */}
            <SectionTitle title="MÓDULOS DE FLOAP" subtitle="Descubre todo lo que Floap puede hacer por ti" /> 
            
            <div className="space-y-16">
                {/* Módulos Carrousel */}
                <div className="relative w-full">
                    <div className="flex overflow-x-auto snap-x snap-mandatory [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-4 -mx-4 px-4 scroll-smooth">
                        <div className="flex items-stretch gap-6 w-full flex-shrink-0">
                            {MODULES.map((module, index) => (
                                // Añadida animación de aparición escalonada
                                <div key={index} className={`animate-fade-in-up delay-${index * 150}`}>
                                    <ModuleCard {...module} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="text-center mt-16 mb-16 bg-white py-8 px-6 rounded-2xl shadow-2xl border-b-4 border-indigo-700 transform hover:scale-[1.01] transition-transform">
                <p className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    <span className="text-indigo-700">¡Más de 100 Empresas</span> en Tarija, Bolivia, nos avalan! 🇧🇴
                </p>
                <p className="text-lg text-gray-600 mt-2">
                    Nuestras tarjetas digitales están impulsando negocios locales y optimizando la red de contactos.
                </p>
            </div>
                {/* Título de Logos */}
                <SectionTitle title="EMPRESAS QUE CONFÍAN EN FLOAP" subtitle="Confianza y Profesionalismo" />

                {/* Empresas Carousel (usando las nuevas URLs) */}
                <div className="relative overflow-hidden py-4">
                    {/* El bloque <style jsx global> para scroll-logos se mantiene si no está en el CSS global */}
                    {/* Pero es mejor definirlo en el CSS global si es posible para evitar el error de jsx */}
                    
                    {/* Este bloque de estilo se deja si es el único lugar donde se definen las animaciones de logos, 
                        pero si estás usando un bundler que no entiende `style jsx`, deberías eliminarlo 
                        y mover los keyframes al archivo CSS global. */}
                    {/* Para máxima compatibilidad, lo dejamos como estaba en la versión previa que no daba error */}
                    <style>{`
                        @keyframes scroll-logos {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .animate-scroll-logos {
                            animation: scroll-logos 30s linear infinite;
                            width: max-content;
                            display: flex;
                        }
                    `}</style>
                    <div className="flex space-x-8 animate-scroll-logos">
                        {/* Loop 1 */}
                        {COMPANY_LOGOS_URLS.map((url, index) => (
                            <CompanyLogo key={`logo-1-${index}`} logoUrl={url} alt={`Logo de Empresa ${index + 1}`} />
                        ))}
                        {/* Loop 2 para efecto de scroll infinito */}
                        {COMPANY_LOGOS_URLS.map((url, index) => (
                            <CompanyLogo key={`logo-2-${index}`} logoUrl={url} alt={`Logo de Empresa ${index + 1}`} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const RequirementsSection: FC = () => (
    <section id="requisitos" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <SectionTitle 
                title="QUÉ NECESITAMOS PARA CREAR TU TARJETA" 
                subtitle="El punto de partida para una presencia digital impactante y profesional" 
            />
            
            {/* Contenido de texto descriptivo */}
            <p className="text-lg text-gray-600 font-normal leading-normal max-w-2xl mx-auto px-4 pb-10 sm:pb-12">
                Para asegurar que tu tarjeta digital represente fielmente tu marca, necesitamos que nos proporciones los siguientes elementos.
            </p>

            {/* Grid de Tarjetas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full p-4">
                {REQUIREMENTS_ITEMS.map((item, index) => (
                    // Animación de aparición escalonada
                    <div key={index} className={`animate-fade-in-up delay-${index * 100}`}>
                        <RequirementCard {...item} />
                    </div>
                ))}
            </div>

            {/* Botón CTA funcional al final */}
            <div className="flex px-4 py-3 justify-center mt-12 animate-fade-in-up delay-500">
                <a
                    href={CTA_LINK}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-indigo-700 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-indigo-600 transition-colors shadow-2xl shadow-indigo-700/50 uppercase transform hover:scale-105"
                >
                    <span className="truncate">¡Empezar Ahora!</span>
                </a>
            </div>
        </div>
    </section>
);

const TutorialsSection: FC = () => (
    <section id="tutoriales" className="py-24 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="VIDEOS TUTORIALES" subtitle="Aprende a usar tu tarjeta digital en minutos" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {TUTORIAL_VIDEOS.map((video, index) => (
                     // Animación de aparición escalonada
                    <div key={index} className={`animate-fade-in-up delay-${index * 150}`}>
                        <TutorialCard {...video} />
                    </div>
                ))}
            </div>
            <div className="text-center mt-16">
                <a
                    href="https://www.youtube.com/@Floapserviciostecnologicos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-8 py-4 text-lg font-bold rounded-full bg-red-600 text-white shadow-xl hover:bg-red-700 transition duration-300 transform hover:scale-105"
                >
                    <Youtube className="w-6 h-6 mr-3" />
                    MIRA MÁS EN YOUTUBE
                </a>
            </div>
        </div>
    </section>
);

const Footer: FC = () => (
    <footer className="bg-gray-800 py-12 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8 mb-8">
                <div>
                    <h4 className="text-lg font-bold mb-4 text-indigo-400">Floap</h4>
                    <p className="text-sm text-gray-400">Digitalizando tu presencia y optimizando tus ventas con tecnología inteligente.</p>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 text-indigo-400">Explorar</h4>
                    <ul className="space-y-2">
                        {NAV_LINKS.map(link => (
                            <li key={link.name}>
                                <a href={link.href} className="text-gray-300 hover:text-indigo-300 transition duration-150 text-sm">
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href={PLACEHOLDER_PRICING_URL} className="text-gray-300 hover:text-indigo-300 transition duration-150 text-sm">
                                Planes y Precios
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 text-indigo-400">Contacto</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +591 77171702</li>
                        <li className="flex items-center"><AtSign className="w-4 h-4 mr-2" /> info@floap.com</li>
                        <li className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> Santa Cruz, Bolivia</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4 text-indigo-400">Síguenos</h4>
                    <div className="flex space-x-6">
                        <SocialIcon href="https://www.facebook.com/profile.php?id=100093571532056" Icon={Facebook} />
                        <SocialIcon href="https://www.youtube.com/@Floapserviciostecnologicos" Icon={Youtube} />
                        <SocialIcon href="https://api.whatsapp.com/send/?phone=%2B59177171702" Icon={MessageSquare} />
                        <SocialIcon href="https://www.tiktok.com/@floap_bolivia" Icon={Zap} title="TikTok" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                <div className="text-center md:text-left mb-2 md:mb-0">
                    &copy; {new Date().getFullYear()} FloAp Servicios Tecnológicos. Todos los derechos reservados.
                </div>
                <div className="flex space-x-4">
                    <a href={PLACEHOLDER_PRIVACY_URL} className="hover:text-white transition-colors">Política de Privacidad</a>
                    <a href={PLACEHOLDER_TERMS_URL} className="hover:text-white transition-colors">Términos de Servicio</a>
                </div>
            </div>
        </div>
    </footer>
);

// ====================================================================
//                       5. APLICACIÓN PRINCIPAL
// ====================================================================

const App: FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased">
            {/* CORRECCIÓN: Se eliminó el bloque <style jsx global> que causaba errores de tipado (TS2322).
                Asegúrate de que los keyframes de `fade-in-up`, `bounce-slow`, y las clases `delay-xxx`
                estén correctamente definidos en tu archivo CSS global (el que nos proporcionaste anteriormente) 
                para que las animaciones funcionen.
            */}

            <Header />

            <main className="pt-0">
                <HeroSection />
                <BenefitsSection />
                <ModulesSection />
                <RequirementsSection />
                <TutorialsSection />
            </main>

            <Footer />
        </div>
    );
};

export default App;