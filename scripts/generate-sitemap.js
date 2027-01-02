import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ID = 't01yxrzf';
const DATASET = 'production';
const API_VERSION = '2024-01-01';
const SITE_URL = 'https://entrenamientoaguasabiertas.com';

async function fetchSanity(query) {
    const encodedQuery = encodeURIComponent(query);
    const url = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodedQuery}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return data.result;
}

async function generateSitemap() {
    console.log('Generando sitemap.xml automático...');

    try {
        const posts = await fetchSanity(`*[_type == "post"]{ "slug": slug.current, _updatedAt }`);
        const services = await fetchSanity(`*[_type == "service"]{ "slug": slug.current, _updatedAt }`);

        const staticRoutes = [
            { path: '/', changefreq: 'weekly', priority: '1.0' },
            { path: '/servicios', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/pack-progreso-trimestral', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/plan-12-semanas-3k-5k', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/plan-entrenamiento-online-o-mixto', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/planes-entrenamiento-en-grupo', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/clinics-presenciales', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/asesoramiento-entrenamiento', changefreq: 'weekly', priority: '0.9' },
            { path: '/servicios/informe-tecnico-y-antropometria', changefreq: 'weekly', priority: '0.9' },
            { path: '/clases-presenciales', changefreq: 'weekly', priority: '0.9' },
            { path: '/classes-natacio-maresme', changefreq: 'weekly', priority: '0.9' },
            { path: '/sobre-mi', changefreq: 'monthly', priority: '0.8' },
            { path: '/blog', changefreq: 'weekly', priority: '0.8' },
            { path: '/contacto', changefreq: 'monthly', priority: '0.8' },
            { path: '/webinars', changefreq: 'monthly', priority: '0.7' },
            { path: '/aviso-legal', changefreq: 'yearly', priority: '0.3' },
            { path: '/privacidad', changefreq: 'yearly', priority: '0.3' },
            { path: '/cookies', changefreq: 'yearly', priority: '0.3' },
        ];

        const seenUrls = new Set();
        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
        xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

        const addUrl = (loc, changefreq, priority, lastmod) => {
            if (seenUrls.has(loc)) return;
            seenUrls.add(loc);
            xml += `  <url>\n`;
            xml += `    <loc>${loc}</loc>\n`;
            if (lastmod) {
                xml += `    <lastmod>${new Date(lastmod).toISOString()}</lastmod>\n`;
            }
            xml += `    <changefreq>${changefreq}</changefreq>\n`;
            xml += `    <priority>${priority}</priority>\n`;
            xml += `  </url>\n`;
        };

        staticRoutes.forEach(({ path: routePath, changefreq, priority }) => {
            addUrl(`${SITE_URL}${routePath}`, changefreq, priority);
        });

        if (posts) {
            posts.forEach((post) => {
                if (!post.slug) return;
                addUrl(`${SITE_URL}/blog/${post.slug}`, 'monthly', '0.7', post._updatedAt);
            });
        }

        if (services) {
            services.forEach((service) => {
                if (!service.slug) return;
                addUrl(`${SITE_URL}/servicios/${service.slug}`, 'weekly', '0.9', service._updatedAt);
            });
        }

        const publicPath = path.resolve(__dirname, '../public/sitemap.xml');
        fs.writeFileSync(publicPath, xml + '</urlset>\n');

        console.log(`✅ Sitemap generado exitosamente en public/sitemap.xml con ${seenUrls.size} URLs únicas.`);
        process.exit(0);
    } catch (error) {
        console.error('Error generando sitemap:', error);
        process.exit(1);
    }
}

generateSitemap();
