import { useState } from 'react';
import { Download, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const GUIDE_PDF_URL = '/guia-travesia-aguas-abiertas-sergi-swim-coach.pdf';
const GUIDE_DOWNLOAD_NAME = 'Guia-7-Errores-Crol-Plan-4-Semanas-Sergi-Swim-Coach.pdf';

export const Newsletter = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const FORMSPREE_URL = 'https://formspree.io/f/xvzwrzeb';

    const triggerDownload = () => {
        if (typeof document === 'undefined') return;
        const a = document.createElement('a');
        a.href = GUIDE_PDF_URL;
        a.download = GUIDE_DOWNLOAD_NAME;
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !privacyAccepted) return;

        setStatus('loading');
        try {
            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name: name.trim() || undefined,
                    email: email.trim(),
                    subject: 'Descarga Guía PDF — 7 Errores de Crol + Plan 4 Semanas',
                    source: typeof window !== 'undefined' ? window.location.pathname : '/',
                }),
            });

            if (response.ok) {
                setStatus('success');
                setName('');
                setEmail('');
                setPrivacyAccepted(false);
                triggerDownload();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div
            style={{
                background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.14) 0%, rgba(9, 20, 40, 0.92) 60%, rgba(2, 6, 23, 0.95) 100%)',
                border: '1px solid rgba(0, 242, 254, 0.3)',
                borderRadius: '1.25rem',
                padding: '2.75rem 2rem',
                marginTop: '3.5rem',
                marginBottom: '2rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: '-40%',
                    right: '-15%',
                    width: '65%',
                    height: '150%',
                    background: 'radial-gradient(circle, rgba(0, 242, 254, 0.12) 0%, rgba(0, 0, 0, 0) 70%)',
                    pointerEvents: 'none',
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        background: 'rgba(0, 242, 254, 0.12)',
                        border: '1px solid rgba(0, 242, 254, 0.35)',
                        color: 'var(--color-primary)',
                        padding: '0.35rem 0.95rem',
                        borderRadius: '9999px',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        marginBottom: '1.25rem',
                    }}
                >
                    <FileText size={14} /> Guía gratuita en PDF · Descarga inmediata
                </div>

                <h3 style={{ fontSize: 'clamp(1.45rem, 3vw, 2rem)', marginBottom: '0.85rem', color: '#ffffff', lineHeight: 1.2 }}>
                    Descarga gratis: <span className="text-gradient">7 Errores de Crol</span> + Plan de 4 Semanas (3–5 km)
                </h3>

                <p style={{ color: 'var(--color-text-muted)', maxWidth: '620px', margin: '0 auto 1.5rem', lineHeight: 1.6, fontSize: '1rem' }}>
                    Recibe al instante la guía práctica creada por Sergi García (Entrenador Olímpico París 2024) para nadar más eficiente y preparar tu próxima travesía.
                </p>

                <ul
                    style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 auto 2rem',
                        maxWidth: '580px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem',
                        textAlign: 'left',
                    }}
                >
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#e2e8f0', fontSize: '0.94rem' }}>
                        <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                        <span>Los 7 fallos técnicos que más frenan el crol en adultos y cómo corregirlos</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#e2e8f0', fontSize: '0.94rem' }}>
                        <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                        <span>Test de ritmo (CSS) + plan progresivo de 4 semanas (3 sesiones/semana)</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#e2e8f0', fontSize: '0.94rem' }}>
                        <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                        <span>Checklist de material, seguridad y estrategia para el día de tu travesía</span>
                    </li>
                </ul>

                {status === 'success' ? (
                    <div
                        style={{
                            background: 'rgba(16, 185, 129, 0.14)',
                            border: '1px solid rgba(16, 185, 129, 0.4)',
                            color: '#d1fae5',
                            padding: '1.5rem',
                            borderRadius: '0.85rem',
                            maxWidth: '560px',
                            margin: '0 auto',
                        }}
                    >
                        <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.9rem', color: '#34d399' }}>
                            ¡Listo! Tu descarga ha comenzado.
                        </p>
                        <a
                            href={GUIDE_PDF_URL}
                            download={GUIDE_DOWNLOAD_NAME}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}
                        >
                            <Download size={18} /> Descargar Guía en PDF ahora
                        </a>
                        <p style={{ fontSize: '0.86rem', color: '#cbd5e1', margin: '0.4rem 0 0' }}>
                            ¿Buscas un plan 100% personalizado?{' '}
                            <Link to="/servicios/plan-entrenamiento-online-o-mixto" style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 600 }}>
                                Ver planes de entrenamiento online →
                            </Link>
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', maxWidth: '580px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', width: '100%' }}>
                            <input
                                type="text"
                                placeholder="Tu nombre (opcional)"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    flex: '1 1 170px',
                                    padding: '0.95rem 1.2rem',
                                    borderRadius: '0.6rem',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    background: 'rgba(0, 0, 0, 0.45)',
                                    color: 'white',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            />
                            <input
                                type="email"
                                placeholder="Tu mejor correo electrónico"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{
                                    flex: '2 1 220px',
                                    padding: '0.95rem 1.2rem',
                                    borderRadius: '0.6rem',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    background: 'rgba(0, 0, 0, 0.45)',
                                    color: 'white',
                                    outline: 'none',
                                    fontSize: '0.95rem',
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={status === 'loading' || !privacyAccepted}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.55rem',
                                padding: '0.98rem 2rem',
                                fontSize: '1rem',
                                fontWeight: 700,
                                opacity: !privacyAccepted || status === 'loading' ? 0.55 : 1,
                                cursor: privacyAccepted && status !== 'loading' ? 'pointer' : 'not-allowed',
                            }}
                        >
                            {status === 'loading' ? (
                                'Preparando tu guía...'
                            ) : (
                                <>
                                    <Download size={18} /> Descargar Guía Gratis (PDF) <ArrowRight size={17} />
                                </>
                            )}
                        </button>

                        <div style={{ display: 'flex', gap: '0.55rem', textAlign: 'left', alignItems: 'flex-start', justifyContent: 'center' }}>
                            <input
                                type="checkbox"
                                id="privacy-newsletter"
                                required
                                checked={privacyAccepted}
                                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                                style={{ marginTop: '0.2rem', cursor: 'pointer' }}
                            />
                            <label htmlFor="privacy-newsletter" style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', cursor: 'pointer', lineHeight: 1.4 }}>
                                Acepto la <Link to="/privacidad" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>Política de Privacidad</Link> y recibir la guía y consejos de entrenamiento por email (puedes darte de baja cuando quieras).
                            </label>
                        </div>

                        {status === 'error' && (
                            <p style={{ fontSize: '0.86rem', color: '#EF4444', margin: '0' }}>
                                Hubo un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.
                            </p>
                        )}
                    </form>
                )}

                <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.45)', marginTop: '1rem', marginBottom: 0 }}>
                    Sin spam. Solo técnica, planificación y consejos reales de aguas abiertas.
                </p>
            </div>
        </div>
    );
};
