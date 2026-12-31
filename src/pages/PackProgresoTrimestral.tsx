import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Tag,
    Clock,
    Calendar,
    CreditCard,
    AlertTriangle,
    ShieldCheck,
    MapPin,
    Users,
    MessageCircle,
} from 'lucide-react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { useSEO } from '../hooks/useSEO';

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

const HIGHLIGHTS = [
    '5 sesiones presenciales + 1 gratis (6 h en total)',
    'Duración estricta de 60 minutos por sesión',
    'Sin coste adicional por la entrada del entrenador',
    'Opción grupal si varios clientes lo solicitáis',
    'Programación con mínimo 2 clases al mes',
    '3 meses de validez desde la primera sesión',
];

const FAQS = [
    {
        question: '¿Está incluida la entrada a la piscina de Cabrils?',
        answer: 'No tendrás que pagar la entrada del entrenador a la instalación. La entrada del nadador/a corre a su propio cargo en caso de no ser abonado de la piscina de Cabrils.',
    },
    {
        question: '¿Qué ocurre si tengo que cancelar una sesión con menos de 48 horas?',
        answer: 'Solo se puede reagendar un entrenamiento si se avisa con más de 48 horas de antelación. En caso contrario (aviso con menos de 48 horas o no asistencia), se consumirá igualmente una sesión del bono porque el entrenador ya ha bloqueado su agenda para esa franja horaria.',
    },
    {
        question: '¿Cuándo empieza a contar la validez de 3 meses?',
        answer: 'El plazo de 3 meses comienza a partir de la primera sesión de entrenamiento. Todas las sesiones deben consumirse dentro de ese periodo; las sesiones no realizadas una vez finalizado el plazo caducan. El bono es personal e intransferible y no es reembolsable una vez iniciado.',
    },
    {
        question: '¿Puedo compartir una sesión con otros clientes?',
        answer: 'Sí. Aunque el bono es personal e intransferible, si varios clientes lo solicitáis de común acuerdo, se pueden juntar vuestras sesiones para realizar un entrenamiento grupal.',
    },
];

const CONTACT_URL = '/contacto?servicio=Pack+Progreso+Trimestral+(5%2B1)';
const WHATSAPP_URL =
    'https://wa.me/34627767412?text=Hola%20Sergi%2C%20me%20interesa%20el%20Pack%20Progreso%20Trimestral%20(5%2B1)%20en%20la%20piscina%20de%20Cabrils.';

export const PackProgresoTrimestral = () => {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: 'Pack Progreso Trimestral (5+1) · Piscina de Cabrils',
                description:
                    'Contrata 5 sesiones presenciales de 1 hora en la piscina de Cabrils por 300€ (IVA incluido) y obtén 1 entrenamiento gratis (50€/sesión). Sin entrada del entrenador.',
                provider: {
                    '@id': 'https://entrenamientoaguasabiertas.com/#organization',
                },
                areaServed: 'Cabrils, Barcelona',
                offers: {
                    '@type': 'Offer',
                    price: '300',
                    priceCurrency: 'EUR',
                    availability: 'https://schema.org/InStock',
                    url: 'https://entrenamientoaguasabiertas.com/servicios/pack-progreso-trimestral',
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
        title: 'Pack Progreso Trimestral (5+1) · Piscina de Cabrils | Sergi García',
        description:
            'Contrata 5 sesiones presenciales de 1 hora en la piscina de Cabrils por 300€ (IVA incluido) y obtén 1 entrenamiento gratis (50€/sesión). Sin entrada del entrenador.',
        canonical: 'https://entrenamientoaguasabiertas.com/servicios/pack-progreso-trimestral',
        schema: serviceSchema,
    });

    return (
        <div className="service-page-wrapper" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
            {/* Header */}
            <div style={{ background: 'var(--color-background-elevated)', padding: '4rem 0', marginBottom: '3rem' }}>
                <div className="container" style={{ maxWidth: '860px' }}>
                    <RevealOnScroll>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
                            <Link
                                to="/servicios"
                                className="nav-link"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <ArrowLeft size={16} /> Volver a Servicios
                            </Link>
                            <Link to="/classes-natacio-maresme" className="nav-link" style={{ fontSize: '0.9rem' }}>
                                Versió en català (Maresme) →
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
                                Presencial · Piscina de Cabrils · Tarifa 5+1
                            </span>
                        </div>

                        <h1 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.75rem)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
                            Pack Progreso Trimestral <span className="text-gradient">(5+1)</span>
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
                                fontSize: '1.15rem',
                                fontWeight: 'bold',
                                marginBottom: '1.5rem',
                                border: '1px solid rgba(56, 189, 248, 0.25)',
                            }}
                        >
                            <Tag size={19} />
                            <span>300€ (IVA incluido)</span>
                            <span style={{ opacity: 0.6 }}>·</span>
                            <span style={{ textDecoration: 'line-through', color: 'var(--color-text-muted)', fontWeight: 500, fontSize: '1rem' }}>
                                60€
                            </span>
                            <span>50€/sesión</span>
                        </div>

                        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.65, maxWidth: '720px' }}>
                            Contrata <strong style={{ color: '#ffffff' }}>5 sesiones presenciales de 1 hora</strong> en la piscina de Cabrils y obtén{' '}
                            <strong style={{ color: '#ffffff' }}>1 entrenamiento gratuito de regalo</strong> (6 sesiones en total), pensado para dar
                            sentido a la programación y lograr una progresión real durante tres meses.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                            <Link to={CONTACT_URL} className="btn btn-primary">
                                Reservar mi Pack (5+1)
                            </Link>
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
                    </RevealOnScroll>
                </div>
            </div>

            {/* Body */}
            <article className="container" style={{ maxWidth: '860px' }}>
                {/* KPI Summary Row */}
                <RevealOnScroll>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                            gap: '1.25rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center', borderTop: '3px solid var(--color-primary)' }}>
                            <Clock size={22} color="var(--color-primary)" style={{ marginBottom: '0.6rem' }} />
                            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
                                Sesiones incluidas
                            </div>
                            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
                                6 sesiones de 1 h
                            </div>
                            <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                                5 sesiones + 1 gratis de regalo · Duración estricta de 60 min
                            </div>
                        </div>

                        <div
                            className="glass"
                            style={{
                                padding: '1.5rem',
                                borderRadius: '1rem',
                                textAlign: 'center',
                                borderTop: '3px solid #00f2fe',
                                background: 'rgba(0, 242, 254, 0.06)',
                            }}
                        >
                            <Tag size={22} color="#00f2fe" style={{ marginBottom: '0.6rem' }} />
                            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
                                Precio total del pack
                            </div>
                            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#00f2fe', marginBottom: '0.35rem' }}>
                                300€ (IVA incluido)
                            </div>
                            <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                                De 60€ a 50€/sesión · Sin pagar la entrada del entrenador
                            </div>
                        </div>

                        <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center', borderTop: '3px solid var(--color-primary)' }}>
                            <Calendar size={22} color="var(--color-primary)" style={{ marginBottom: '0.6rem' }} />
                            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
                                Validez del bono
                            </div>
                            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
                                3 meses
                            </div>
                            <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                                Inicio en la 1.ª sesión · Mínimo recomendado 2 clases/mes
                            </div>
                        </div>
                    </div>
                </RevealOnScroll>

                {/* Highlights Grid */}
                <RevealOnScroll className="delay-1">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        {HIGHLIGHTS.map((feature, idx) => (
                            <div
                                key={idx}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.9rem',
                                    padding: '1.1rem 1.25rem',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '0.75rem',
                                    border: '1px solid rgba(255, 255, 255, 0.06)',
                                }}
                            >
                                <CheckCircle2 color="var(--color-primary)" size={22} style={{ flexShrink: 0 }} />
                                <span style={{ fontSize: '0.98rem', fontWeight: 500, color: 'var(--color-text)' }}>{feature}</span>
                            </div>
                        ))}
                    </div>
                </RevealOnScroll>

                {/* Section 1: ¿Qué incluye el pack? */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '1.75rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <MapPin size={22} color="var(--color-primary)" /> ¿Qué incluye el pack?
                        </h2>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>5 sesiones presenciales de 1 hora + 1 sesión gratuita de regalo</strong> (6 sesiones en total) en la <strong style={{ color: '#ffffff' }}>Piscina de Cabrils</strong>.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Duración estricta de 60 minutos</strong> por sesión, respetando puntualmente el horario acordado.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Precio total: 300€ (IVA incluido).</strong> Gracias a la sesión gratuita, el precio por entrenamiento baja de{' '}
                                    <span style={{ textDecoration: 'line-through' }}>60€</span> a <strong style={{ color: 'var(--color-primary)' }}>50€/sesión</strong>.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Acceso a la instalación:</strong> No tendrás que pagar la entrada del entrenador. La entrada a la piscina del nadador/a corre a su cargo (en caso de no ser abonado).
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <Users size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Opción grupal:</strong> Es posible juntar diferentes clientes para realizar un entrenamiento grupal si así lo solicitan.
                                </span>
                            </li>
                        </ul>
                    </section>
                </RevealOnScroll>

                {/* Section 2: Planificación, validez y condiciones de uso */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '1.75rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <Calendar size={22} color="var(--color-primary)" /> Planificación, validez y condiciones de uso
                        </h2>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    Para dar sentido a la programación y asegurar una evolución real, el ritmo recomendado es de un <strong style={{ color: '#ffffff' }}>mínimo de 2 clases al mes</strong>.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    El pack tiene una validez de <strong style={{ color: '#ffffff' }}>3 meses a contar desde la primera sesión de entrenamiento</strong>. Todas las sesiones deben consumirse dentro de ese plazo (las sesiones no realizadas una vez finalizado el periodo caducan).
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    El bono es <strong style={{ color: '#ffffff' }}>personal e intransferible</strong>, y <strong style={{ color: '#ffffff' }}>no es reembolsable</strong> una vez iniciado.
                                </span>
                            </li>
                        </ul>
                    </section>
                </RevealOnScroll>

                {/* Section 3: Condiciones de cancelación e imprevistos */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '1.75rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <AlertTriangle size={22} color="#f59e0b" /> Condiciones de cancelación e imprevistos
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div
                                style={{
                                    padding: '1.2rem 1.35rem',
                                    borderRadius: '0.75rem',
                                    background: 'rgba(245, 158, 11, 0.08)',
                                    border: '1px solid rgba(245, 158, 11, 0.28)',
                                    borderLeft: '4px solid #f59e0b',
                                }}
                            >
                                <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fbbf24', marginBottom: '0.4rem' }}>
                                    Cancelación por parte del cliente
                                </div>
                                <p style={{ margin: 0, color: 'var(--color-text)', lineHeight: 1.6 }}>
                                    Solo se podrá reagendar un entrenamiento avisando con <strong>más de 48 horas de antelación</strong>. En caso contrario (aviso con menos de 48 horas o no asistencia), <strong>se consumirá igualmente una sesión del bono</strong>, ya que el entrenador ya ha bloqueado su agenda para esa franja horaria.
                                </p>
                            </div>

                            <div
                                style={{
                                    padding: '1.2rem 1.35rem',
                                    borderRadius: '0.75rem',
                                    background: 'rgba(0, 242, 254, 0.06)',
                                    border: '1px solid rgba(0, 242, 254, 0.25)',
                                    borderLeft: '4px solid var(--color-primary)',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
                                    <ShieldCheck size={15} /> Imprevistos del entrenador o de la instalación
                                </div>
                                <p style={{ margin: 0, color: 'var(--color-text)', lineHeight: 1.6 }}>
                                    Si la piscina cierra por avería o causa ajena, o el cambio es por parte del entrenador, la sesión se reprogramará <strong>sin consumirse</strong> y, si fuera necesario, se ampliará el plazo de validez del pack.
                                </p>
                            </div>
                        </div>
                    </section>
                </RevealOnScroll>

                {/* Section 4: Método de pago */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <CreditCard size={22} color="var(--color-primary)" /> Método de pago
                        </h2>
                        <p style={{ color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '0.9rem' }}>
                            El importe íntegro del bono (<strong>300€ IVA incluido</strong>) se abona en el momento de contratarlo y{' '}
                            <strong>siempre antes de empezar el primer entrenamiento</strong>.
                        </p>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.65, margin: 0 }}>
                            Formas de pago aceptadas: <strong style={{ color: '#ffffff' }}>transferencia bancaria</strong> o{' '}
                            <strong style={{ color: '#ffffff' }}>en efectivo</strong>. Una vez confirmada la reserva y acordadas las primeras fechas, te enviaré directamente los datos bancarios y el concepto para formalizar el pago.
                        </p>
                    </section>
                </RevealOnScroll>

                {/* FAQs */}
                <RevealOnScroll>
                    <div style={{ marginTop: '3.5rem' }}>
                        <h2 className="section-title" style={{ marginBottom: '2rem', textAlign: 'left' }}>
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
                            marginTop: '4rem',
                            padding: '3.5rem 2rem',
                            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(0, 0, 0, 0))',
                            borderRadius: '1.5rem',
                            textAlign: 'center',
                            border: '1px solid rgba(56, 189, 248, 0.2)',
                        }}
                    >
                        <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>¿Listo para dar el siguiente paso?</h2>
                        <p style={{ marginBottom: '2.25rem', color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.25rem' }}>
                            Activa tu <strong>Pack Progreso Trimestral (5+1)</strong> en la piscina de Cabrils y cuadremos tus primeras sesiones.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                            <Link to={CONTACT_URL} className="btn btn-primary" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
                                Reservar mi Pack (5+1)
                            </Link>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ padding: '1rem 2rem', fontSize: '1.05rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <MessageCircle size={18} /> Hablar por WhatsApp
                            </a>
                        </div>
                    </div>
                </RevealOnScroll>
            </article>
        </div>
    );
};
