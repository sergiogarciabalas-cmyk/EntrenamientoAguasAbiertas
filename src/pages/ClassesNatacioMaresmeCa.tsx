import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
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
    Waves,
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

const PRICING_TIERS = [
    { people: '1 persona (Individual)', price: '60 €/hora' },
    { people: '2 persones', price: '50 €/persona (total 100 €)' },
    { people: '3 persones', price: '40 €/persona (total 120 €)' },
    { people: '4 persones', price: '35 €/persona (total 140 €)' },
    { people: 'Grup de 5 a 10 persones', price: '25 €/hora per persona' },
    { people: "Grup gran (a partir d'11 persones)", price: '20 €/hora per persona' },
];

const FAQS = [
    {
        question: 'Quin nivell cal tenir per fer classes particulars de natació a Cabrils o al Maresme?',
        answer: "Les sessions s'adapten completament a tots els nivells: des d'adults que volen millorar la tècnica de crol, perdre la por al mar o nedar amb menys esforç, fins a triatletes i nedadors que preparen travessies de llarga distància o competició.",
    },
    {
        question: 'Està inclosa l’entrada a la piscina de Cabrils?',
        answer: "Amb el Pack Progrés Trimestral (5+1) no hauràs de pagar l'entrada de l'entrenador a la instal·lació. L'entrada del nedador o nedadora a la piscina de Cabrils va a càrrec seu en cas de no ser-ne abonat.",
    },
    {
        question: 'Quan comença a comptar la validesa de 3 mesos del Pack Progrés Trimestral?',
        answer: 'El termini de 3 mesos comença el dia de la primera sessió d’entrenament. Per donar sentit a la programació es recomana fer un mínim de 2 classes al mes. Les sessions no realitzades un cop acabat el període caduquen. El bo és personal, intransferible i no reemborsable un cop iniciat.',
    },
    {
        question: 'Què passa si he de cancel·lar o canviar una classe?',
        answer: "Només es podrà reagendar un entrenament avisant amb més de 48 hores d'antelació. Si s'avisa amb menys de 48 hores (o en cas de no assistir-hi), es consumirà igualment una sessió perquè l'entrenador ja ha bloquejat la seva agenda. En canvi, si la piscina tanca per avaria o el canvi és per part de l'entrenador, la sessió es reprograma sense consumir-se.",
    },
    {
        question: 'Es poden fer classes en grup o compartir sessió entre amics?',
        answer: "Sí. Pots contractar directament una classe per a 2, 3, 4 o més persones amb tarifa reduïda per persona, i dins del Pack Progrés Trimestral (5+1) també es poden ajuntar diferents clients per fer entrenament grupal si així ho sol·liciten.",
    },
];

const CONTACT_URL = '/contacto?servicio=Pack+Progreso+Trimestral+(5%2B1)';
const WHATSAPP_URL =
    'https://wa.me/34627767412?text=Hola%20Sergi%2C%20m%27interessen%20les%20classes%20particulars%20de%20nataci%C3%B3%20a%20Cabrils%20%2F%20El%20Maresme%20i%20el%20Pack%20Progr%C3%A9s%20Trimestral%20(5%2B1).';

export const ClassesNatacioMaresmeCa = () => {
    useEffect(() => {
        document.documentElement.lang = 'ca';
        return () => {
            document.documentElement.lang = 'es';
        };
    }, []);

    const pageSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                inLanguage: 'ca',
                name: 'Classes particulars de natació i aigües obertes a Cabrils, Mataró i El Maresme',
                description:
                    'Classes particulars de natació per a adults i aigües obertes a Cabrils, Mataró i El Maresme amb Sergi Garcia, entrenador olímpic a París 2024. Pack Progrés Trimestral (5+1) per 300 € (50 €/sessió).',
                provider: {
                    '@id': 'https://entrenamientoaguasabiertas.com/#organization',
                },
                areaServed: [
                    'Cabrils',
                    'Mataró',
                    'Argentona',
                    'Vilassar de Mar',
                    'Vilassar de Dalt',
                    'Premià de Mar',
                    'Premià de Dalt',
                    'El Maresme',
                    'Barcelona',
                ],
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Tarifes classes particulars natació Maresme',
                    itemListElement: [
                        {
                            '@type': 'Offer',
                            name: 'Pack Progrés Trimestral (5+1) · Piscina de Cabrils',
                            price: '300',
                            priceCurrency: 'EUR',
                            availability: 'https://schema.org/InStock',
                            url: 'https://entrenamientoaguasabiertas.com/classes-natacio-maresme',
                        },
                        {
                            '@type': 'Offer',
                            name: 'Classe presencial individual (60 min)',
                            price: '60',
                            priceCurrency: 'EUR',
                            availability: 'https://schema.org/InStock',
                            url: 'https://entrenamientoaguasabiertas.com/classes-natacio-maresme',
                        },
                    ],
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
        title: 'Classes Particulars de Natació al Maresme i Cabrils | Sergi Swim Coach',
        description:
            'Classes particulars de natació per a adults i aigües obertes a Cabrils, Mataró i El Maresme amb Sergi Garcia, entrenador olímpic a París 2024. Pack Progrés Trimestral (5+1) per 300 € (50 €/sessió).',
        canonical: 'https://entrenamientoaguasabiertas.com/classes-natacio-maresme',
        schema: pageSchema,
    });

    return (
        <div className="service-page-wrapper" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
            {/* Hero */}
            <div style={{ background: 'var(--color-background-elevated)', padding: '4rem 0', marginBottom: '3rem' }}>
                <div className="container" style={{ maxWidth: '880px' }}>
                    <RevealOnScroll>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '1rem',
                                marginBottom: '1.75rem',
                            }}
                        >
                            <Link to="/servicios" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={16} /> Tornar a Serveis
                            </Link>
                            <Link to="/servicios/pack-progreso-trimestral" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}>
                                Ver en castellano <ArrowRight size={15} />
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
                                Català · Presencial a Cabrils, Mataró i El Maresme
                            </span>
                        </div>

                        <h1 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
                            Classes Particulars de Natació al Maresme{' '}
                            <span className="text-gradient">i Piscina de Cabrils</span>
                        </h1>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.38rem 0.85rem', borderRadius: '9999px', background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(255, 255, 255, 0.15)', color: '#f1f5f9', fontSize: '0.82rem', fontWeight: 600 }}>
                                🏅 Entrenador Olímpic París 2024
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.38rem 0.85rem', borderRadius: '9999px', background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(255, 255, 255, 0.15)', color: '#f1f5f9', fontSize: '0.82rem', fontWeight: 600 }}>
                                🌍 +5 Campionats del Món
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.38rem 0.85rem', borderRadius: '9999px', background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(0, 242, 254, 0.28)', color: '#e0f7ff', fontSize: '0.82rem', fontWeight: 600 }}>
                                🏊 Tots els nivells · Piscina i Mar
                            </span>
                        </div>

                        <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', lineHeight: 1.65, maxWidth: '740px' }}>
                            Millora la teva tècnica de crol, guanya confiança a l&rsquo;aigua o prepara la teva propera travessia amb{' '}
                            <strong style={{ color: '#ffffff' }}>Sergi Garcia (Sergi Swim Coach)</strong>. Metodologia d&rsquo;alt rendiment adaptada a
                            adults i nedadors de tots els nivells a Cabrils, Mataró, Argentona, Vilassar, Premià i rodalies.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                            <Link to={CONTACT_URL} className="btn btn-primary">
                                Reservar classe o Pack (5+1)
                            </Link>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <MessageCircle size={18} /> Consultar per WhatsApp
                            </a>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>

            <article className="container" style={{ maxWidth: '880px' }}>
                {/* Featured Pack Progrés Trimestral (5+1) */}
                <RevealOnScroll>
                    <section
                        className="glass"
                        style={{
                            padding: '2.25rem',
                            borderRadius: '1.25rem',
                            marginBottom: '2.5rem',
                            border: '1px solid rgba(0, 242, 254, 0.35)',
                            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.08), rgba(15, 23, 42, 0.7))',
                        }}
                    >
                        <div style={{ marginBottom: '0.9rem' }}>
                            <span
                                style={{
                                    display: 'inline-block',
                                    fontSize: '0.7rem',
                                    fontWeight: 800,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    padding: '0.3rem 0.85rem',
                                    borderRadius: '9999px',
                                    background: 'rgba(0, 242, 254, 0.14)',
                                    border: '1px solid rgba(0, 242, 254, 0.35)',
                                    color: 'var(--color-primary)',
                                }}
                            >
                                Oferta destacada · Piscina de Cabrils
                            </span>
                        </div>

                        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.9rem', color: '#ffffff' }}>
                            Pack Progrés Trimestral <span className="text-gradient">(5+1)</span>
                        </h2>

                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '0.6rem',
                                background: 'rgba(56, 189, 248, 0.12)',
                                color: 'var(--color-primary)',
                                padding: '0.5rem 1.2rem',
                                borderRadius: '2rem',
                                fontSize: '1.1rem',
                                fontWeight: 700,
                                marginBottom: '1.5rem',
                                border: '1px solid rgba(56, 189, 248, 0.3)',
                            }}
                        >
                            <Tag size={18} />
                            <span>300 € (IVA inclòs)</span>
                            <span style={{ opacity: 0.6 }}>·</span>
                            <span style={{ textDecoration: 'line-through', color: 'var(--color-text-muted)', fontWeight: 500 }}>60 €</span>
                            <span>50 €/sessió</span>
                        </div>

                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>5 sessions presencials d&rsquo;1 hora + 1 sessió gratuïta de regal</strong> (6 sessions en total) a la <strong style={{ color: '#ffffff' }}>Piscina de Cabrils</strong>, amb <strong style={{ color: '#ffffff' }}>durada estricta de 60 minuts</strong> per sessió.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Sense pagar l&rsquo;entrada de l&rsquo;entrenador.</strong> L&rsquo;entrada del nedador/a a la instal·lació va a càrrec seu en cas de no ser-ne abonat.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <Users size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Opció grupal:</strong> es podran ajuntar diferents clients per fer entrenament grupal si així ho sol·liciten.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <Calendar size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Validesa de 3 mesos des de la primera sessió</strong> (mínim recomanat de <strong style={{ color: '#ffffff' }}>2 classes al mes</strong>). El bo és personal, intransferible i no reemborsable un cop iniciat.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <AlertTriangle size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Cancel·lacions (&gt;48 h):</strong> només es podrà reagendar avisant amb més de 48 hores d&rsquo;antelació; en cas contrari es consumirà una sessió. Si el canvi és per part de l&rsquo;entrenador o tancament de la piscina, es reprograma sense consumir-se.
                                </span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                <CreditCard size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                                <span>
                                    <strong style={{ color: '#ffffff' }}>Mètode de pagament:</strong> import íntegre (300 €) al contractar-lo i sempre abans de començar el primer entrenament, per <strong style={{ color: '#ffffff' }}>transferència bancària o en efectiu</strong> (les dades bancàries es faciliten en confirmar la reserva).
                                </span>
                            </li>
                        </ul>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            <Link to={CONTACT_URL} className="btn btn-primary">
                                Reservar Pack Progrés Trimestral (5+1)
                            </Link>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                <MessageCircle size={18} /> Preguntar per WhatsApp
                            </a>
                        </div>
                    </section>
                </RevealOnScroll>

                {/* Pricing Table */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '2.25rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <Clock size={22} color="var(--color-primary)" /> Tarifes de classes presencials (60 min)
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                            Sessions soltes a la piscina o al mar adaptades al nombre de nedadors:
                        </p>

                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(0, 242, 254, 0.25)' }}>
                                        <th style={{ textAlign: 'left', padding: '0.85rem 1rem', color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            Nombre de persones
                                        </th>
                                        <th style={{ textAlign: 'right', padding: '0.85rem 1rem', color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            Preu / hora (60 min)
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PRICING_TIERS.map((tier, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.07)' }}>
                                            <td style={{ padding: '0.9rem 1rem', color: '#ffffff', fontWeight: 500 }}>{tier.people}</td>
                                            <td style={{ padding: '0.9rem 1rem', color: 'var(--color-text)', textAlign: 'right', fontWeight: 700 }}>{tier.price}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <p
                            style={{
                                marginTop: '1.25rem',
                                marginBottom: 0,
                                padding: '0.95rem 1.15rem',
                                borderRadius: '0.65rem',
                                background: 'rgba(245, 158, 11, 0.08)',
                                borderLeft: '3px solid #f59e0b',
                                color: 'var(--color-text)',
                                fontSize: '0.95rem',
                                lineHeight: 1.55,
                            }}
                        >
                            <strong>Durada de la sessió:</strong> Aquestes tarifes corresponen a sessions de <strong>60 minuts</strong>. En cas de superar els 60 minuts, la tarifa passa a ser de <strong>120 minuts</strong>. Cal deixar ben clara la durada de la sessió abans de contractar el servei.
                        </p>
                    </section>
                </RevealOnScroll>

                {/* Who is it for? */}
                <RevealOnScroll>
                    <section style={{ marginBottom: '2.25rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: '#ffffff' }}>
                            Per a qui són aquestes <span className="text-gradient">classes de natació?</span>
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <Waves size={26} color="var(--color-primary)" style={{ marginBottom: '0.75rem' }} />
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#ffffff' }}>Adults que volen millorar el crol</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                                    Correcció tècnica de la braçada, respiració i posició a l&rsquo;aigua per nedar més ràpid i amb menys cansament.
                                </p>
                            </div>
                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <ShieldCheck size={26} color="var(--color-primary)" style={{ marginBottom: '0.75rem' }} />
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#ffffff' }}>Aigües obertes i travessies</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                                    Preparació específica per a Marnaton, Radikal Ocean52 i reptes de 3 km, 5 km, 10 km o més, guanyant seguretat al mar.
                                </p>
                            </div>
                            <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <Users size={26} color="var(--color-primary)" style={{ marginBottom: '0.75rem' }} />
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#ffffff' }}>Triatletes i esportistes</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                                    Orientació, draft, ritmes de prova i eficiència hidrodinàmica amb metodologia d&rsquo;entrenador olímpic.
                                </p>
                            </div>
                        </div>
                    </section>
                </RevealOnScroll>

                {/* Where we train */}
                <RevealOnScroll>
                    <section className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <MapPin size={22} color="var(--color-primary)" /> On entrenem? Cabrils, Mataró i El Maresme
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                            Les sessions del <strong style={{ color: '#ffffff' }}>Pack Progrés Trimestral (5+1)</strong> es realitzen a la{' '}
                            <strong style={{ color: '#ffffff' }}>Piscina de Cabrils</strong>. També organitzem classes presencials en piscina o al mar
                            (amb seguiment en paddle surf) a <strong style={{ color: '#ffffff' }}>Mataró, Argentona, Vilassar de Mar, Vilassar de Dalt, Premià de Mar, Premià de Dalt i la costa del Maresme</strong>, a només 25–30 minuts de <strong style={{ color: '#ffffff' }}>Barcelona</strong>.
                        </p>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.65, margin: 0 }}>
                            Prefereixes combinar-ho amb entrenaments setmanals guiats? Descobreix també els{' '}
                            <Link to="/servicios/plan-entrenamiento-online-o-mixto" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                                plans d&rsquo;entrenament online i mixtos
                            </Link>
                            .
                        </p>
                    </section>
                </RevealOnScroll>

                {/* FAQs */}
                <RevealOnScroll>
                    <div style={{ marginTop: '3rem' }}>
                        <h2 className="section-title" style={{ marginBottom: '2rem', textAlign: 'left' }}>
                            Preguntes <span className="text-gradient">Freqüents</span>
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
                        <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>Preparat per fer el salt de qualitat a l&rsquo;aigua?</h2>
                        <p style={{ marginBottom: '2.25rem', color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '620px', margin: '0 auto 2.25rem' }}>
                            Escriu-me sense compromís i quadrem les teves primeres classes a Cabrils o al Maresme.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                            <Link to={CONTACT_URL} className="btn btn-primary" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
                                Reservar classe o Pack (5+1)
                            </Link>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                                style={{ padding: '1rem 2rem', fontSize: '1.05rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <MessageCircle size={18} /> Parlar per WhatsApp
                            </a>
                        </div>
                    </div>
                </RevealOnScroll>
            </article>
        </div>
    );
};
