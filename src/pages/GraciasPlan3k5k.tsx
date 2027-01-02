import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    CheckCircle2,
    FileDown,
    Clock,
    ShieldCheck,
    AlertTriangle,
    MessageCircle,
    Mail,
    Loader2,
    ArrowLeft,
    BookOpen,
    Sparkles,
    Activity,
} from 'lucide-react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { useSEO } from '../hooks/useSEO';

type VerifyState =
    | { status: 'loading' }
    | {
          status: 'valid';
          customerName: string;
          customerEmail: string;
          expiresAt: string;
          windowHours: number;
      }
    | {
          status: 'error';
          reason: string;
          expiresAt?: string;
      };

const WHATSAPP_URL =
    'https://wa.me/34627767412?text=Hola%20Sergi%2C%20he%20comprado%20el%20Plan%20de%2012%20Semanas%203K-5K%20y%20necesito%20ayuda%20con%20la%20descarga.';

const formatExpiration = (iso: string) => {
    try {
        return new Date(iso).toLocaleString('es-ES', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch {
        return iso;
    }
};

export const GraciasPlan3k5k = () => {
    const [searchParams] = useSearchParams();
    const sessionId = (searchParams.get('session_id') || '').trim();
    const [state, setState] = useState<VerifyState>(() =>
        sessionId ? { status: 'loading' } : { status: 'error', reason: 'missing_session' }
    );

    useSEO({
        title: 'Descarga tu Plan 12 Semanas (3K–5K) | Sergi Swim Coach',
        description: 'Página privada de verificación y descarga de tu Plan de Entrenamiento Aguas Abiertas 12 Semanas (3K–5K).',
        canonical: 'https://entrenamientoaguasabiertas.com/gracias-plan-3k-5k',
        robots: 'noindex, nofollow',
    });

    useEffect(() => {
        if (!sessionId) {
            setState({ status: 'error', reason: 'missing_session' });
            return;
        }

        let cancelled = false;
        setState({ status: 'loading' });

        fetch(`/api/descargar-plan?session_id=${encodeURIComponent(sessionId)}&mode=verify`, {
            cache: 'no-store',
        })
            .then(async (res) => {
                const data = await res.json().catch(() => ({}));
                if (cancelled) return;

                if (res.ok && data?.valid) {
                    setState({
                        status: 'valid',
                        customerName: data.customerName || '',
                        customerEmail: data.customerEmail || '',
                        expiresAt: data.expiresAt || '',
                        windowHours: data.windowHours || 72,
                    });
                } else {
                    setState({
                        status: 'error',
                        reason: data?.reason || 'invalid_session',
                        expiresAt: data?.expiresAt,
                    });
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setState({ status: 'error', reason: 'verification_unavailable' });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [sessionId]);

    const downloadHref = `/api/descargar-plan?session_id=${encodeURIComponent(sessionId)}`;

    return (
        <div className="service-page-wrapper" style={{ paddingTop: '120px', paddingBottom: '100px', minHeight: '80vh' }}>
            <div className="container" style={{ maxWidth: '760px' }}>
                <RevealOnScroll>
                    {state.status === 'loading' && (
                        <div className="glass" style={{ padding: '3.5rem 2rem', borderRadius: '1.25rem', textAlign: 'center' }}>
                            <Loader2
                                size={40}
                                color="var(--color-primary)"
                                style={{ animation: 'spin 1s linear infinite', marginBottom: '1.25rem' }}
                            />
                            <h1 style={{ fontSize: '1.65rem', marginBottom: '0.75rem', color: '#ffffff' }}>
                                Verificando tu compra con Stripe…
                            </h1>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', margin: 0 }}>
                                Solo tardará un momento. En cuanto confirmemos el pago aparecerá tu botón de descarga directa.
                            </p>
                            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                        </div>
                    )}

                    {state.status === 'valid' && (
                        <div>
                            <div
                                className="glass"
                                style={{
                                    padding: '2.75rem 2rem',
                                    borderRadius: '1.25rem',
                                    textAlign: 'center',
                                    borderTop: '4px solid #22c55e',
                                    marginBottom: '2rem',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.45rem',
                                        background: 'rgba(34, 197, 94, 0.14)',
                                        border: '1px solid rgba(34, 197, 94, 0.35)',
                                        color: '#4ade80',
                                        fontSize: '0.78rem',
                                        fontWeight: 800,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.07em',
                                        padding: '0.35rem 0.9rem',
                                        borderRadius: '9999px',
                                        marginBottom: '1.25rem',
                                    }}
                                >
                                    <CheckCircle2 size={15} /> Pago verificado
                                </div>

                                <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', lineHeight: 1.15, marginBottom: '0.85rem', color: '#ffffff' }}>
                                    ¡Gracias por tu compra{state.customerName ? `, ${state.customerName.split(' ')[0]}` : ''}!
                                </h1>

                                <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.6, maxWidth: '560px', margin: '0 auto 1.75rem' }}>
                                    Tu <strong style={{ color: '#ffffff' }}>Plan de Entrenamiento Aguas Abiertas · 12 Semanas (3K–5K)</strong> está listo para descargar en PDF.
                                    {state.customerEmail ? ` Stripe ha enviado también el recibo de pago a ${state.customerEmail}.` : ''}
                                </p>

                                <a
                                    href={downloadHref}
                                    className="btn btn-primary"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.6rem',
                                        padding: '1rem 2rem',
                                        fontSize: '1.05rem',
                                    }}
                                >
                                    <FileDown size={20} /> Descargar Plan 12 Semanas (PDF · 16 págs.)
                                </a>

                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        flexWrap: 'wrap',
                                        gap: '1.25rem',
                                        marginTop: '1.5rem',
                                        fontSize: '0.85rem',
                                        color: 'var(--color-text-muted)',
                                    }}
                                >
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <Clock size={15} color="var(--color-primary)" />
                                        Enlace activo hasta el <strong style={{ color: '#e2e8f0' }}>{formatExpiration(state.expiresAt)}</strong> ({state.windowHours} h)
                                    </span>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <ShieldCheck size={15} color="#4ade80" /> Descarga privada verificada
                                    </span>
                                </div>
                            </div>

                            <div className="glass" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '1.75rem' }}>
                                <h2 style={{ fontSize: '1.25rem', marginBottom: '1.15rem', color: '#ffffff' }}>
                                    Primeros pasos recomendados
                                </h2>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.55, fontSize: '0.95rem' }}>
                                    <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                        <FileDown size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                                        <span>
                                            <strong style={{ color: '#ffffff' }}>Guarda el PDF en tu dispositivo:</strong> descárgalo en tu móvil, tablet u ordenador antes de que caduque el enlace de {state.windowHours} h.
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                        <BookOpen size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                                        <span>
                                            <strong style={{ color: '#ffffff' }}>Lee las páginas 2 y 3 antes del Día 1:</strong> encontrarás el material necesario, el glosario de siglas y cómo calcular tus zonas con el Test CSS de la Semana 4.
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                        <Activity size={18} color="#00f2fe" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                                        <span>
                                            <strong style={{ color: '#ffffff' }}>Registra tus sesiones en Swimtific:</strong> prueba{' '}
                                            <a href="https://swimtific.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                                                swimtific.com
                                            </a>{' '}
                                            14 días gratis para conectar tu reloj Garmin, Polar o Strava y controlar tu carga.
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                                        <Sparkles size={18} color="#00f2fe" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                                        <span>
                                            <strong style={{ color: '#ffffff' }}>Tu cupón exclusivo:</strong> usa el código <strong style={{ color: '#00f2fe' }}>PLAN3K5K</strong> para disfrutar de <strong>15 € de descuento</strong> en tu primer mes de Plan Online o Mixto cuando quieras dar el salto.
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                ¿Algún problema al abrir el archivo? Escríbeme a{' '}
                                <a href="mailto:sergiogarciabalas@gmail.com" style={{ color: 'var(--color-primary)' }}>
                                    sergiogarciabalas@gmail.com
                                </a>{' '}
                                o por{' '}
                                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
                                    WhatsApp (+34 627 767 412)
                                </a>
                                .
                            </div>
                        </div>
                    )}

                    {state.status === 'error' && (
                        <div
                            className="glass"
                            style={{
                                padding: '3rem 2rem',
                                borderRadius: '1.25rem',
                                textAlign: 'center',
                                borderTop: '4px solid #f59e0b',
                            }}
                        >
                            <AlertTriangle size={40} color="#f59e0b" style={{ marginBottom: '1rem' }} />
                            <h1 style={{ fontSize: '1.65rem', marginBottom: '0.75rem', color: '#ffffff' }}>
                                {state.reason === 'expired'
                                    ? 'Este enlace de descarga ha caducado'
                                    : state.reason === 'unpaid'
                                    ? 'El pago todavía no está confirmado'
                                    : 'No hemos podido verificar la descarga'}
                            </h1>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 2rem' }}>
                                {state.reason === 'expired'
                                    ? 'Por seguridad, los enlaces de descarga caducan 72 horas después de la compra. Si has perdido tu copia del PDF, escríbeme con tu recibo de Stripe y te lo reenvío encantado.'
                                    : state.reason === 'unpaid'
                                    ? 'Stripe aún no marca esta sesión como pagada. Si acabas de realizar el pago, espera unos segundos y recarga la página.'
                                    : 'Asegúrate de abrir exactamente el enlace al que te redirigió Stripe tras completar el pago. Si ya compraste el plan y necesitas ayuda, contacta conmigo directamente.'}
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.9rem', marginBottom: '1.75rem' }}>
                                <a
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                                >
                                    <MessageCircle size={18} /> Escribir por WhatsApp
                                </a>
                                <a
                                    href="mailto:sergiogarciabalas@gmail.com?subject=Descarga%20Plan%2012%20Semanas%203K-5K"
                                    className="btn btn-outline"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                                >
                                    <Mail size={18} /> Enviar email
                                </a>
                            </div>

                            <Link
                                to="/servicios/plan-12-semanas-3k-5k"
                                className="nav-link"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}
                            >
                                <ArrowLeft size={15} /> Volver a la página del Plan 12 Semanas
                            </Link>
                        </div>
                    )}
                </RevealOnScroll>
            </div>
        </div>
    );
};
