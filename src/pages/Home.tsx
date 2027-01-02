import { useState, useEffect, useRef } from 'react';
import {
    Waves, ArrowRight, Check,
    Users, MapPin, MessageCircle, Youtube, Activity, CalendarCheck, FileDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { client } from '../sanity';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { Newsletter } from '../components/Newsletter';
import { useSEO } from '../hooks/useSEO';
import { DIGITAL_PRODUCTS } from '../config/products';

type GoalId = 'online' | 'presencial' | 'pdf' | 'swimtific';

const HERO_GOALS: { id: GoalId; label: string }[] = [
    { id: 'online', label: 'Entrenador personal online' },
    { id: 'presencial', label: 'Clases en Cabrils / Maresme' },
    { id: 'pdf', label: 'Travesía 3K–5K por mi cuenta' },
    { id: 'swimtific', label: 'Analizar mis datos de reloj' },
];

const heroImages = [
    '/carrusel-1.jpg',
    '/carrusel-2.jpg',
    '/carrusel-3.jpg',
    '/carrusel-4.jpg',
    '/carrusel-5.jpg'
];

export const Home = () => {
    const homeSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Servicios de entrenamiento de natación y aguas abiertas",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Planes de entrenamiento online y mixtos",
                "url": "https://entrenamientoaguasabiertas.com/servicios/plan-entrenamiento-online-o-mixto"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Pack Progreso Trimestral (5+1) · Piscina de Cabrils",
                "url": "https://entrenamientoaguasabiertas.com/servicios/pack-progreso-trimestral"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Clínics presenciales de aguas abiertas",
                "url": "https://entrenamientoaguasabiertas.com/servicios/clinics-presenciales"
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": "Asesoría de entrenamiento",
                "url": "https://entrenamientoaguasabiertas.com/servicios/asesoramiento-entrenamiento"
            },
            {
                "@type": "ListItem",
                "position": 5,
                "name": "Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF",
                "url": "https://entrenamientoaguasabiertas.com/servicios/plan-12-semanas-3k-5k"
            }
        ]
    };

    useSEO({
        title: 'Entrenador de Aguas Abiertas y Natación Online y en Barcelona (Maresme) | Sergi Swim Coach',
        description: 'Entrenador olímpico en París 2024 y técnico en más de 5 Campeonatos del Mundo. Entrenamiento personalizado de aguas abiertas y natación para todos los niveles en Cabrils, Mataró, El Maresme y online.',
        canonical: 'https://entrenamientoaguasabiertas.com/',
        schema: homeSchema
    });

    const [servicesData, setServicesData] = useState([]);
    const [testimonialsData, setTestimonialsData] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedGoal, setSelectedGoal] = useState<GoalId>('online');
    const dockRef = useRef<HTMLDivElement | null>(null);
    
    // State to track which images failed to load, avoiding unsafe manual DOM mutations
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

    const handleSelectGoal = (goalId: GoalId) => {
        setSelectedGoal(goalId);
        const track = dockRef.current;
        if (!track || track.scrollWidth <= track.clientWidth) return;
        const card = track.querySelector<HTMLElement>(`[data-goal-card="${goalId}"]`);
        if (!card) return;
        const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollTo({ left: Math.max(0, targetLeft), behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    const heroProducts = [
        {
            id: 'online' as GoalId,
            badge: 'MÁS POPULAR',
            title: 'Plan Online Individualizado',
            price: 'Desde 60 €/mes',
            desc: 'Seguimiento 1 a 1 adaptado a tus horarios, nivel y objetivo + app.',
            cta: 'Ver plan online',
            href: '/servicios/plan-entrenamiento-online-o-mixto',
            external: false,
            icon: <Users size={18} />,
        },
        {
            id: 'presencial' as GoalId,
            badge: '1 SESIÓN GRATIS',
            title: 'Pack Presencial (5+1)',
            price: '300 € · 50 €/sesión',
            desc: '6 sesiones de 1 h en Piscina de Cabrils. Sin entrada del entrenador.',
            cta: 'Ver pack 5+1',
            href: '/servicios/pack-progreso-trimestral',
            external: false,
            icon: <CalendarCheck size={18} />,
        },
        {
            id: 'pdf' as GoalId,
            badge: 'NUEVO · PDF',
            title: 'Plan 12 Semanas 3K–5K',
            price: `${DIGITAL_PRODUCTS.plan12Semanas3k5k.price} € pago único`,
            desc: '36 sesiones descargables (121.500 m) con test CSS y vídeos técnicos.',
            cta: 'Ver plan PDF',
            href: '/servicios/plan-12-semanas-3k-5k',
            external: false,
            icon: <FileDown size={18} />,
        },
        {
            id: 'swimtific' as GoalId,
            badge: '14 DÍAS GRATIS',
            title: 'App Swimtific',
            price: 'Prueba gratuita',
            desc: 'Conecta Garmin, Polar o Strava y analiza tu carga y progreso.',
            cta: 'Probar Swimtific',
            href: 'https://swimtific.com',
            external: true,
            icon: <Activity size={18} />,
        },
    ];

    // Carousel interval loop
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Load real data from Sanity
    useEffect(() => {
        client.fetch(`*[_type == "service"]`).then(setServicesData).catch(console.error);
        client.fetch(`*[_type == "testimonial"]{
            _id,
            quote,
            authorName,
            authorInitials,
            authorDetails,
            "imageUrl": image.asset->url
        }`).then(setTestimonialsData).catch(console.error);
    }, []);

    // Achievements map for testimonials
    const achievementsMap: Record<string, string> = {
        'Pere Dalmau': '🏅 Cruces y Travesías de 30 km',
        'César Palomeque': '🏊 Finisher Batalla de Rande (27 km)'
    };

    return (
        <>
            {/* HERO SECTION */}
            <section className="hero" id="inicio" style={{ minHeight: '92vh', position: 'relative', overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center' }}>
                {heroImages.map((src, index) => (
                    <img
                        key={src}
                        src={src}
                        alt={`Entrenamiento de aguas abiertas y natación con Sergi García ${index + 1}`}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding={index === 0 ? 'sync' : 'async'}
                        fetchPriority={index === 0 ? 'high' : 'low'}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                            opacity: currentImageIndex === index ? 1 : 0,
                            transition: 'opacity 1.8s ease-in-out, transform 9s ease-out',
                            transform: currentImageIndex === index ? 'scale(1.05)' : 'scale(1.01)',
                            zIndex: 0
                        }}
                    />
                ))}

                {/* Integration overlay gradient */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: `
                            radial-gradient(ellipse at 50% 40%, rgba(15, 23, 42, 0.1) 0%, rgba(2, 6, 23, 0.5) 60%, rgba(2, 6, 23, 0.95) 100%),
                            linear-gradient(to bottom, rgba(2, 6, 23, 0.2) 0%, rgba(2, 6, 23, 0.5) 50%, rgba(2, 6, 23, 0.95) 100%)
                        `,
                        zIndex: 1
                    }}
                ></div>
                
                <div className="hero-cro-container">
                    <div className="hero-content">
                        <div className="hero-cred-row fade-in-up">
                            <span className="hero-cred-pill">🏅 Entrenador Olímpico París 2024</span>
                            <span className="hero-cred-pill">🌍 +5 Campeonatos del Mundo</span>
                            <span className="hero-cred-pill accent">🏊 Todos los niveles · Presencial y Online</span>
                        </div>

                        <h1 className="fade-in-up delay-1" style={{ fontSize: 'clamp(2.15rem, 4.6vw, 3.65rem)', lineHeight: '1.1', marginBottom: '0.85rem', textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>
                            Entrenamiento de Aguas Abiertas <span className="text-gradient">y Natación</span>
                        </h1>
                        <p className="fade-in-up delay-2" style={{ fontSize: '1.04rem', color: '#cbd5e1', margin: '0 auto', lineHeight: '1.5', maxWidth: '680px', textShadow: '0 2px 10px rgba(0,0,0,0.45)' }}>
                            Metodología de alto rendimiento adaptada a tu nivel en Cabrils, El Maresme y online. Elige cómo quieres empezar hoy:
                        </p>

                        <div className="hero-goal-section fade-in-up delay-2">
                            <div className="hero-goal-label" id="hero-goal-heading">
                                ¿Cuál es tu objetivo hoy?
                            </div>
                            <div className="hero-goal-selector" role="group" aria-labelledby="hero-goal-heading">
                                {HERO_GOALS.map((goal) => {
                                    const active = selectedGoal === goal.id;
                                    return (
                                        <button
                                            key={goal.id}
                                            type="button"
                                            className="hero-goal-pill"
                                            aria-pressed={active}
                                            onClick={() => handleSelectGoal(goal.id)}
                                        >
                                            {active && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                                            <span>{goal.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div
                                ref={dockRef}
                                className="hero-products-dock"
                                role="region"
                                aria-roledescription="carrusel"
                                aria-label="Productos destacados"
                            >
                                {heroProducts.map((product, index) => {
                                    const highlighted = selectedGoal === product.id;
                                    const cardClass = `hero-product-card${highlighted ? ' is-highlighted' : ''}`;
                                    const content = (
                                        <>
                                            <div className="hero-product-card-top">
                                                <span className="hero-product-icon" aria-hidden="true">
                                                    {product.icon}
                                                </span>
                                                <span className="hero-product-badge">
                                                    {product.badge}
                                                </span>
                                            </div>
                                            <h3 className="hero-product-title">{product.title}</h3>
                                            <div className="hero-product-price">{product.price}</div>
                                            <p className="hero-product-desc">{product.desc}</p>
                                            <span className="hero-product-cta">
                                                {product.cta} <ArrowRight size={15} aria-hidden="true" />
                                            </span>
                                        </>
                                    );

                                    if (product.external) {
                                        return (
                                            <a
                                                key={product.id}
                                                href={product.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={cardClass}
                                                data-goal-card={product.id}
                                                role="group"
                                                aria-roledescription="diapositiva"
                                                aria-label={`${index + 1} de ${heroProducts.length}: ${product.title}`}
                                            >
                                                {content}
                                            </a>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={product.id}
                                            to={product.href}
                                            className={cardClass}
                                            data-goal-card={product.id}
                                            role="group"
                                            aria-roledescription="diapositiva"
                                            aria-label={`${index + 1} de ${heroProducts.length}: ${product.title}`}
                                        >
                                            {content}
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="hero-secondary-row">
                                <Link to="/contacto" className="hero-secondary-link">
                                    ¿No sabes cuál encaja contigo? Escríbeme y te ayudo <ArrowRight size={14} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress Indicators */}
                <div className="indicator-container">
                    {heroImages.map((_, index) => (
                        <div 
                            key={index} 
                            className={`indicator-bar ${currentImageIndex === index ? 'active' : ''}`}
                            onClick={() => setCurrentImageIndex(index)}
                        >
                            <div className="indicator-progress"></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="section" id="servicios">
                <div className="container">
                    <RevealOnScroll>
                        <div style={{ textAlign: 'center' }}>
                            <h2 className="section-title">Servicios de <span className="text-gradient">Tecnificación y Alto Rendimiento</span></h2>
                            <p className="section-subtitle">Programas científicos adaptados a tus objetivos reales.</p>
                        </div>
                    </RevealOnScroll>

                    <div className="services-grid">
                        {servicesData.length > 0 ? (
                            <>
                                {servicesData.map((service: any, index: number) => {
                                    const renderIcon = () => {
                                        if (service.icon === 'Users') return <Users size={28} />;
                                        if (service.icon === 'MapPin') return <MapPin size={28} />;
                                        return <MessageCircle size={28} />;
                                    };
                                    const getBadge = (title: string) => {
                                        if (title.toLowerCase().includes('plan')) return 'ONLINE';
                                        if (title.toLowerCase().includes('clínic')) return 'PRESENCIAL';
                                        return 'INDIVIDUAL';
                                    };

                                    return (
                                        <RevealOnScroll key={service._id || index} className={`delay-${(index % 3) + 1}`}>
                                            <Link to={`/servicios/${service.slug?.current || service.slug || ''}`} className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div className="service-icon">{renderIcon()}</div>
                                                    <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#94a3b8', letterSpacing: '0.05em' }}>
                                                        {getBadge(service.title)}
                                                    </span>
                                                </div>
                                                <h3>{service.title}</h3>
                                                <p>{service.description}</p>
                                                <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                                    {service.linkText || 'Saber más'} <ArrowRight size={16} />
                                                </span>
                                            </Link>
                                        </RevealOnScroll>
                                    );
                                })}
                                <RevealOnScroll className="delay-1">
                                    <Link to="/servicios/pack-progreso-trimestral" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><CalendarCheck size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PRESENCIAL · 5+1
                                            </span>
                                        </div>
                                        <h3>Pack Progreso Trimestral (5+1)</h3>
                                        <p>5 sesiones presenciales de 1 h + 1 gratis en la piscina de Cabrils por 300€ (50€/sesión). Sin entrada del entrenador y con validez de 3 meses.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Ver pack trimestral <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>
                                <RevealOnScroll className="delay-2">
                                    <Link to="/servicios/plan-12-semanas-3k-5k" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><FileDown size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PDF · 39 €
                                            </span>
                                        </div>
                                        <h3>Plan 12 Semanas 3K–5K (PDF)</h3>
                                        <p>36 sesiones descargables (121.500 m) con test CSS, zonas de intensidad, glosario técnico y vídeos en YouTube. Pago único sin cuotas.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Ver plan descargable <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>
                                <RevealOnScroll className="delay-1">
                                    <a href="https://swimtific.com" target="_blank" rel="noopener noreferrer" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><Activity size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PLATAFORMA
                                            </span>
                                        </div>
                                        <h3>Swimtific</h3>
                                        <p>Nuestra plataforma avanzada de análisis de entrenamientos. Conecta tus dispositivos (Garmin, Polar, Strava) y analiza tu carga de entrenamiento.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Probar 14 días gratis <ArrowRight size={16} />
                                        </span>
                                    </a>
                                </RevealOnScroll>
                            </>
                        ) : (
                            <>
                                <RevealOnScroll className="delay-1">
                                    <Link to="/servicios/plan-entrenamiento-online-o-mixto" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><Users size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#94a3b8', letterSpacing: '0.05em' }}>
                                                ONLINE
                                            </span>
                                        </div>
                                        <h3>Planes de entrenamiento</h3>
                                        <p>Preparación individualizada o en grupo. Diseñados científicamente adaptándose a tus horarios, objetivos de mar y ritmo.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Ver planes <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-2">
                                    <Link to="/servicios/clinics-presenciales" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><MapPin size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#94a3b8', letterSpacing: '0.05em' }}>
                                                PRESENCIAL
                                            </span>
                                        </div>
                                        <h3>Clínics presenciales</h3>
                                        <p>Sesiones técnicas intensivas en el mar. Grabación subacuática HD, análisis de brazada, corrección en directo y seguridad.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Reservar clínic <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-3">
                                    <Link to="/servicios/pack-progreso-trimestral" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><CalendarCheck size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PRESENCIAL · 5+1
                                            </span>
                                        </div>
                                        <h3>Pack Progreso Trimestral (5+1)</h3>
                                        <p>5 sesiones presenciales de 1 h + 1 gratis en la piscina de Cabrils por 300€ (50€/sesión). Sin entrada del entrenador y con validez de 3 meses.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Ver pack trimestral <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-3">
                                    <Link to="/servicios/plan-12-semanas-3k-5k" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><FileDown size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PDF · 39 €
                                            </span>
                                        </div>
                                        <h3>Plan 12 Semanas 3K–5K (PDF)</h3>
                                        <p>36 sesiones descargables (121.500 m) con test CSS, zonas de intensidad, glosario técnico y vídeos en YouTube. Pago único sin cuotas.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Ver plan descargable <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-3">
                                    <Link to="/servicios/asesoramiento-entrenamiento" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><MessageCircle size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#94a3b8', letterSpacing: '0.05em' }}>
                                                CONSULTA
                                            </span>
                                        </div>
                                        <h3>Asesoría de entrenamiento</h3>
                                        <p>Sesión individual para resolver tus dudas sobre material técnico, alimentación, ritmo cardíaco y estrategia de travesías.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Consultar dudas <ArrowRight size={16} />
                                        </span>
                                    </Link>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-4">
                                    <a href="https://swimtific.com" target="_blank" rel="noopener noreferrer" className="service-card glass" style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div className="service-icon"><Activity size={28} /></div>
                                            <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.25)', padding: '0.2rem 0.6rem', borderRadius: '6px', color: '#00f2fe', letterSpacing: '0.05em' }}>
                                                PLATAFORMA
                                            </span>
                                        </div>
                                        <h3>Swimtific</h3>
                                        <p>Nuestra plataforma avanzada de análisis de entrenamientos. Conecta tus dispositivos (Garmin, Polar, Strava) y analiza tu carga de entrenamiento.</p>
                                        <span className="text-gradient" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            Probar 14 días gratis <ArrowRight size={16} />
                                        </span>
                                    </a>
                                </RevealOnScroll>
                            </>
                        )}
                    </div>

                    {/* YOUTUBE BLOCK */}
                    <RevealOnScroll className="delay-2">
                        <div className="youtube-cinema-card">
                            <div style={{ display: 'inline-flex', alignItems: 'center', justifySelf: 'center', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', color: '#ef4444', padding: '0.35rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1.5rem', gap: '0.4rem' }}>
                                <Youtube size={14} fill="#ef4444" /> Canal de YouTube
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '2rem', color: 'white' }}>Formación y técnica gratuita en vídeo</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>Descubre tutoriales, análisis de brazadas de élite y consejos de seguridad para dominar la natación en mar abierto.</p>
                            <a href="https://www.youtube.com/channel/UC6-Hg55x3IAfAY_NcOkouAg" target="_blank" rel="noreferrer" className="btn youtube-btn-neon">
                                <Youtube size={20} /> Ver clases en YouTube
                            </a>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="section testimonials" id="testimonios" style={{ background: 'linear-gradient(to bottom, transparent, rgba(0, 242, 254, 0.02) 50%, transparent 100%)' }}>
                <div className="container">
                    <RevealOnScroll>
                        <div style={{ textAlign: 'center' }}>
                            <h2 className="section-title"><span className="text-gradient">Sergi García:</span> Tu Coach de Aguas Abiertas</h2>
                            <p className="section-subtitle">Conoce el impacto real y las travesías completadas por nuestros deportistas.</p>
                        </div>
                    </RevealOnScroll>

                    <div className="testimonial-grid">
                        {testimonialsData.length > 0 ? (
                            testimonialsData.map((testim: any, index: number) => {
                                const hasFailed = failedImages[testim._id];
                                return (
                                    <RevealOnScroll key={testim._id || index} className={`delay-${(index % 3) + 1}`}>
                                        <div className="testimonial-card glass">
                                            <Waves className="quote-icon" size={50} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'rgba(0, 242, 254, 0.05)' }} />
                                            <p className="testimonial-text" style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '2rem', color: '#e2e8f0', position: 'relative' }}>
                                                "{testim.quote}"
                                            </p>
                                            <div className="testimonial-author">
                                                <div className="testimonial-avatar-wrapper">
                                                    {testim.imageUrl && !hasFailed ? (
                                                        <img 
                                                            src={testim.imageUrl} 
                                                            alt={testim.authorName} 
                                                            onError={() => setFailedImages(prev => ({ ...prev, [testim._id]: true }))}
                                                        />
                                                    ) : (
                                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: '#020617', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                                            {testim.authorInitials || 'AN'}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="author-info" style={{ marginLeft: '1rem' }}>
                                                    <h4 style={{ color: 'white', margin: 0 }}>{testim.authorName}</h4>
                                                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{testim.authorDetails}</span>
                                                    <br />
                                                    {achievementsMap[testim.authorName] && (
                                                        <span className="achievement-tag">
                                                            {achievementsMap[testim.authorName]}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </RevealOnScroll>
                                );
                            })
                        ) : (
                            <>
                                <RevealOnScroll className="delay-1">
                                    <div className="testimonial-card glass">
                                        <Waves className="quote-icon" size={50} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'rgba(0, 242, 254, 0.05)' }} />
                                        <p className="testimonial-text" style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '2rem', color: '#e2e8f0', position: 'relative' }}>
                                            "Sergi introdujo unas pautas de entrenamiento distintas y desconocidas para mí. Me inculcó una motivación extra que hizo mejorar mi rendimiento en piscina y en el mar. He logrado travesías de hasta 30Km."
                                        </p>
                                        <div className="testimonial-author">
                                            <div className="testimonial-avatar-wrapper">
                                                {!failedImages['dalmau'] ? (
                                                    <img 
                                                        src="/dalmau.jpg" 
                                                        alt="Pere Dalmau" 
                                                        onError={() => setFailedImages(prev => ({ ...prev, dalmau: true }))}
                                                    />
                                                ) : (
                                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: '#020617', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                                        PD
                                                    </div>
                                                )}
                                            </div>
                                            <div className="author-info" style={{ marginLeft: '1rem' }}>
                                                <h4 style={{ color: 'white', margin: 0 }}>Pere Dalmau, 58</h4>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Ingeniero Industrial, Mataró</span>
                                                <br />
                                                <span className="achievement-tag">
                                                    🏅 Cruces y Travesías de 30 km
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-2">
                                    <div className="testimonial-card glass">
                                        <Waves className="quote-icon" size={50} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'rgba(0, 242, 254, 0.05)' }} />
                                        <p className="testimonial-text" style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '2rem', color: '#e2e8f0', position: 'relative' }}>
                                            "Sergi fue el entrenador en el que confié para mi preparación en el ciclo olímpico de 2016 a 2020. Mejoré todas mis marcas y me proclamé Campeón de España en 10Km. Sin él no lo hubiera conseguido."
                                        </p>
                                        <div className="testimonial-author">
                                            <div className="testimonial-avatar-wrapper">
                                                {!failedImages['guillem'] ? (
                                                    <img 
                                                        src="/guillem.jpg" 
                                                        alt="Guillem Pujol" 
                                                        onError={() => setFailedImages(prev => ({ ...prev, guillem: true }))}
                                                    />
                                                ) : (
                                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: '#020617', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                                        GP
                                                    </div>
                                                )}
                                            </div>
                                            <div className="author-info" style={{ marginLeft: '1rem' }}>
                                                <h4 style={{ color: 'white', margin: 0 }}>Guillem Pujol, 25</h4>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Estudiante CAFE, Blanes</span>
                                                <br />
                                                <span className="achievement-tag">
                                                    🏆 Campeón de España (10 km)
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </RevealOnScroll>

                                <RevealOnScroll className="delay-3">
                                    <div className="testimonial-card glass">
                                        <Waves className="quote-icon" size={50} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: 'rgba(0, 242, 254, 0.05)' }} />
                                        <p className="testimonial-text" style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '2rem', color: '#e2e8f0', position: 'relative' }}>
                                            "Quería nadar la Batalla de Rande (27Km) y encontré a Sergi. Planificó mi día a día con adaptación a mi disponibilidad y feedback diario. Completé el reto y además disfruté muchísimo de la prueba."
                                        </p>
                                        <div className="testimonial-author">
                                            <div className="testimonial-avatar-wrapper">
                                                {!failedImages['cesar'] ? (
                                                    <img 
                                                        src="/cesar.jpg" 
                                                        alt="César Palomeque" 
                                                        onError={() => setFailedImages(prev => ({ ...prev, cesar: true }))}
                                                    />
                                                ) : (
                                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', color: '#020617', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                                        CP
                                                    </div>
                                                )}
                                            </div>
                                            <div className="author-info" style={{ marginLeft: '1rem' }}>
                                                <h4 style={{ color: 'white', margin: 0 }}>César Palomeque, 45</h4>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Policia Local, Ávila</span>
                                                <br />
                                                <span className="achievement-tag">
                                                    🏊 Finisher Batalla de Rande (27 km)
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </RevealOnScroll>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* LEAD MAGNET SECTION */}
            <section className="section" id="guia-gratuita" style={{ paddingTop: '1rem', paddingBottom: '2rem' }}>
                <div className="container" style={{ maxWidth: '900px' }}>
                    <RevealOnScroll>
                        <Newsletter />
                    </RevealOnScroll>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="section">
                <div className="container">
                    <RevealOnScroll>
                        <div className="cta-box text-center" style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', marginBottom: '1.5rem' }}>Empieza a entrenar <span className="text-gradient">hoy conmigo</span></h2>
                            <p style={{ fontSize: '1.1rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 2.5rem' }}>Hablemos de tus metas en el agua, evalúemos tu técnica y tracemos un plan científico a tu medida.</p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <Link to="/contacto" className="btn btn-primary" style={{ padding: '1rem 2.2rem', textDecoration: 'none' }}>
                                    Enviar Mensaje <MessageCircle size={18} />
                                </Link>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>
        </>
    );
};
