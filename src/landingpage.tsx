import React, { useState,  } from 'react';
import type { FC } from 'react';
// NEW: Importamos Framer Motion para animaciones y transiciones avanzadas
import { motion, AnimatePresence, } from 'framer-motion';
import type { Variants } from 'framer-motion';

// Importamos los íconos requeridos de Lucide React
import {
    QrCode, Store, Link, Key, User, Phone, AtSign, MapPin,
    Play, Facebook, Youtube, ChevronDown, CheckCircle, Briefcase,
    Sparkles, Building, Clapperboard, CreditCard, Calendar, Camera,
    Menu, X, TrendingUp, Zap, Globe, MessageSquare,
} from 'lucide-react';

// ====================================================================
//                             1. TIPOS DE TYPESCRIPT
// ====================================================================

// Definición de todos los nombres de íconos que se usan como strings.
// Usamos 'keyof typeof' para asegurar que solo se usen nombres de iconos válidos en el mapa.
const ICON_COMPONENTS = {
    Store, QrCode, Camera, Link, Calendar, Key, User, Briefcase, Phone,
    AtSign, Sparkles, MapPin, Building, Clapperboard, CreditCard, CheckCircle,
    TrendingUp, Zap, Globe, MessageSquare,
};
type IconName = keyof typeof ICON_COMPONENTS;

interface NavLink {
    name: string;
    href: string;
}

interface BenefitItem {
    title: string;
    icon: IconName;
    desc: string;
}

interface RequirementItem {
    title: string;
    icon: IconName;
}

interface TutorialVideo {
    title: string;
    desc: string;
    youtubeId: string;
}

interface ModuleItem {
    title: string;
    url: string;
}

// Interfaces para props de componentes
interface BenefitCardProps {
    title: string;
    icon: IconName;
    desc: string;
}

interface RequirementItemProps {
    title: string;
    icon: IconName;
}

interface TutorialCardProps {
    title: string;
    desc: string;
    youtubeId: string;
}

interface ModuleCardProps {
    title: string;
    url: string;
}

// ====================================================================
//                             2. DATOS QUEMADOS
// ====================================================================

const NAV_LINKS: NavLink[] = [
    { name: "Beneficios", href: "#beneficios" },
    { name: "Módulos", href: "#modulos" },
    { name: "Tutoriales", href: "#tutoriales" },
];

const BENEFIT_ITEMS: BenefitItem[] = [
    { title: "Vende Tus Productos", icon: 'Store', desc: "Comercia directamente a través de tu tarjeta." },
    { title: "Cobra Usando Tu Qr", icon: 'QrCode', desc: "Pagos fáciles con QR vigentes por un año." },
    { title: "Galería Digital", icon: 'Camera', desc: "Muestra tu mejor contenido de fotos y videos." },
    { title: "Enlaza Tus Redes Sociales", icon: 'Link', desc: "Conecta todos tus perfiles sociales en un solo lugar." },
    { title: "Agenda Citas", icon: 'Calendar', desc: "Sistema de gestión de citas integrado." },
    { title: "Reservas Hotel", icon: 'Key', desc: "Módulo de reservas optimizado para hotelería." },
];

const REQUIREMENTS_ITEMS: RequirementItem[] = [
    { title: "Nombre y Apellido del propietario", icon: 'User' },
    { title: "Nombre de la empresa", icon: 'Briefcase' },
    { title: "Número de celular", icon: 'Phone' },
    { title: "Correo electrónico", icon: 'AtSign' },
    { title: "Link de todas tus redes sociales", icon: 'Link' },
    { title: "Logotipo (jpg, png o ai)", icon: 'Sparkles' },
    { title: "Dirección", icon: 'MapPin' },
    { title: "Fotografía de las oficinas", icon: 'Building' },
    { title: "Fotografías y Videos para la galería", icon: 'Clapperboard' },
    { title: "QR de pago (Vigente por 1 año)", icon: 'QrCode' },
    { title: "Diseño para la tarjeta NFC", icon: 'CreditCard' },
];

const TUTORIAL_VIDEOS: TutorialVideo[] = [
    { title: "¿Qué es una Tarjeta Digital?", desc: "Cómo funciona, Beneficios, Módulos, etc.", youtubeId: "pQHBctQZn-4" },
    { title: "¿Cómo personalizar tu Tarjeta Digital?", desc: "¡Personaliza tu Tarjeta Digital para brindar la mejor presentación de tu negocio!", youtubeId: "b7t8om-w318" },
    { title: "¿Cómo crear horarios?", desc: "¡Crea horarios en tu Tarjeta Digital para brindar las mejores opciones a tus clientes!", youtubeId: "ugl64NwSXa0" },
    { title: "¿Cómo instalar la app?", desc: "Descarga la aplicación FloAp en 4 simples pasos.", youtubeId: "Evg5I2rBJA4" },
];

const MODULES: ModuleItem[] = [
    { title: 'Asistente AI', url: 'https://placehold.co/600x400/0F172A/6528F7?text=Asistente+de+IA' },
    { title: 'Hotelería', url: 'https://placehold.co/600x400/1E3A8A/93C5FD?text=M%C3%B3dulo+de+Hoteler%C3%ADa' },
    { title: 'Tienda Virtual', url: 'https://placehold.co/600x400/4B5563/D1D5DB?text=E-commerce+Integrado' },
    { title: 'Restaurantes', url: 'https://placehold.co/600x400/5B21B6/C4B5FD?text=Men%C3%BA+Digital' },
];

const COMPANY_LOGOS = 8;
const VIDEO_THUMBNAIL_URL = 'https://placehold.co/480x270/D8D8F5/454F5E?text=TUTORIAL+DE+CONFIGURACI%C3%93N';
const PHONE_MOCKUP_URL = 'https://placehold.co/400x800/6528F7/ffffff?text=Tarjeta+Digital+Floap';

// ====================================================================
//                             3. UTILERÍAS & ANIMACIONES
// ====================================================================

// Variantes de animación de Framer Motion
const cardVariants: Variants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 0.8
        }
    }
};

const fadeInVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

// ====================================================================
//                             4. COMPONENTES REUTILIZABLES
// ====================================================================

// Componente Wrapper para Íconos tipado
const IconWrapper: FC<{ iconName: IconName, size?: number, className?: string }> = ({ iconName, size = 24, className = '' }) => {
    // Usamos FC<Props> y el tipo IconName para evitar errores de tipado en 'iconName'
    const IconComponent = ICON_COMPONENTS[iconName] || CheckCircle;
    return <IconComponent size={size} className={className} />;
};

// Componente para Títulos de Sección animado
const SectionTitle: FC<{ title: string, subtitle?: string }> = ({ title, subtitle }) => (
    <motion.header
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1 }}
        className="text-center mb-12"
    >
        {subtitle && (
            <motion.p variants={fadeInVariants} className="text-lg font-semibold text-indigo-500 mb-2">
                {subtitle}
            </motion.p>
        )}
        <motion.h2 variants={fadeInVariants} className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            {title}
        </motion.h2>
    </motion.header>
);

// --- Componentes de la Interfaz con Tipado y Animaciones ---

const BenefitCard: FC<BenefitCardProps> = ({ title, desc, icon }) => {
    return (
        <motion.div
            variants={cardVariants}
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 cursor-pointer hover:shadow-2xl hover:border-indigo-500 transform transition duration-300 hover:scale-[1.02]"
        >
            <div className="flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-indigo-50 border-4 border-indigo-200 text-indigo-700 transition duration-300 group-hover:bg-indigo-700 group-hover:text-white">
                <IconWrapper iconName={icon} size={28} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
        </motion.div>
    );
};

const RequirementItem: FC<RequirementItemProps> = ({ title, icon }) => {
    return (
        <motion.li
            variants={fadeInVariants}
            className="flex items-start space-x-3 p-3 rounded-lg bg-white shadow-sm border border-gray-100 hover:bg-indigo-50 transition duration-150 transform hover:translate-x-1"
        >
            <IconWrapper iconName={icon} size={20} className="text-indigo-700 flex-shrink-0 mt-1" />
            <span className="text-gray-800 font-medium">{title}</span>
        </motion.li>
    );
};

const TutorialCard: FC<TutorialCardProps> = ({ title, desc, youtubeId }) => {
    const videoUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

    return (
        <motion.a
            variants={cardVariants}
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full rounded-xl overflow-hidden shadow-xl transition duration-300 hover:shadow-2xl hover:ring-4 ring-indigo-500/50 cursor-pointer"
        >
            <div className="relative aspect-video">
                {/* Imagen Placeholder para Video */}
                <img src={VIDEO_THUMBNAIL_URL} alt={`Thumbnail for ${title}`} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { e.currentTarget.onerror = null; e.currentTarget.src = VIDEO_THUMBNAIL_URL; }} />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-indigo-700/50 transition-colors">
                    <motion.div
                        className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center text-indigo-700"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        <Play size={32} fill="currentColor" />
                    </motion.div>
                </div>
            </div>
            <div className="p-4 bg-white border-t border-gray-100">
                <h4 className="text-base font-bold text-gray-800 mb-1 group-hover:text-indigo-700 transition duration-150">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
            </div>
        </motion.a>
    );
};

const ModuleCard: FC<ModuleCardProps> = ({ title, url }) => (
    <div className="flex-shrink-0 w-64 h-40 rounded-xl shadow-lg border border-indigo-200 relative overflow-hidden group transform transition duration-300 hover:shadow-2xl hover:scale-[1.03]">
        <img
            src={url}
            alt={title}
            className="w-full h-full object-cover transition duration-300 group-hover:scale-110 blur-[1px] group-hover:blur-none"
            onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/600x400/CCCCCC/000000?text=Error+Loading+Image'; }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-indigo-700/60 group-hover:bg-indigo-700/40 transition-colors">
            <span className="text-xl font-extrabold text-white z-10 p-2 text-center uppercase tracking-wider drop-shadow-lg">
                {title}
            </span>
        </div>
    </div>
);

const CompanyLogo: FC<{ index: number }> = ({ index }) => {
    const logoUrl = `https://placehold.co/128x128/D8D8F5/6528F7?text=LOGO+${index}`;
    return (
        <div className="flex-shrink-0 w-32 h-32 bg-white rounded-full shadow-lg border-4 border-indigo-100 flex items-center justify-center overflow-hidden transform transition duration-300 hover:scale-110 hover:shadow-xl">
            <img 
                src={logoUrl} 
                alt={`Logo de Empresa ${index}`} 
                className="w-full h-full object-cover" 
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/128x128/D8D8F5/6528F7?text=LOGO+'; }}
            />
        </div>
    );
};

// ====================================================================
//                             5. LAYOUT COMPONENTS
// ====================================================================

const Header: FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false); // Tipado explícito

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-indigo-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
                {/* Logo/Title */}
                <a href="#hero" className="text-2xl font-extrabold text-indigo-700 flex items-center gap-2 transform transition duration-300 hover:scale-[1.02]">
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
                        href="#"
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

            {/* Mobile Menu Dropdown con Framer Motion */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-white shadow-xl border-t border-gray-100 absolute w-full"
                    >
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
                                href="#"
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-center mt-4 px-4 py-3 font-bold rounded-full bg-indigo-700 text-white shadow-md hover:bg-indigo-500 transition duration-300 uppercase"
                            >
                                ¡Elige tu plan!
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

const HeroSection: FC = () => (
    <section id="hero" className="hero-section relative overflow-hidden pt-24 pb-32 min-h-screen flex items-center bg-gradient-to-br from-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content (Text and CTA) */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center md:text-left"
            >
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-snug text-gray-900 mb-4">
                    ¡DIGITALÍZATE CON <span className="text-indigo-700 transform inline-block hover:scale-105 transition-transform">FLOAP!</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto md:mx-0">
                    Toda la información de tu empresa... **¡EN UN SOLO LUGAR!** Un solo link, infinitas posibilidades.
                </p>
                <a
                    href="#"
                    className="inline-block px-10 py-4 text-xl font-bold rounded-full bg-indigo-700 text-white shadow-2xl shadow-indigo-700/50 hover:bg-indigo-600 transition duration-300 transform hover:scale-[1.05] uppercase tracking-wide"
                >
                    CONSIGUE TU TARJETA DIGITAL
                </a>
            </motion.div>

            {/* Right Content (Mockup/Image Placeholder) */}
            <motion.div
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center md:justify-end relative"
            >
                {/* Mockup de teléfono con estilo elegante */}
                <div className="w-full max-w-sm h-[30rem] border-[12px] border-gray-900 bg-gray-900 rounded-[3rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img
                        src={PHONE_MOCKUP_URL}
                        alt="Mockup de Tarjeta Digital Floap en un móvil"
                        className="w-full h-full object-cover rounded-[2.2rem]"
                        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { e.currentTarget.onerror = null; e.currentTarget.src = PHONE_MOCKUP_URL; }}
                    />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-2 bg-gray-700 rounded-full"></div>
                </div>
            </motion.div>
        </div>
    </section>
);

const BenefitsSection: FC = () => (
    <section id="beneficios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="BENEFICIOS CLAVE" subtitle="Una herramienta, múltiples funcionalidades" />
            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ staggerChildren: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            >
                {BENEFIT_ITEMS.map((item, index) => (
                    // Aseguramos que los props cumplen con la interfaz BenefitCardProps
                    <BenefitCard key={index} {...item} />
                ))}
            </motion.div>
        </div>
    </section>
);

const ModulesSection: FC = () => (
    <section id="modulos" className="py-24 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="MÓDULOS DE FLOAP" subtitle="Potencia tu negocio con funcionalidades especializadas" />

            {/* Módulos Carrousel Mockup (con scroll horizontal mejorado) */}
            <div className="space-y-16">
                <div className="flex space-x-6 py-4 overflow-x-auto snap-x snap-mandatory scroll-smooth-x justify-start md:justify-center p-2 rounded-xl">
                    {MODULES.map((module, index) => (
                        <div key={index} className="snap-center">
                            <ModuleCard title={module.title} url={module.url} />
                        </div>
                    ))}
                </div>

                <SectionTitle title="EMPRESAS QUE CONFÍAN EN FLOAP" subtitle="Nuestros clientes nos avalan" />

                {/* Empresas Carousel Mockup (efecto de carrusel infinito simulado con más logos) */}
                <div className="relative overflow-hidden py-4">
                    <div className="flex space-x-8 animate-scroll-logos">
                        {/* Duplicamos para simular un carrusel que se repite */}
                        {Array(COMPANY_LOGOS).fill(null).map((_, index) => (
                            <CompanyLogo key={`logo-1-${index}`} index={index + 1} />
                        ))}
                        {Array(COMPANY_LOGOS).fill(null).map((_, index) => (
                            <CompanyLogo key={`logo-2-${index}`} index={index + 1} />
                        ))}
                    </div>
                </div>
                {/* NEW: Añadir keyframes en un archivo CSS o usar un enfoque como este para el scroll: 
                <style jsx global>{`
                  @keyframes scroll-logos {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                  }
                  .animate-scroll-logos {
                    animation: scroll-logos 30s linear infinite;
                    width: max-content;
                  }
                `}</style>
                Asumo que el usuario puede añadir un poco de CSS para el keyframe si usa una librería como styled-components o un CSS global.
                */}
            </div>
        </div>
    </section>
);

const RequirementsSection: FC = () => (
    <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="REQUISITOS PARA TU TARJETA DIGITAL" subtitle="Lo que necesitamos para empezar a trabajar" />
            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ staggerChildren: 0.05 }}
                className="grid md:grid-cols-2 gap-x-12 gap-y-6 bg-gray-50 p-6 md:p-10 rounded-3xl shadow-2xl border-4 border-indigo-100"
            >
                <ul className="list-none space-y-3">
                    {REQUIREMENTS_ITEMS.slice(0, 6).map((item, index) => (
                        <RequirementItem key={index} {...item} />
                    ))}
                </ul>
                <ul className="list-none space-y-3">
                    {REQUIREMENTS_ITEMS.slice(6).map((item, index) => (
                        <RequirementItem key={index + 6} {...item} />
                    ))}
                </ul>
            </motion.div>
        </div>
    </section>
);

const TutorialsSection: FC = () => (
    <section id="tutoriales" className="py-24 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle title="VIDEOS TUTORIALES" subtitle="Aprende a usar tu tarjeta digital en minutos" />
            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ staggerChildren: 0.15 }}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
                {TUTORIAL_VIDEOS.map((video, index) => (
                    <TutorialCard key={index} {...video} />
                ))}
            </motion.div>
            <div className="text-center mt-16">
                <a
                    href="https://www.youtube.com/@Floapserviciostecnologicos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-8 py-4 text-lg font-bold rounded-full bg-indigo-700 text-white shadow-xl hover:bg-red-600 transition duration-300 transform hover:scale-105"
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
                        <li><a href="#" className="text-gray-300 hover:text-indigo-300 transition duration-150 text-sm">Planes y Precios</a></li>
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
                        {/* Para TikTok, usamos el icono genérico de Zap como placeholder si no está disponible */}
                        <SocialIcon href="https://www.tiktok.com/@floap_bolivia" Icon={Zap} title="TikTok" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                <div className="text-center md:text-left mb-2 md:mb-0">
                    &copy; {new Date().getFullYear()} FloAp Servicios Tecnológicos. Todos los derechos reservados.
                </div>
                <div className="flex space-x-4">
                    <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
                    <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
                </div>
            </div>
        </div>
    </footer>
);

// Helper para iconos sociales
const SocialIcon: FC<{ href: string, Icon: typeof QrCode, title?: string }> = ({ href, Icon, title }) => (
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
//                             6. APLICACIÓN PRINCIPAL
// ====================================================================

const App: FC = () => {
    return (
        // Uso de min-h-screen y font-sans como base
        <div className="min-h-screen bg-gray-50 font-sans antialiased">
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