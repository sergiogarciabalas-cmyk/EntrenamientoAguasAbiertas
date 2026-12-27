import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { client } from '../sanity';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { PortableText } from '@portabletext/react';
import imageUrlBuilder from '@sanity/image-url';
import { ArrowLeft, ArrowRight, Clock, Share2, MessageCircle, Link as LinkIcon, Twitter, Facebook, Linkedin } from 'lucide-react';
import he from 'he';
import { useSEO } from '../hooks/useSEO';
import { Newsletter } from '../components/Newsletter';
import { resolveCmsLink } from '../utils/resolveCmsLink';

const LEGACY_IMAGE_REPLACEMENTS: Record<string, string> = {
    '/wp-content/uploads/entrenamiento-polarizado-1024x798.png': '/entrenamiento-polarizado-zonas.png',
    'https://www.entrenamientoaguasabiertas.com/wp-content/uploads/entrenamiento-polarizado-1024x798.png': '/entrenamiento-polarizado-zonas.png',
};

const replaceLegacyHtml = (html: string) => {
    let normalizedHtml = html;

    for (const [legacySrc, replacementSrc] of Object.entries(LEGACY_IMAGE_REPLACEMENTS)) {
        normalizedHtml = normalizedHtml.split(legacySrc).join(replacementSrc);
    }

    return normalizedHtml.replace(/\sclass="[^"]*lazyload[^"]*"/gi, '');
};

const builder = imageUrlBuilder(client);
function urlFor(source: any) {
    return builder.image(source);
}

// Custom components to style the rich text correctly
const ptComponents: any = {
    types: {
        image: ({ value }: any) => {
            if (!value?.asset?._ref) {
                return null
            }
            return (
                <img
                    alt={value.alt || ' '}
                    loading="lazy"
                    src={urlFor(value).width(800).fit('max').auto('format').url()}
                    style={{ width: '100%', borderRadius: '1rem', marginTop: '2rem', marginBottom: '2rem' }}
                />
            )
        },
        htmlBlock: ({ value }: any) => {
            if (!value?.html) return null;
            return (
                <div
                    className="wp-raw-html"
                    style={{ margin: '2rem 0', width: '100%', overflowX: 'auto' }}
                    dangerouslySetInnerHTML={{ __html: replaceLegacyHtml(value.html) }}
                />
            );
        }
    },
    block: {
        h1: ({ children }: any) => <h1 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '2rem' }}>{children}</h1>,
        h2: ({ children }: any) => <h2 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '1.5rem' }}>{children}</h2>,
        h3: ({ children }: any) => <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem', fontSize: '1.25rem' }}>{children}</h3>,
        normal: ({ children }: any) => {
            const decoded = typeof children === 'string' ? he.decode(children) : (Array.isArray(children) ? children.map(c => typeof c === 'string' ? he.decode(c) : c) : children);
            return <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>{decoded}</p>;
        },
        blockquote: ({ children }: any) => <blockquote style={{ borderLeft: '4px solid var(--color-primary)', paddingLeft: '1rem', fontStyle: 'italic', margin: '2rem 0', color: 'var(--color-text-muted)' }}>{children}</blockquote>,
    },
    list: {
        bullet: ({ children }: any) => <ul style={{ marginBottom: '1.5rem', paddingLeft: '2rem' }}>{children}</ul>,
        number: ({ children }: any) => <ol style={{ marginBottom: '1.5rem', paddingLeft: '2rem' }}>{children}</ol>,
    },
    listItem: {
        bullet: ({ children }: any) => <li style={{ marginBottom: '0.5rem' }}>{children}</li>,
    },
    marks: {
        link: ({ children, value }: any) => {
            const resolvedLink = resolveCmsLink(value?.href);

            if (resolvedLink.isInternal) {
                return (
                    <Link to={resolvedLink.href} style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
                        {children}
                    </Link>
                );
            }

            return (
                <a
                    href={resolvedLink.href}
                    rel={resolvedLink.openInNewTab ? 'noreferrer noopener' : undefined}
                    target={resolvedLink.openInNewTab ? '_blank' : undefined}
                    style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}
                >
                    {children}
                </a>
            );
        },
    },
}

export const Post = () => {
    const { slug } = useParams();
    const [postData, setPostData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);
    const [sharing, setSharing] = useState(false);

    const extractText = (blocks: any[]): string => {
        if (!blocks || !Array.isArray(blocks)) return '';
        return blocks.map(block => {
            if (block._type !== 'block' || !block.children) return '';
            return block.children.map((child: { text: string }) => child.text).join('');
        }).join(' ');
    };

    const readingTime = Math.max(1, Math.ceil(extractText(postData?.body).split(/\s+/).length / 200));
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const decodedTitle = postData ? he.decode(postData.title || '') : '';
    const shareText = postData?.excerpt || decodedTitle;
    const encodedUrl = encodeURIComponent(currentUrl);
    const encodedTitle = encodeURIComponent(decodedTitle);
    const encodedShareText = encodeURIComponent(`${shareText} ${currentUrl}`.trim());
    const canUseNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

    const shareLinks = {
        whatsapp: `https://api.whatsapp.com/send?text=${encodedShareText}`,
        x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    };

    const openSharePopup = (url: string, label: string) => {
        if (typeof window === 'undefined') return;

        const width = 640;
        const height = 720;
        const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2));
        const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2));
        const features = `width=${width},height=${height},left=${left},top=${top},toolbar=0,menubar=0,location=0,status=0,resizable=1,scrollbars=1`;

        window.open(url, `share-${label}`, features);
    };

    const shareNatively = async () => {
        if (!canUseNativeShare) return false;

        try {
            setSharing(true);
            await navigator.share({
                title: decodedTitle,
                text: shareText,
                url: currentUrl,
            });
            return true;
        } catch (error) {
            if ((error as Error)?.name !== 'AbortError') {
                console.error('No se pudo abrir el panel de compartir nativo', error);
            }
            return false;
        } finally {
            setSharing(false);
        }
    };

    const handleSocialShare = async (platform: keyof typeof shareLinks) => {
        if (typeof window === 'undefined') return;

        const isMobile = window.matchMedia('(max-width: 768px)').matches;

        // En móvil, Facebook comparte mejor a través del panel nativo que con su sharer web.
        if (platform === 'facebook' && isMobile && canUseNativeShare) {
            const shared = await shareNatively();
            if (shared) return;
        }

        const targetUrl = shareLinks[platform];

        if (isMobile) {
            window.location.href = targetUrl;
            return;
        }

        openSharePopup(targetUrl, platform);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(currentUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const schemaData = postData ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": he.decode(postData.title || ''),
        "description": postData.excerpt || '',
        "image": postData.mainImage ? [urlFor(postData.mainImage).width(1200).height(630).url()] : ['https://entrenamientoaguasabiertas.com/og-image.jpg'],
        "datePublished": postData.publishedAt ? new Date(postData.publishedAt).toISOString() : '',
        "author": [{
            "@type": "Person",
            "name": postData.authorName || 'Sergi García',
            "url": "https://entrenamientoaguasabiertas.com/sobre-mi"
        }],
        "publisher": {
            "@type": "Organization",
            "name": "Sergi Swim Coach",
            "logo": {
                "@type": "ImageObject",
                "url": "https://entrenamientoaguasabiertas.com/favicon.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://entrenamientoaguasabiertas.com/blog/${slug}`
        }
    } : undefined;

    useSEO({
        title: postData ? `${he.decode(postData.title || '')} | Sergi García Blog` : 'Cargando artículo...',
        description: postData?.excerpt || 'Artículo del blog sobre natación y entrenamiento en aguas abiertas.',
        canonical: postData ? `https://entrenamientoaguasabiertas.com/blog/${slug}` : undefined,
        ogImage: postData?.mainImage ? urlFor(postData.mainImage).width(1200).height(630).url() : undefined,
        ogType: 'article',
        schema: schemaData
    });

    useEffect(() => {
        client.fetch(`
      *[_type == "post" && slug.current == $slug][0]{
        title,
        excerpt,
        "authorName": author->name,
        "authorImage": author->image,
        mainImage,
        publishedAt,
        body
      }
    `, { slug })
            .then((data) => {
                setPostData(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    }, [slug]);

    if (loading) {
        return <div style={{ paddingTop: '150px', textAlign: 'center' }}>Cargando artículo...</div>;
    }

    if (!postData) {
        return (
            <div style={{ paddingTop: '150px', textAlign: 'center', minHeight: '60vh' }}>
                <h2>Artículo no encontrado</h2>
                <Link to="/blog" className="btn btn-outline" style={{ marginTop: '1rem' }}>Volver al Blog</Link>
            </div>
        );
    }

    return (
        <div style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
            <article className="container" style={{ maxWidth: '800px' }}>
                <RevealOnScroll>
                    <Link to="/blog" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                        <ArrowLeft size={16} /> Volver al Blog
                    </Link>

                    <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: '1.2', marginBottom: '1.5rem' }}>
                        {he.decode(postData.title || '')}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                        {postData.authorImage && (
                            <img
                                src={urlFor(postData.authorImage).width(50).height(50).url()}
                                alt={postData.authorName}
                                style={{ borderRadius: '50%', width: '50px', height: '50px', objectFit: 'cover' }}
                            />
                        )}
                        <div>
                            <p style={{ fontWeight: 'bold', margin: '0 0 0.2rem 0' }}>{postData.authorName}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                                {postData.publishedAt && (
                                    <span>
                                        {new Date(postData.publishedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </span>
                                )}
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    <Clock size={14} /> {readingTime} min lectura
                                </span>
                            </div>
                        </div>
                    </div>
                </RevealOnScroll>

                {postData.mainImage && (
                    <RevealOnScroll className="delay-1">
                        <img
                            src={urlFor(postData.mainImage).width(1200).height(600).url()}
                            alt={postData.title}
                            style={{ width: '100%', borderRadius: '1rem', marginBottom: '3rem', objectFit: 'cover', maxHeight: '500px' }}
                        />
                    </RevealOnScroll>
                )}

                <RevealOnScroll className="delay-2">
                    <div className="portable-text-container" style={{ fontSize: '1.1rem' }}>
                        <PortableText value={postData.body} components={ptComponents} />
                    </div>
                </RevealOnScroll>

                <RevealOnScroll className="delay-3">
                    <section
                        className="glass"
                        style={{
                            marginTop: '3.5rem',
                            padding: '2.25rem',
                            borderRadius: '1.25rem',
                            border: '1px solid rgba(0, 242, 254, 0.25)',
                            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.06), rgba(15, 23, 42, 0.65))',
                        }}
                    >
                        <h3 style={{ fontSize: '1.45rem', marginBottom: '0.6rem', color: '#ffffff' }}>
                            ¿Quieres mejorar tu técnica o preparar tu próxima travesía?
                        </h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                            Entrena con metodología científica y seguimiento real junto a Sergi García (online o presencial en el Maresme).
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
                            <Link
                                to="/servicios/plan-entrenamiento-online-o-mixto"
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.4rem',
                                    padding: '1.25rem',
                                    borderRadius: '0.9rem',
                                    background: 'rgba(255, 255, 255, 0.04)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                            >
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--color-primary)' }}>ONLINE / MIXTO</span>
                                <strong style={{ color: '#ffffff', fontSize: '1.05rem' }}>Planes de Entrenamiento Online</strong>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Desde 60€/mes · Plan 100% adaptado a tu nivel y objetivos</span>
                            </Link>
                            <Link
                                to="/servicios/pack-progreso-trimestral"
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.4rem',
                                    padding: '1.25rem',
                                    borderRadius: '0.9rem',
                                    background: 'rgba(0, 242, 254, 0.07)',
                                    border: '1px solid rgba(0, 242, 254, 0.3)',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                }}
                            >
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.06em', color: '#00f2fe' }}>PRESENCIAL · 5+1</span>
                                <strong style={{ color: '#ffffff', fontSize: '1.05rem' }}>Pack Progreso Trimestral (5+1) · Cabrils</strong>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>300€ (50€/sesión) · 5 sesiones + 1 gratis en Piscina de Cabrils</span>
                            </Link>
                        </div>
                        <Link
                            to="/servicios"
                            className="text-gradient"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}
                        >
                            Ver todos los servicios <ArrowRight size={16} />
                        </Link>
                    </section>
                </RevealOnScroll>

                <RevealOnScroll className="delay-3">
                    <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>
                            <Share2 size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }}/> 
                            ¿Te ha servido? ¡Compártelo!
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                            {canUseNativeShare && (
                                <button
                                    onClick={shareNatively}
                                    className="btn btn-primary"
                                    disabled={sharing}
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: sharing ? 0.8 : 1 }}
                                >
                                    <Share2 size={18} /> {sharing ? 'Abriendo...' : 'Compartir'}
                                </button>
                            )}
                            <button onClick={() => void handleSocialShare('whatsapp')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: '#25D366', color: '#25D366' }}>
                                <MessageCircle size={18} /> WhatsApp
                            </button>
                            <button onClick={() => void handleSocialShare('x')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: '#1DA1F2', color: '#1DA1F2' }}>
                                <Twitter size={18} /> X (Twitter)
                            </button>
                            <button onClick={() => void handleSocialShare('facebook')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: '#1877F2', color: '#1877F2' }}>
                                <Facebook size={18} /> Facebook
                            </button>
                            <button onClick={() => void handleSocialShare('linkedin')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: '#0A66C2', color: '#0A66C2' }}>
                                <Linkedin size={18} /> LinkedIn
                            </button>
                            <button onClick={copyToClipboard} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: copied ? '#2ecc71' : 'var(--color-surface)' }}>
                                <LinkIcon size={18} /> {copied ? '¡Copiado!' : 'Copiar Link'}
                            </button>
                        </div>
                    </div>
                </RevealOnScroll>

                <RevealOnScroll className="delay-4">
                    <Newsletter />
                </RevealOnScroll>
            </article>
        </div>
    );
};
