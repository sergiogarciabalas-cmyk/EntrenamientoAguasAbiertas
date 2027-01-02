const SITE_NAME = 'Entrenamiento Aguas Abiertas';
const SITE_BRAND = 'Sergi Swim Coach';
const SITE_URL = 'https://entrenamientoaguasabiertas.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const STATIC_ROUTE_SEO = {
    servicios: {
        title: 'Servicios de Entrenamiento de Natación y Aguas Abiertas | Sergi Swim Coach',
        description:
            'Entrenador olímpico en París 2024 y +5 Campeonatos del Mundo. Planes online y mixtos, Pack Progreso Trimestral (5+1) en Cabrils, clases presenciales en el Maresme, clínics e informe técnico para todos los niveles.',
        noscriptHtml: `
            <h1>Servicios de Entrenamiento de Natación y Aguas Abiertas</h1>
            <p>Descubre todos los servicios de Sergi García (Sergi Swim Coach) para nadadores de todos los niveles, online y presencial en Cabrils, Mataró y El Maresme (Barcelona).</p>
            <ul>
                <li><a href="/servicios/pack-progreso-trimestral">Pack Progreso Trimestral (5+1) en Piscina de Cabrils · 300€ (50€/sesión)</a></li>
                <li><a href="/servicios/plan-12-semanas-3k-5k">Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF descargable 39€</a></li>
                <li><a href="/servicios/plan-entrenamiento-online-o-mixto">Planes de entrenamiento individualizados online o mixtos</a></li>
                <li><a href="/servicios/planes-entrenamiento-en-grupo">Planes de entrenamiento en grupo</a></li>
                <li><a href="/clases-presenciales">Clases presenciales de natación y aguas abiertas</a></li>
                <li><a href="/servicios/clinics-presenciales">Clínics presenciales de tecnificación</a></li>
                <li><a href="/servicios/asesoramiento-entrenamiento">Asesoramiento sobre entrenamiento</a></li>
                <li><a href="/servicios/informe-tecnico-y-antropometria">Informe técnico biomecánico y antropometría</a></li>
            </ul>`,
    },
    'servicios/plan-12-semanas-3k-5k': {
        title: 'Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF | Sergi Swim Coach',
        description:
            'Descarga el plan completo de 12 semanas (36 sesiones, 121.500 m) para preparar travesías de 3K a 5K. Incluye test CSS, zonas de intensidad, glosario y vídeos técnicos. Pago único 39€.',
        schema: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: 'Plan Entrenamiento Aguas Abiertas 12 Semanas (3K–5K) · PDF',
            description:
                '36 sesiones progresivas (121.500 m) en PDF de 16 páginas para preparar travesías de 3 a 5 km, con test CSS, zonas de intensidad, glosario y vídeos técnicos.',
            brand: { '@type': 'Brand', name: 'Sergi Swim Coach' },
            offers: {
                '@type': 'Offer',
                price: '39',
                priceCurrency: 'EUR',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/servicios/plan-12-semanas-3k-5k`,
            },
        },
        noscriptHtml: `
            <h1>Plan de Entrenamiento Aguas Abiertas: 12 Semanas (3K–5K) · PDF</h1>
            <p>36 sesiones progresivas (121.500 m) por 39€ (pago único, IVA incluido). Incluye guía de uso, glosario, zonas de intensidad (AEL, AEM, UAN, AEI, VEL), test CSS en la Semana 4, vídeos técnicos en YouTube y cupón de 15€ para tu primer mes de Plan Online.</p>
            <p><a href="/contacto?servicio=Plan+12+Semanas+3K-5K+(PDF)">Solicitar o comprar Plan 12 Semanas (39€)</a></p>`,
    },
    'servicios/pack-progreso-trimestral': {
        title: 'Pack Progreso Trimestral (5+1) · Piscina de Cabrils | Sergi García',
        description:
            'Contrata 5 sesiones presenciales de 1 hora en la piscina de Cabrils por 300€ (IVA incluido) y obtén 1 entrenamiento gratis (50€/sesión). Sin entrada del entrenador.',
        hreflang: `<link rel="alternate" hreflang="es" href="${SITE_URL}/servicios/pack-progreso-trimestral" />\n    <link rel="alternate" hreflang="ca" href="${SITE_URL}/classes-natacio-maresme" />`,
        schema: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Pack Progreso Trimestral (5+1) · Piscina de Cabrils',
            description:
                '5 sesiones presenciales de 1 hora + 1 sesión gratuita de regalo (6 sesiones de 60 minutos) en la piscina de Cabrils por 300€ IVA incluido (50€/sesión). Sin coste de entrada para el entrenador.',
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: 'Cabrils, Barcelona',
            offers: {
                '@type': 'Offer',
                price: '300',
                priceCurrency: 'EUR',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/servicios/pack-progreso-trimestral`,
            },
        },
        noscriptHtml: `
            <h1>Pack Progreso Trimestral (5+1) · Piscina de Cabrils</h1>
            <p>Contrata 5 sesiones presenciales de 1 hora en la piscina de Cabrils por 300€ (IVA incluido) y obtén 1 entrenamiento gratuito de regalo (50€/sesión en lugar de 60€).</p>
            <p>Duración estricta de 60 minutos por sesión. Sin coste de entrada del entrenador. Validez de 3 meses desde la primera sesión. Mínimo recomendado de 2 clases al mes.</p>
            <p><a href="/contacto?servicio=Pack+Progreso+Trimestral+(5%2B1)">Reservar mi Pack (5+1)</a></p>`,
    },
    'servicios/plan-entrenamiento-online-o-mixto': {
        title: 'Planes de Entrenamiento de Natación Online y Mixtos | Sergi Swim Coach',
        description:
            'Planes mensuales individualizados de natación y aguas abiertas desde 60€/mes (online) o 90€/mes (mixto con clase presencial). Seguimiento real con Sergi García.',
        schema: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Planes de entrenamiento individualizados online o mixtos',
            description:
                'Plan de entrenamiento mensual adaptado a tu nivel y objetivos para piscina y aguas abiertas, con seguimiento mediante aplicación.',
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: 'España (Online) y El Maresme (Barcelona)',
            offers: {
                '@type': 'Offer',
                price: '60',
                priceCurrency: 'EUR',
                url: `${SITE_URL}/servicios/plan-entrenamiento-online-o-mixto`,
            },
        },
        noscriptHtml: `
            <h1>Planes de Entrenamiento Individualizados (Online y Mixto)</h1>
            <p>Plan mensual online desde 60€/mes y plan mixto individualizado con clase presencial por 90€/mes. Adaptados a piscina y aguas abiertas con seguimiento en aplicación.</p>
            <p><a href="/contacto">Solicitar plan de entrenamiento</a></p>`,
    },
    'servicios/planes-entrenamiento-en-grupo': {
        title: 'Planes de Entrenamiento de Natación en Grupo | Sergi Swim Coach',
        description:
            'Entrena en grupo con planificación online mensual y 1 clase presencial al mes en piscina o mar. Desde 35€/mes por persona para clubes y grupos de nadadores.',
        noscriptHtml: `
            <h1>Planes de Entrenamiento en Grupo</h1>
            <p>Planificación online mensual y 1 clase presencial en grupo al mes para grupos de 5 a más de 21 nadadores (desde 35€/mes por persona).</p>
            <p><a href="/contacto">Consultar tarifas para tu grupo</a></p>`,
    },
    'servicios/clinics-presenciales': {
        title: 'Clínics Presenciales de Aguas Abiertas y Natación | Sergi Swim Coach',
        description:
            'Clínics presenciales de día completo, medio día o teóricos para clubes, grupos y eventos de aguas abiertas. Técnica, táctica y ponencias con Sergi García.',
        noscriptHtml: `
            <h1>Clínics Presenciales de Aguas Abiertas</h1>
            <p>Propuestas de día completo (10 horas), medio día (4 horas) o clínic teórico para grupos, clubes y eventos deportivos.</p>
            <p><a href="/contacto">Solicitar información para clínic presencial</a></p>`,
    },
    'servicios/asesoramiento-entrenamiento': {
        title: 'Asesoramiento de Entrenamiento en Aguas Abiertas | Sergi Swim Coach',
        description:
            'Asesorías individuales por videoconferencia (60€/h) o presenciales (100€/h) sobre técnica, planificación, material y estrategia en aguas abiertas.',
        noscriptHtml: `
            <h1>Asesoramiento sobre Entrenamiento</h1>
            <p>Sesiones individuales por videoconferencia (60€/hora) o presenciales (100€/hora) para resolver dudas de técnica, planificación, nutrición y estrategia de travesías.</p>
            <p><a href="/contacto">Reservar asesoramiento</a></p>`,
    },
    'servicios/informe-tecnico-y-antropometria': {
        title: 'Informe Técnico de Natación y Antropometría | Sergi Swim Coach',
        description:
            'Análisis biomecánico completo de tu técnica de natación y valoración de resistencia (60€) o estudio antropométrico (60€) con Sergi García.',
        noscriptHtml: `
            <h1>Informe Técnico y Antropometría</h1>
            <p>Análisis biomecánico de tu técnica con valoración de resistencia (60€/informe) y estudio de antropometría (60€/informe).</p>
            <p><a href="/contacto">Solicitar informe técnico</a></p>`,
    },
    'clases-presenciales': {
        title: 'Clases Presenciales de Natación en Cabrils y Maresme | Sergi Swim Coach',
        description:
            'Clases particulares de natación y aguas abiertas en piscina o mar en Cabrils, Mataró y El Maresme. Individuales (60€/60 min) y grupos de 2 a 10+ personas.',
        noscriptHtml: `
            <h1>Clases Presenciales de Natación y Aguas Abiertas</h1>
            <p>Sesiones presenciales de 60 minutos en piscina o en el mar en Cabrils, Mataró y El Maresme. Desde clase individual (60€/hora) hasta grupos reducidos de 2 a 10 personas y grupos grandes.</p>
            <p><a href="/servicios/pack-progreso-trimestral">Ver Pack Progreso Trimestral (5+1) en Piscina de Cabrils</a></p>`,
    },
    'classes-natacio-maresme': {
        lang: 'ca',
        title: 'Classes Particulars de Natació al Maresme i Cabrils | Sergi Swim Coach',
        description:
            'Classes particulars de natació per a adults i aigües obertes a Cabrils, Mataró i El Maresme amb Sergi Garcia, entrenador olímpic a París 2024. Pack Progrés Trimestral (5+1) per 300 € (50 €/sessió).',
        hreflang: `<link rel="alternate" hreflang="ca" href="${SITE_URL}/classes-natacio-maresme" />\n    <link rel="alternate" hreflang="es" href="${SITE_URL}/servicios/pack-progreso-trimestral" />`,
        schema: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            inLanguage: 'ca',
            name: 'Classes particulars de natació i aigües obertes a Cabrils, Mataró i El Maresme',
            description:
                'Classes particulars de natació per a adults i aigües obertes amb Sergi Garcia (entrenador olímpic a París 2024). Pack Progrés Trimestral (5+1) a la piscina de Cabrils per 300 € (50 €/sessió).',
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: ['Cabrils', 'Mataró', 'Argentona', 'Vilassar de Mar', 'Premià de Mar', 'El Maresme', 'Barcelona'],
            offers: {
                '@type': 'Offer',
                price: '300',
                priceCurrency: 'EUR',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/classes-natacio-maresme`,
            },
        },
        noscriptHtml: `
            <h1>Classes Particulars de Natació al Maresme i Piscina de Cabrils</h1>
            <p>Millora la teva tècnica de crol i prepara travessies d'aigües obertes amb Sergi Garcia, entrenador olímpic a París 2024 i +5 Campionats del Món. Tots els nivells a Cabrils, Mataró, Argentona, Vilassar, Premià i El Maresme.</p>
            <p>Pack Progrés Trimestral (5+1) a la Piscina de Cabrils: 300 € (IVA inclòs), 6 sessions de 60 minuts (50 €/sessió), sense entrada de l'entrenador.</p>
            <p>Tarifes classes presencials de 60 min: 1 pers 60 € · 2 pers 50 €/p · 3 pers 40 €/p · 4 pers 35 €/p · 5-10 pers 25 €/p · 11+ pers 20 €/p.</p>
            <p><a href="/contacto?servicio=Pack+Progreso+Trimestral+(5%2B1)">Reservar classe o Pack (5+1)</a></p>`,
    },
    'sobre-mi': {
        title: 'Sobre Sergi García · Entrenador de Aguas Abiertas | Sergi Swim Coach',
        description:
            'Conoce la trayectoria de Sergi García Balastegui, entrenador olímpico en París 2024 y técnico en más de 5 Campeonatos del Mundo de aguas abiertas, con metodología adaptada a todos los niveles.',
        noscriptHtml: `
            <h1>Sobre Sergi García Balastegui</h1>
            <p>Entrenador de natación y aguas abiertas de alto rendimiento. Especialista en técnica, preparación de travesías y entrenamiento basado en datos.</p>`,
    },
    contacto: {
        title: 'Contacto y Reserva de Entrenamientos | Sergi Swim Coach',
        description:
            'Contacta con Sergi García para contratar planes de entrenamiento online, clases presenciales, Pack Progreso Trimestral (5+1) en Cabrils o clínics.',
        noscriptHtml: `
            <h1>Contacto · Sergi Swim Coach</h1>
            <p>Escríbenos a sergiogarciabalas@gmail.com o por WhatsApp al +34 627 767 412 para reservar tu plan de entrenamiento, clases en Cabrils o clínic presencial.</p>`,
    },
    blog: {
        title: 'Blog de Natación y Aguas Abiertas | Sergi Swim Coach',
        description:
            'Artículos sobre técnica de crol, entrenamientos gratuitos, neopreno, ritmos de 10 km, World Ranking y preparación de travesías en aguas abiertas.',
        noscriptHtml: `
            <h1>Blog de Natación y Aguas Abiertas</h1>
            <p>Consejos, análisis y entrenamientos de aguas abiertas publicados por Sergi García (Sergi Swim Coach).</p>`,
    },
    webinars: {
        title: 'Plan de Entrenamiento de Fuerza y Webinars | Sergi Swim Coach',
        description:
            'Complementa tu natación y mejora tu rendimiento en aguas abiertas con planes de entrenamiento de fuerza (30€) y formación específica.',
        noscriptHtml: `
            <h1>Plan de Entrenamiento de Fuerza y Webinars</h1>
            <p>Formación específica y planificación de fuerza orientada a nadadores de piscina y aguas abiertas.</p>`,
    },
};

const escapeHtmlAttr = (value = '') =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const replaceMetaTag = (html, regex, replacement) =>
    regex.test(html) ? html.replace(regex, replacement) : html;

export default async function handler(req, res) {
    const { slug, route } = req.query;

    try {
        const indexUrl = `${SITE_URL}/index.html`;
        const resp = await fetch(indexUrl);
        let html = await resp.text();

        const normalizedRoute = typeof route === 'string' ? route.replace(/^\/+|\/+$/g, '') : '';

        // 1. Rutas de servicios y páginas principales
        if (normalizedRoute && STATIC_ROUTE_SEO[normalizedRoute]) {
            const seo = STATIC_ROUTE_SEO[normalizedRoute];
            const canonicalUrl = `${SITE_URL}/${normalizedRoute}`;
            const safeTitle = escapeHtmlAttr(seo.title);
            const safeDesc = escapeHtmlAttr(seo.description);

            html = replaceMetaTag(html, /<title>.*?<\/title>/s, `<title>${safeTitle}</title>`);
            html = replaceMetaTag(html, /<meta name="description" content=".*?"\s*\/?>/s, `<meta name="description" content="${safeDesc}" />`);
            html = replaceMetaTag(html, /<link rel="canonical" href=".*?"\s*\/?>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
            html = replaceMetaTag(html, /<meta property="og:url" content=".*?"\s*\/?>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
            html = replaceMetaTag(html, /<meta property="og:title" content=".*?"\s*\/?>/s, `<meta property="og:title" content="${safeTitle}" />`);
            html = replaceMetaTag(html, /<meta property="og:description" content=".*?"\s*\/?>/s, `<meta property="og:description" content="${safeDesc}" />`);
            html = replaceMetaTag(html, /<meta (name|property)="twitter:url" content=".*?"\s*\/?>/s, `<meta name="twitter:url" content="${canonicalUrl}" />`);
            html = replaceMetaTag(html, /<meta (name|property)="twitter:title" content=".*?"\s*\/?>/s, `<meta name="twitter:title" content="${safeTitle}" />`);
            html = replaceMetaTag(html, /<meta (name|property)="twitter:description" content=".*?"\s*\/?>/s, `<meta name="twitter:description" content="${safeDesc}" />`);

            if (seo.lang) {
                html = replaceMetaTag(html, /<html lang="es">/, `<html lang="${seo.lang}">`);
            }
            if (seo.hreflang) {
                html = html.replace(/<\/head>/, `    ${seo.hreflang}\n  </head>`);
            }
            if (seo.schema) {
                html = html.replace(
                    /<\/head>/,
                    `  <script id="ssr-jsonld" type="application/ld+json">${JSON.stringify(seo.schema)}</script>\n  </head>`
                );
            }

            if (seo.noscriptHtml) {
                html = replaceMetaTag(
                    html,
                    /<noscript>[\s\S]*?<\/noscript>/,
                    `<noscript>${seo.noscriptHtml}</noscript>`
                );
            }
        }

        // 2. Artículos del blog (/blog/:slug)
        if (slug && slug !== 'undefined' && slug !== '') {
            const projectId = 't01yxrzf';
            const dataset = 'production';
            const query = encodeURIComponent(`*[_type == "post" && slug.current == "${slug}"][0]{
                title,
                excerpt,
                publishedAt,
                _updatedAt,
                "authorName": author->name,
                "imageUrl": mainImage.asset->url
            }`);

            const sanityUrl = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${query}`;
            const sanityResp = await fetch(sanityUrl);
            const data = await sanityResp.json();

            if (data.result) {
                const post = data.result;
                const articleUrl = `${SITE_URL}/blog/${slug}`;

                html = replaceMetaTag(html, /<link rel="canonical" href=".*?"\s*\/?>/g, `<link rel="canonical" href="${articleUrl}" />`);
                html = replaceMetaTag(html, /<meta property="og:type" content=".*?"\s*\/?>/g, '<meta property="og:type" content="article" />');
                html = replaceMetaTag(html, /<meta property="og:url" content=".*?"\s*\/?>/g, `<meta property="og:url" content="${articleUrl}" />`);
                html = replaceMetaTag(html, /<meta property="og:site_name" content=".*?"\s*\/?>/g, `<meta property="og:site_name" content="${SITE_NAME}" />`);
                html = replaceMetaTag(html, /<meta (name|property)="twitter:url" content=".*?"\s*\/?>/g, `<meta name="twitter:url" content="${articleUrl}" />`);
                html = replaceMetaTag(html, /<meta (name|property)="twitter:site" content=".*?"\s*\/?>/g, '<meta name="twitter:site" content="@SergiSwimCoach" />');

                if (post.title) {
                    const safeTitle = escapeHtmlAttr(post.title);
                    const titleWithBrand = `${safeTitle} | ${SITE_BRAND}`;
                    html = replaceMetaTag(html, /<title>.*?<\/title>/g, `<title>${titleWithBrand}</title>`);
                    html = replaceMetaTag(html, /<meta property="og:title" content=".*?"\s*\/?>/g, `<meta property="og:title" content="${safeTitle}" />`);
                    html = replaceMetaTag(html, /<meta (name|property)="twitter:title" content=".*?"\s*\/?>/g, `<meta name="twitter:title" content="${titleWithBrand}" />`);
                    html = replaceMetaTag(html, /<meta property="og:image:alt" content=".*?"\s*\/?>/g, `<meta property="og:image:alt" content="${safeTitle} | ${SITE_NAME}" />`);
                    html = replaceMetaTag(html, /<meta (name|property)="twitter:image:alt" content=".*?"\s*\/?>/g, `<meta name="twitter:image:alt" content="${safeTitle} | ${SITE_NAME}" />`);
                    html = html.replace(/<\/head>/, `  <meta property="article:publisher" content="${SITE_NAME}" />\n  </head>`);
                }

                if (post.excerpt) {
                    const safeExcerpt = escapeHtmlAttr(post.excerpt);
                    html = replaceMetaTag(html, /<meta name="description" content=".*?"\s*\/?>/g, `<meta name="description" content="${safeExcerpt}" />`);
                    html = replaceMetaTag(html, /<meta property="og:description" content=".*?"\s*\/?>/g, `<meta property="og:description" content="${safeExcerpt}" />`);
                    html = replaceMetaTag(html, /<meta (name|property)="twitter:description" content=".*?"\s*\/?>/g, `<meta name="twitter:description" content="${safeExcerpt}" />`);
                }

                const shareImageUrl = post.imageUrl
                    ? `${SITE_URL}/og-cache/${encodeURIComponent(slug)}.jpg?v=20260402-static`
                    : DEFAULT_OG_IMAGE;
                const safeAlt = escapeHtmlAttr(`${post.title || SITE_BRAND} | ${SITE_NAME}`);
                html = replaceMetaTag(html, /<meta property="og:image" content=".*?"\s*\/?>/g, `<meta property="og:image" content="${shareImageUrl}" />`);
                html = replaceMetaTag(html, /<meta property="og:image:alt" content=".*?"\s*\/?>/g, `<meta property="og:image:alt" content="${safeAlt}" />`);
                html = replaceMetaTag(html, /<meta property="og:image:secure_url" content=".*?"\s*\/?>/g, `<meta property="og:image:secure_url" content="${shareImageUrl}" />`);
                html = replaceMetaTag(html, /<meta property="og:image:type" content=".*?"\s*\/?>/g, '<meta property="og:image:type" content="image/jpeg" />');
                html = replaceMetaTag(html, /<meta property="og:image:width" content=".*?"\s*\/?>/g, '<meta property="og:image:width" content="1200" />');
                html = replaceMetaTag(html, /<meta property="og:image:height" content=".*?"\s*\/?>/g, '<meta property="og:image:height" content="630" />');
                html = replaceMetaTag(html, /<meta (name|property)="twitter:image" content=".*?"\s*\/?>/g, `<meta name="twitter:image" content="${shareImageUrl}" />`);
                html = replaceMetaTag(html, /<meta (name|property)="twitter:image:alt" content=".*?"\s*\/?>/g, `<meta name="twitter:image:alt" content="${safeAlt}" />`);

                const blogSchema = {
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: post.title || SITE_NAME,
                    description: post.excerpt || '',
                    image: shareImageUrl,
                    url: articleUrl,
                    mainEntityOfPage: articleUrl,
                    author: {
                        '@type': 'Person',
                        name: post.authorName || 'Sergi García Balastegui',
                    },
                    publisher: { '@id': `${SITE_URL}/#organization` },
                    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
                    ...(post._updatedAt ? { dateModified: post._updatedAt } : {}),
                };
                html = html.replace(
                    /<\/head>/,
                    `  <script id="ssr-jsonld" type="application/ld+json">${JSON.stringify(blogSchema)}</script>\n  </head>`
                );

                html = replaceMetaTag(
                    html,
                    /<noscript>[\s\S]*?<\/noscript>/,
                    `<noscript><article><h1>${escapeHtmlAttr(post.title || '')}</h1><p>${escapeHtmlAttr(post.excerpt || '')}</p><p><a href="/servicios">Ver servicios de entrenamiento de Sergi Swim Coach</a></p></article></noscript>`
                );
            }
        }

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
        res.status(200).send(html);
    } catch (err) {
        console.error('Error in api/og:', err);
        res.status(500).send('Falló el renderizado dinámico del bot, pero sigues vivo.');
    }
}
