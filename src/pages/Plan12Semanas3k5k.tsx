import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Tag,
    Calendar,
    Waves,
    FileDown,
    ShieldCheck,
    CreditCard,
    Sparkles,
    MessageCircle,
    PlayCircle,
    Activity,
    Target,
    Award,
    XCircle,
} from 'lucide-react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { useSEO } from '../hooks/useSEO';
import { DIGITAL_PRODUCTS } from '../config/products';

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div style={{ marginBottom: '1rem', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '0.75rem', overflow: 'hidden' }}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1.25rem',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                }}
            >
                <span>{question}</span>
                {isOpen ? (
                    <ChevronUp size={20} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                ) : (
                    <ChevronDown size={20} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                )}
            </button>
            {isOpen && (
                <div style={{ padding: '0 1.25rem 1.25rem', background: 'rgba(255, 255, 255, 0.02)', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                    {answer}
                </div>
            )}
        </div>
    );
};

interface MacroWeek {
    week: number;
    phase: string;
    volume: number;
    color: string;
    bg: string;
    border: string;
}

const MACROCICLO: MacroWeek[] = [
    { week: 1, phase: 'Ajuste', volume: 8100, color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.3)' },
    { week: 2, phase: 'Ajuste', volume: 8400, color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.3)' },
    { week: 3, phase: 'Carga *', volume: 9200, color: '#4ade80', bg: 'rgba(74, 222, 128, 0.12)', border: 'rgba(74, 222, 128, 0.3)' },
    { week: 4, phase: 'Valoración (Test CSS)', volume: 8600, color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.14)', border: 'rgba(96, 165, 250, 0.35)' },
    { week: 5, phase: 'Carga **', volume: 11000, color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.3)' },
    { week: 6, phase: 'Carga **', volume: 12100, color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.3)' },
    { week: 7, phase: 'Carga **', volume: 11800, color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.3)' },
    { week: 8, phase: 'Recuperación', volume: 9000, color: '#cbd5e1', bg: 'rgba(148, 163, 184, 0.14)', border: 'rgba(148, 163, 184, 0.3)' },
    { week: 9, phase: 'Carga ***', volume: 12000, color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.12)', border: 'rgba(45, 212, 191, 0.3)' },
    { week: 10, phase: 'Carga ***', volume: 12500, color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.12)', border: 'rgba(45, 212, 191, 0.3)' },
    { week: 11, phase: 'Carga ***', volume: 12700, color: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.12)', border: 'rgba(45, 212, 191, 0.3)' },
    { week: 12, phase: 'Activación / Competición', volume: 6100, color: '#f87171', bg: 'rgba(248, 113, 113, 0.14)', border: 'rgba(248, 113, 113, 0.35)' },
];

const MAX_VOLUME = 12700;
const formatMeters = (value: number) => `${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} m`;

const HIGHLIGHTS = [
    '36 sesiones listas para llevar a la piscina con registro semanal',
    'Guía de uso, material necesario y glosario (AEL, AEM, UAN, AEI, VEL, WP)',
    'Test de Velocidad Crítica (CSS) en Semana 4 con fórmula y tabla de ritmos',
    'Vídeos técnicos en YouTube clicables directamente desde el PDF',
    'Salidas fijas (@) y alternativa de descanso fijo (d/) en cada bloque',
    'Bonus: cupón de 15 € de dto. (PLAN3K5K) en tu 1.er mes de Plan Online o Mixto',
];

const FAQS = [
    {
        question: '¿Qué nivel mínimo necesito para seguir este plan?',
        answer: 'Está pensado para nadadores adultos con técnica básica de crol capaces de completar 1.500–2.000 m continuos en piscina. El plan arranca en 8.100 m/semana (2.500–3.000 m por sesión) y progresa hasta 12.700 m en la semana pico; si alguna sesión te resulta muy exigente, en la guía te explico cómo reducir el 15–20 % manteniendo la estructura y los descansos.',
    },
    {
        question: '¿Qué material necesito?',
        answer: 'Para aprovechar al máximo las 36 sesiones necesitarás pull buoy, palas (medianas y, opcionalmente, pequeñas para ejercicios de técnica), aletas cortas, tuba frontal (snorkel), gafas cómodas y acceso al reloj de pared o un reloj GPS para controlar tiempos y descansos.',
    },
    {
        question: '¿Cómo adapto los tiempos de salida (@) si nado más lento o más rápido?',
        answer: 'Las salidas fijas (@55", @1\'50", etc.) son orientativas para un ritmo base en torno a 1:40–1:45/100 m. Todas las series incluyen la alternativa de descanso fijo (d/15", d/20", etc.) y en la Semana 4 harás el Test CSS (200 m + 400 m) con una tabla práctica para clavar tus propios ritmos AEL, AEM, UAN y AEI.',
    },
    {
        question: '¿Cómo recibo el PDF una vez realizado el pago?',
        answer: 'Una vez completado el pago seguro a través de Stripe (tarjeta, Apple Pay o Google Pay), recibirás acceso inmediato a la descarga del PDF de 16 páginas en alta calidad, listo para guardar en tu móvil, tablet o imprimir para la piscina. Si tienes cualquier incidencia, escríbeme a sergiogarciabalas@gmail.com o por WhatsApp y te lo envío al instante.',
    },
    {
        question: '¿En qué se diferencia del Plan Online Individualizado (60 €/mes)?',
        answer: 'Este PDF de 12 semanas es un programa autoguiado de pago único (59 €, es decir, 1,64 €/sesión), sin seguimiento semanal ni ajustes personalizados. El Plan Online Individualizado (60 €/mes) incluye planificación 100 % adaptada a tus horarios y nivel, feedback continuo y seguimiento directo en Swimtific. Además, con la compra de este plan recibes el código PLAN3K5K con 15 € de descuento en tu primer mes si decides dar el salto.',
    },
];

const CONTACT_URL = '/contacto?servicio=Plan+12+Semanas+3K-5K+(PDF)';
const WHATSAPP_URL =
    'https://wa.me/34627767412?text=Hola%20Sergi%2C%20tengo%20una%20duda%20sobre%20el%20Plan%20de%2012%20Semanas%203K-5K%20(PDF%2059%E2%82%AC).';

const BuyButton = ({ label = 'Comprar Plan · 59 €', fullWidth = false }: { label?: string; fullWidth?: boolean }) => {
    const paymentLink = DIGITAL_PRODUCTS.plan12Semanas3k5k.stripePaymentLink;
    const style = fullWidth ? { width: '100%', gap: '0.5rem' } : { gap: '0.5rem' };

    if (paymentLink) {
        return (
            <a
                href={paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }}
            >
                <CreditCard size={18} /> {label}
            </a>
        );
    }

    return (
        <Link
            to={CONTACT_URL}
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }}
        >
            <FileDown size={18} /> {label}
        </Link>
    );
};

export const Plan12Semanas3k5k = () => {
    const productSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Product',
                name: 'Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF',
                description:
                    'Descarga el plan completo de 12 semanas (36 sesiones, 121.500 m) para preparar travesías de 3K a 5K. Incluye test CSS, zonas de intensidad, glosario y vídeos técnicos. Pago único 59€.',
                brand: {
                    '@type': 'Brand',
                    name: 'Sergi Swim Coach',
                },
                offers: {
                    '@type': 'Offer',
                    price: '59',
                    priceCurrency: 'EUR',
                    availability: 'https://schema.org/InStock',
                    url: 'https://entrenamientoaguasabiertas.com/servicios/plan-12-semanas-3k-5k',
                },
            },
            {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                    },
                })),
            },
        ],
    };

    useSEO({
        title: 'Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF | Sergi Swim Coach',
        description:
            'Descarga el plan completo de 12 semanas (36 sesiones, 121.500 m) para preparar travesías de 3K a 5K. Incluye test CSS, zonas de intensidad, glosario y vídeos técnicos. Pago único 59€.',
        canonical: 'https://entrenamientoaguasabiertas.com/servicios/plan-12-semanas-3k-5k',
        schema: productSchema,
    });

    return (
        <div className="service-page-wrapper" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
            {/* Header / Hero */}
            <div style={{ background: 'var(--color-background-elevated)', padding: '4rem 0', marginBottom: '3rem' }}>
                <div className="container" style={{ maxWidth: '880px' }}>
                    <RevealOnScroll>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
                            <Link
                                to="/servicios"
                                className="nav-link"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <ArrowLeft size={16} /> Volver a Servicios
                            </Link>
                            <Link to="/servicios/plan-entrenamiento-online-o-mixto" className="nav-link" style={{ fontSize: '0.9rem' }}>
                                ¿Prefieres plan individualizado? →
                            </Link>
                        </div>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <span
                                style={{
                                    display: 'inline-block',
                                    fontSize: '0.72rem',
                                    fontWeight: 800,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    padding: '0.35rem 0.9rem',
                                    borderRadius: '9999px',
                                    background: 'rgba(0, 242, 254, 0.1)',
                                    border: '1px solid rgba(0, 242, 254, 0.3)',
                                    color: 'var(--color-primary)',
                                }}
                            >
                                Producto Digital · PDF Descargable · 16 Páginas
                            </span>
                        </div>

                        <h1 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.75rem)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
                            Plan de Entrenamiento Aguas Abiertas: <span className="text-gradient">12 Semanas (3K–5K)</span>
                        </h1>

                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '0.6rem',
                                background: 'rgba(56, 189, 248, 0.1)',
                                color: 'var(--color-primary)',
                                padding: '0.55rem 1.3rem',
                                borderRadius: '2rem',
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                marginBottom: '1.5rem',
                                border: '1px solid rgba(56, 189, 248, 0.25)',
                            }}
                        >
                            <Tag size={19} />
                            <span>59 € (IVA incluido)</span>
                            <span style={{ opacity: 0.6 }}>·</span>
                            <span style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.98rem' }}>Pago único</span>
                            <span style={{ opacity: 0.6 }}>·</span>
                            <span style={{ color: '#00f2fe', fontWeight: 700, fontSize: '0.98rem' }}>1,64 €/sesión</span>
                        </div>

                        <p style={{ fontSize: '1.12rem', color: 'var(--color-text-muted)', lineHeight: 1.65, maxWidth: '740px' }}>
                            <strong style={{ color: '#ffffff' }}>36 sesiones progresivas (121.500 m)</strong> diseñadas por{' '}
                            <strong style={{ color: '#ffffff' }}>Sergi García</strong> — entrenador olímpico en París 2024 y +5 Campeonatos del Mundo —
                            para mejorar tu técnica, fondo aeróbico y ritmo de competición en travesías de 3 a 5 km.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                            <BuyButton label="Comprar Plan · 59 €" />
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <MessageCircle size={18} /> Consultar por WhatsApp
                            </a>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '1.25rem',
                                marginTop: '1.5rem',
                                fontSize: '0.88rem',
                                color: 'var(--color-text-muted)',
                            }}
                        >
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                <ShieldCheck size={16} color="var(--color-primary)" /> Pago seguro con Stripe
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                <FileDown size={16} color="var(--color-primary)" /> Descarga PDF de 16 págs.
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Sparkles size={16} color="#00f2fe" /> Incluye 15 € dto. en Plan Online
                            </span>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>

            {/* Body */}
            <article className="container" style={{ maxWidth: '880px' }}>
                {/* 4 KPI Cards */}
                <RevealOnScroll>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                            gap: '1.1rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        <div className="glass" style={{ padding: '1.35rem', borderRadius: '1rem', textAlign: 'center', borderTop: '3px solid var(--color-primary)' }}>
                            <Calendar size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
                            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>12 semanas</div>
                            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                                Periodización completa
                            </div>
                        </div>

                        <div className="glass" style={{ padding: '1.35rem', borderRadius: '1rem', textAlign: 'center', borderTop: '3px solid var(--color-primary)' }}>
                            <Target size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
                            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>36 sesiones</div>
                            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                                3 días por semana
                            </div>
                        </div>

                        <div className="glass" style={{ padding: '1.35rem', borderRadius: '1rem', textAlign: 'center', borderTop: '3px solid var(--color-primary)' }}>
                            <Waves size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
                            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>121.500 m</div>
                            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                                Volumen total acumulado
                            </div>
                        </div>

                        <div
                            className="glass"
                            style={{
                                padding: '1.35rem',
                                borderRadius: '1rem',
                                textAlign: 'center',
                                borderTop: '3px solid #00f2fe',
                                background: 'rgba(0, 242, 254, 0.06)',
                            }}
                        >
                            <Tag size={22} color="#00f2fe" style={{ marginBottom: '0.5rem' }} />
                            <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#00f2fe' }}>59 €</div>
                            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                                Pago único · Sin cuotas
                            </div>
                        </div>
                    </div>
                </RevealOnScroll>

                {/* Highlights Grid */}
                <RevealOnScroll className="delay-1">
                    <h2 style={{ fontSize: '1.55rem', marginBottom: '1.25rem' }}>
                        ¿Qué incluye el <span className="text-gradient">PDF descargable</span>?
                    </h2>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '1rem',
                            marginBottom: '3rem',
                        }}
                    >
                        {HIGHLIGHTS.map((feature, idx) => (
                            <div
                                key={idx}
                                style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '0.85rem',
                                    padding: '1.1rem 1.25rem',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '0.75rem',
                                    border: '1px solid rgba(255, 255, 255, 0.06)',
                                }}
                            >
                                <CheckCircle2 color="var(--color-primary)" size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                                <span style={{ fontSize: '0.96rem', fontWeight: 500, color: 'var(--color-text)', lineHeight: 1.5 }}>{feature}</span>
                            </div>
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Macrociclo Preview */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '2.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <Activity size={22} color="var(--color-primary)" /> Vista previa del macrociclo
                                </h2>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', margin: 0 }}>
                                    Progresión semana a semana: de adaptación aeróbica al afinamiento (tapering) de competición.
                                </p>
                            </div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#00f2fe' }}>
                                Media: 10.125 m / semana
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                            {MACROCICLO.map((item) => {
                                const widthPct = Math.round((item.volume / MAX_VOLUME) * 100);
                                return (
                                    <div
                                        key={item.week}
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'minmax(86px, 0.9fr) minmax(150px, 1.8fr) minmax(76px, 0.8fr) minmax(90px, 2fr)',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            padding: '0.55rem 0.75rem',
                                            background: 'rgba(255, 255, 255, 0.02)',
                                            borderRadius: '0.5rem',
                                            border: '1px solid rgba(255, 255, 255, 0.05)',
                                        }}
                                    >
                                        <span style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.9rem' }}>
                                            Semana {item.week}
                                        </span>
                                        <span
                                            style={{
                                                display: 'inline-block',
                                                width: 'fit-content',
                                                fontSize: '0.72rem',
                                                fontWeight: 700,
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.04em',
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '9999px',
                                                color: item.color,
                                                background: item.bg,
                                                border: `1px solid ${item.border}`,
                                            }}
                                        >
                                            {item.phase}
                                        </span>
                                        <span style={{ fontWeight: 700, color: '#e2e8f0', fontSize: '0.88rem', textAlign: 'right' }}>
                                            {formatMeters(item.volume)}
                                        </span>
                                        <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                                            <div
                                                style={{
                                                    width: `${widthPct}%`,
                                                    height: '100%',
                                                    background: item.color,
                                                    borderRadius: '9999px',
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div
                            style={{
                                marginTop: '1rem',
                                padding: '0.85rem 1rem',
                                borderRadius: '0.6rem',
                                background: 'rgba(14, 165, 233, 0.1)',
                                border: '1px solid rgba(14, 165, 233, 0.25)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                            }}
                        >
                            <span style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.92rem' }}>
                                VOLUMEN TOTAL (36 sesiones · 12 semanas)
                            </span>
                            <span style={{ fontWeight: 800, color: '#00f2fe', fontSize: '1.05rem' }}>
                                121.500 m
                            </span>
                        </div>
                    </section>
                </RevealOnScroll>

                {/* Is it for you? 2 Columns */}
                <RevealOnScroll>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '1.25rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        <div className="glass" style={{ padding: '1.75rem', borderRadius: '1rem', borderTop: '3px solid #22c55e' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle2 size={20} color="#22c55e" /> Ideal para ti si…
                            </h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--color-text-muted)', lineHeight: 1.55, fontSize: '0.94rem' }}>
                                <li>• Ya nadas 1.500–2.000 m seguidos y preparas una travesía de 3K a 5K.</li>
                                <li>• Quieres entrenar 3 días/semana con estructura real y sin improvisar.</li>
                                <li>• Prefieres pagar una sola vez (59 €) e ir a tu ritmo desde el móvil o impreso.</li>
                                <li>• Buscas aprender a usar tus zonas de intensidad (AEL, AEM, UAN, AEI) con tu CSS.</li>
                            </ul>
                        </div>

                        <div className="glass" style={{ padding: '1.75rem', borderRadius: '1rem', borderTop: '3px solid var(--color-primary)', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <XCircle size={20} color="var(--color-primary)" /> Mejor el Plan Individualizado si…
                            </h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--color-text-muted)', lineHeight: 1.55, fontSize: '0.94rem', flex: 1 }}>
                                <li>• Necesitas ajustes semanales por trabajo, viajes, lesiones o fatiga.</li>
                                <li>• Quieres feedback directo del entrenador y seguimiento continuo en Swimtific.</li>
                                <li>• Preparas un reto de larga distancia (7K–10K, ultramaratón o canal).</li>
                            </ul>
                            <Link
                                to="/servicios/plan-entrenamiento-online-o-mixto"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    marginTop: '1.25rem',
                                    color: 'var(--color-primary)',
                                    fontWeight: 700,
                                    fontSize: '0.92rem',
                                }}
                            >
                                Ver Plan Online Individualizado (desde 60 €/mes) <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </RevealOnScroll>

                {/* How it works: 3 Steps */}
                <RevealOnScroll>
                    <section style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                            Cómo funciona en <span className="text-gradient">3 pasos</span>
                        </h2>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                                gap: '1.1rem',
                            }}
                        >
                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '9999px', background: 'rgba(14, 165, 233, 0.15)', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '0.85rem' }}>
                                    1
                                </div>
                                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem', color: '#ffffff' }}>Pago seguro con Stripe</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.55, margin: 0 }}>
                                    Abona 59 € (pago único, IVA incluido) con tarjeta, Apple Pay o Google Pay mediante pasarela cifrada Stripe.
                                </p>
                            </div>

                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '9999px', background: 'rgba(14, 165, 233, 0.15)', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '0.85rem' }}>
                                    2
                                </div>
                                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem', color: '#ffffff' }}>Acceso al PDF (16 págs.)</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.55, margin: 0 }}>
                                    Descarga el documento maquetado con el macrociclo, guía, zonas de intensidad, test CSS y enlaces a vídeos.
                                </p>
                            </div>

                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '9999px', background: 'rgba(14, 165, 233, 0.15)', color: 'var(--color-primary)', fontWeight: 800, marginBottom: '0.85rem' }}>
                                    3
                                </div>
                                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem', color: '#ffffff' }}>Entrena y registra tu progreso</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.55, margin: 0 }}>
                                    Completa las 12 semanas y aprovecha <strong>14 días gratis en Swimtific</strong> para analizar tus sesiones de reloj.
                                </p>
                            </div>
                        </div>
                    </section>
                </RevealOnScroll>

                {/* Videos & Coach credibility strip */}
                <RevealOnScroll>
                    <div
                        className="glass"
                        style={{
                            padding: '1.5rem 1.75rem',
                            borderRadius: '1rem',
                            marginBottom: '3rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '1rem',
                            borderLeft: '4px solid var(--color-primary)',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', maxWidth: '580px' }}>
                            <Award size={28} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                            <div>
                                <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '1rem', marginBottom: '0.2rem' }}>
                                    Metodología probada en el alto rendimiento
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                                    Elaborado por Sergi García, entrenador olímpico en París 2024 y técnico en más de 5 Campeonatos del Mundo de aguas abiertas.
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: '#00f2fe', fontWeight: 700 }}>
                            <PlayCircle size={17} /> Vídeos técnicos incluidos
                        </div>
                    </div>
                </RevealOnScroll>

                {/* FAQs */}
                <RevealOnScroll>
                    <div style={{ marginBottom: '3.5rem' }}>
                        <h2 className="section-title" style={{ marginBottom: '1.75rem', textAlign: 'left' }}>
                            Preguntas <span className="text-gradient">Frecuentes</span>
                        </h2>
                        <div>
                            {FAQS.map((faq, idx) => (
                                <FaqItem key={idx} question={faq.question} answer={faq.answer} />
                            ))}
                        </div>
                    </div>
                </RevealOnScroll>

                {/* Final CTA */}
                <RevealOnScroll>
                    <div
                        style={{
                            padding: '3rem 2rem',
                            background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.14), rgba(0, 242, 254, 0.04))',
                            borderRadius: '1.5rem',
                            textAlign: 'center',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                        }}
                    >
                        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.85rem', color: '#ffffff' }}>
                            Empieza hoy tu preparación de <span className="text-gradient">12 semanas (3K–5K)</span>
                        </h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--color-text-muted)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
                            36 sesiones estructuradas, test CSS, glosario técnico y cupón de 15 € para seguimiento personalizado por solo <strong style={{ color: '#ffffff' }}>59 € (pago único)</strong>.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <BuyButton label="Comprar Plan · 59 € (Pago único)" />
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <MessageCircle size={18} /> Preguntar por WhatsApp
                            </a>
                        </div>
                    </div>
                </RevealOnScroll>
            </article>
        </div>
    );
};
