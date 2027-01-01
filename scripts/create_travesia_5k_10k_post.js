import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SANITY_TOKEN = process.env.SANITY_TOKEN;

if (!SANITY_TOKEN) {
  console.error('❌ ERROR: Necesitas definir la variable de entorno SANITY_TOKEN con permisos de escritura.');
  console.error('Ejemplo: SANITY_TOKEN="tu_token_editor" node scripts/create_travesia_5k_10k_post.js');
  process.exit(1);
}

const client = createClient({
  projectId: 't01yxrzf',
  dataset: 'production',
  useCdn: false,
  token: SANITY_TOKEN,
  apiVersion: '2024-02-28',
});

const docId = 'post-como-preparar-travesia-5km-10km-aguas-abiertas';
const authorId = '209ed4e4-537b-4e8a-927c-f5f602933218';
const slug = 'como-preparar-una-travesia-de-5-km-o-10-km-en-aguas-abiertas';
const title = 'Cómo preparar una travesía de 5 km o 10 km en aguas abiertas paso a paso';
const excerpt =
  'Guía paso a paso de entrenador olímpico para preparar una travesía de 5 km o 10 km (Marnaton, Radikal Ocean52): volumen, ritmo CSS, avituallamientos y errores clave.';

let keyCounter = 0;
const nextKey = (prefix = 'k') => `${prefix}_${++keyCounter}`;

const makeBlock = (style, text, marks = []) => ({
  _key: nextKey('blk'),
  _type: 'block',
  style,
  markDefs: [],
  children: [
    {
      _key: nextKey('sp'),
      _type: 'span',
      text,
      marks,
    },
  ],
});

const makeParagraph = (children, markDefs = []) => ({
  _key: nextKey('p'),
  _type: 'block',
  style: 'normal',
  markDefs,
  children: children.map((child) => ({
    _key: nextKey('sp'),
    _type: 'span',
    marks: [],
    ...child,
  })),
});

const makeBullet = (children, markDefs = []) => ({
  _key: nextKey('li'),
  _type: 'block',
  style: 'normal',
  listItem: 'bullet',
  level: 1,
  markDefs,
  children:
    typeof children === 'string'
      ? [{ _key: nextKey('sp'), _type: 'span', text: children, marks: [] }]
      : children.map((child) => ({
          _key: nextKey('sp'),
          _type: 'span',
          marks: [],
          ...child,
        })),
});

const makeLinkDef = (key, href) => ({
  _key: key,
  _type: 'link',
  href,
});

const comparisonTableHtml = `<div style="overflow-x: auto; margin: 1.5rem 0;">
<table style="border-collapse: collapse; width: 100%; min-width: 640px; font-size: 0.92rem;">
  <thead>
    <tr>
      <th style="text-align: left; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Perfil de nadador</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Dist.</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Preparación</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Sesiones/sem</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Media/sesión</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Volumen/sem</th>
      <th style="text-align: center; padding: 0.7rem; border-bottom: 2px solid #00f2fe;">Tirada larga</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 0.65rem; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>Amateur / Finisher</strong><br/><span style="font-size:0.8rem;opacity:0.75;">Terminar con solvencia</span></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>5 km</strong></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">8–12 sem</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">3–4</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">2.500–3.500 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">8.000–13.000 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">3.500–4.500 m</td>
    </tr>
    <tr>
      <td style="padding: 0.65rem; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>Amateur / Finisher</strong><br/><span style="font-size:0.8rem;opacity:0.75;">Terminar con solvencia</span></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>10 km</strong></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">14–20 sem</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">4–5</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">3.000–4.500 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">14.000–22.000 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">5.000–7.000 m</td>
    </tr>
    <tr>
      <td style="padding: 0.65rem; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>Máster competitivo / Avanzado</strong><br/><span style="font-size:0.8rem;opacity:0.75;">Marca o podio categoría</span></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>5 km</strong></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">10–14 sem</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">4–5</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">3.500–4.500 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">15.000–22.000 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">4.500–5.500 m</td>
    </tr>
    <tr>
      <td style="padding: 0.65rem; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>Máster competitivo / Avanzado</strong><br/><span style="font-size:0.8rem;opacity:0.75;">Marca o podio categoría</span></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);"><strong>10 km</strong></td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">16–24 sem</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">5–6</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">4.000–5.500 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">22.000–32.000 m</td>
      <td style="padding: 0.65rem; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">7.000–9.000 m</td>
    </tr>
    <tr style="background: rgba(0, 242, 254, 0.06);">
      <td style="padding: 0.65rem;"><strong>Élite / Profesional</strong><br/><span style="font-size:0.8rem;opacity:0.75;">Nacionales, mundiales y JJOO</span></td>
      <td style="padding: 0.65rem; text-align: center;"><strong>5 y 10 km</strong></td>
      <td style="padding: 0.65rem; text-align: center;">Temporada completa</td>
      <td style="padding: 0.65rem; text-align: center;">9–11</td>
      <td style="padding: 0.65rem; text-align: center;">6.000–8.000 m</td>
      <td style="padding: 0.65rem; text-align: center;">60.000–80.000+ m</td>
      <td style="padding: 0.65rem; text-align: center;">Sesiones dobles y test</td>
    </tr>
  </tbody>
</table>
</div>`;

const body = [
  makeParagraph([
    { text: 'Preparar una travesía de ' },
    { text: '5 km o 10 km en aguas abiertas', marks: ['strong'] },
    {
      text: ' no consiste únicamente en tirarse a la piscina y acumular kilómetros lentos hasta agotar el tiempo disponible. Ese es, precisamente, el error que veo con más frecuencia en nadadores adultos que llegan estancados, con molestias en el hombro o con miedo a quedarse vacíos a mitad de recorrido.',
    },
  ]),
  makeParagraph([
    { text: 'Después de años acompañando a nadadores amateurs, triatletas y deportistas de alto rendimiento —como ' },
    { text: 'entrenador olímpico en París 2024', marks: ['strong'] },
    { text: ' y en más de ' },
    { text: '5 Campeonatos del Mundo', marks: ['strong'] },
    { text: '—, puedo asegurarte que ' },
    { text: 'la estructura y la especificidad valen mucho más que el volumen bruto', marks: ['strong'] },
    { text: '.' },
  ]),
  makeParagraph([
    {
      text: 'En esta guía paso a paso te explico cómo organizar tu preparación para disfrutar y rendir al máximo en tu próxima prueba de 5 km o 10 km (ya sea una Marnaton, Radikal Ocean52 o cualquier travesía de costa).',
    },
  ]),

  makeBlock('h2', '¿Cuánto tiempo y volumen necesitas según tu nivel y edad?'),
  makeParagraph([
    { text: 'No existe un volumen único válido para todos los nadadores: los metros por sesión y por semana cambian por completo según tu ' },
    { text: 'nivel competitivo, tu edad y capacidad de recuperación, tu base técnica', marks: ['strong'] },
    { text: ' y el tiempo real que puedas dedicar a entrenar.' },
  ]),
  makeParagraph([
    { text: 'Para ponerlo en perspectiva: un ' },
    { text: 'nadador profesional de aguas abiertas', marks: ['strong'] },
    { text: ' realiza de media unas ' },
    { text: '9–11 sesiones semanales de 6.000 a 8.000 m (60–80+ km/semana)', marks: ['strong'] },
    { text: ' con dobles sesiones, fuerza específica y control fisiológico. En cambio, un nadador ' },
    { text: 'amateur o máster', marks: ['strong'] },
    { text: ' que compagina piscina con trabajo y familia mueve volúmenes mucho menores, adaptados a si busca terminar disfrutando o competir por marca en su categoría:' },
  ]),
  {
    _key: nextKey('html'),
    _type: 'htmlBlock',
    html: comparisonTableHtml,
  },
  makeBlock('h3', '¿Para quién está pensada esta guía? (y el papel de la edad)'),
  makeBullet([
    { text: 'Edad y recuperación: ', marks: ['strong'] },
    { text: 'en nadadores jóvenes o con pasado competitivo reciente se asimila mejor un volumen alto y días intensos seguidos. En nadadores máster (+40 / +50 años), la salud del hombro, la eficiencia técnica y respetar la recuperación pesan más que acumular metros por inercia.' },
  ]),
  makeBullet([
    { text: 'Enfoque práctico de esta guía: ', marks: ['strong'] },
    { text: 'los pasos que siguen están pensados principalmente como base orientativa para nadadores amateurs y máster que entrenan entre 3 y 6 días por semana. Si buscas marcas exigentes, podio o alto rendimiento, necesitas una planificación 100 % individualizada.' },
  ]),
  makeParagraph([
    {
      text: 'Si tu agenda solo te permite 3 sesiones semanales para un 5 km (o 4 para un 10 km), no pasa nada: la consistencia durante meses vence siempre a una semana perfecta seguida de dos paradas.',
    },
  ]),

  makeBlock('h2', 'Paso 1: Define tus ritmos reales con el Test CSS'),
  makeParagraph([
    {
      text: 'Nadar siempre «a sensaciones» suele llevar al mismo fallo: hacer los días suaves demasiado rápidos y los días exigentes demasiado lentos. La forma más práctica de poner orden es calcular tu ',
    },
    { text: 'Critical Swim Speed (CSS)', marks: ['strong'] },
    { text: ' o velocidad crítica de nado:' },
  ]),
  makeBullet('Calienta bien (300–400 m variados y algunas progresiones).'),
  makeBullet([
    { text: 'Nada ' },
    { text: '400 m', marks: ['strong'] },
    { text: ' al máximo ritmo que puedas sostener de forma uniforme y anota el tiempo en segundos (' },
    { text: 'T400', marks: ['strong'] },
    { text: ').' },
  ]),
  makeBullet('Descansa 8–10 minutos nadando muy suave o flotando.'),
  makeBullet([
    { text: 'Nada ' },
    { text: '200 m', marks: ['strong'] },
    { text: ' al máximo ritmo sostenido y anota el tiempo en segundos (' },
    { text: 'T200', marks: ['strong'] },
    { text: ').' },
  ]),
  makeBlock('blockquote', 'CSS (m/s) = (D2 − D1) ÷ (T2 − T1)   |   Ritmo CSS (s / 100 m) = 100 ÷ CSS'),
  makeParagraph([
    { text: 'donde ' },
    { text: 'D2 y D1', marks: ['strong'] },
    { text: ' son las dos distancias en metros (D2 > D1), y ' },
    { text: 'T2 y T1', marks: ['strong'] },
    { text: ' sus tiempos respectivos en segundos. El ritmo por cada 100 m también equivale a [(T2 − T1) ÷ (D2 − D1)] × 100.' },
  ]),
  makeBlock('h3', '¿Se puede hacer con otras distancias?'),
  makeParagraph([
    {
      text: 'Sí. Aunque 400 m y 200 m es el test clásico más habitual en piscina (y al ser D2 − D1 = 200 m se simplifica en el atajo (T400 − T200) ÷ 2), con la fórmula general puedes usar cualquier pareja de distancias adecuada a tu nivel y objetivo:',
    },
  ]),
  makeBullet([
    { text: '400 m y 200 m: ', marks: ['strong'] },
    { text: 'la referencia clásica más extendida en piscina.' },
  ]),
  makeBullet([
    { text: '800 m y 400 m (o 1.500 m y 400 m): ', marks: ['strong'] },
    { text: 'muy útiles en nadadores de fondo y aguas abiertas para estimar con mayor precisión el ritmo en travesías largas.' },
  ]),
  makeBullet([
    { text: '300 m y 100 m: ', marks: ['strong'] },
    { text: 'opción más accesible para nadadores que están empezando.' },
  ]),
  makeParagraph([
    { text: 'Ejemplo práctico: ', marks: ['strong'] },
    { text: 'con 400 m en 7:20 (440 s) y 200 m en 3:30 (210 s), CSS = (400 − 200) ÷ (440 − 210) = 200 ÷ 230 = 0,87 m/s → Ritmo CSS = 100 ÷ 0,87 ≈ ' },
    { text: '115 s = 1:55/100 m', marks: ['strong'] },
    { text: '. Con 800 m en 15:00 (900 s) y 400 m en 7:20 (440 s), CSS = 400 ÷ 460 = 0,87 m/s → exactamente el mismo ritmo (' },
    { text: '1:55/100 m', marks: ['strong'] },
    { text: '). A partir de ahí puedes estructurar tus zonas:' },
  ]),
  makeBullet([
    { text: 'Z1 · Técnica y recuperación (CSS + 12–20 s/100 m): ', marks: ['strong'] },
    { text: 'calentamientos, ejercicios y vuelta a la calma.' },
  ]),
  makeBullet([
    { text: 'Z2 · Base aeróbica (CSS + 5–10 s/100 m): ', marks: ['strong'] },
    { text: 'la mayoría de tus metros de fondo y eficiencia de brazada.' },
  ]),
  makeBullet([
    { text: 'Z3 · Umbral / Ritmo travesía (CSS + 0–4 s/100 m): ', marks: ['strong'] },
    { text: 'ritmo sólido y sostenible sin disparar el pulso.' },
  ]),
  makeBullet([
    { text: 'Z4 · Cambios de ritmo (CSS − 2–6 s/100 m): ', marks: ['strong'] },
    { text: 'ideal para simular salidas, adelantamientos y giros de boya.' },
  ]),
  makeParagraph(
    [
      { text: 'Si quieres una guía práctica imprimible con este test y un plan base de 4 semanas, descárgala gratis en ' },
      { text: 'la guía PDF gratuita de la web', marks: ['link_guia', 'strong'] },
      { text: '.' },
    ],
    [makeLinkDef('link_guia', '/#guia-gratuita')]
  ),

  makeBlock('h2', 'Paso 2: Las 4 sesiones clave de tu semana'),
  makeBlock('h3', '1. Sesión de técnica y eficiencia de crol'),
  makeParagraph([
    {
      text: 'Un nadador que ahorra 3–4 brazadas por cada 50 metros sin perder velocidad llega a los últimos kilómetros con brazos mucho más frescos. Prioriza el agarre temprano con codo alto, la exhalación continua bajo el agua, la entrada alineada con el hombro y un batido suave desde la cadera.',
    },
  ]),
  makeBlock('h3', '2. Sesión de umbral / ritmo objetivo (Z3)'),
  makeParagraph([
    { text: 'Es el motor que te hace avanzar en el mar. Para ' },
    { text: '5 km', marks: ['strong'] },
    { text: ' funcionan muy bien bloques como 6 × 200 m o 4 × 400 m en Z3 (rec. 20–35 s). Para ' },
    { text: '10 km', marks: ['strong'] },
    { text: ', progresa hacia 4 × 600 m o 3 × 800 m en Z3 (rec. 30–45 s), cuidando la misma técnica en la última serie que en la primera.' },
  ]),
  makeBlock('h3', '3. Sesión de fondo aeróbico continuo (Z2)'),
  makeParagraph([
    {
      text: 'Acostumbra tanto al sistema cardiovascular como a la mente a permanecer concentrado durante 45–90 minutos seguidos. Conviene alternar respiración bilateral para equilibrar el trabajo de ambos hombros.',
    },
  ]),
  makeBlock('h3', '4. Sesión específica de aguas abiertas (piscina o mar)'),
  makeBullet([
    { text: 'Orientación frontal (sighting): ', marks: ['strong'] },
    { text: 'levantar solo los ojos cada 6–8 brazadas justo antes de girar para respirar.' },
  ]),
  makeBullet([
    { text: 'Simulaciones de salida: ', marks: ['strong'] },
    { text: 'los primeros 50 m de cada bloque de 400 m en Z4 y el resto en Z3.' },
  ]),
  makeBullet([
    { text: 'Giros de boya: ', marks: ['strong'] },
    { text: 'salir acelerando 6–8 brazadas tras el giro para no perder el grupo.' },
  ]),

  makeBlock('h2', 'Paso 3: Adaptar el entrenamiento a pruebas como Marnaton o Radikal Ocean52'),
  makeParagraph([
    {
      text: 'En travesías icónicas del Mediterráneo y la Costa Brava —como Marnaton o Radikal Ocean52— las condiciones cambian cada año. Conviene entrenar tres aspectos reales de carrera:',
    },
  ]),
  makeBullet([
    { text: 'Oleaje y mar picado: ', marks: ['strong'] },
    { text: 'aprende a respirar al lado contrario de donde rompe la ola y entrena con boya de seguridad y acompañado.' },
  ]),
  makeBullet([
    { text: 'Drafting (nadar a pies): ', marks: ['strong'] },
    { text: 'nadar a pies o a la cadera de tu ritmo puede ahorrarte un 15–20 % de energía. Practícalo en grupo alternando quién lidera cada 200 m.' },
  ]),
  makeBullet([
    { text: 'Neopreno y agua fría: ', marks: ['strong'] },
    { text: 'pruébalo siempre antes en una tirada larga (vigilando rozaduras en cuello y axilas) y realiza 8–10 minutos de calentamiento progresivo antes de la salida.' },
  ]),

  makeBlock('h2', 'Paso 4: Nutrición e hidratación en 5 km y 10 km'),
  makeBullet([
    { text: 'En 5 km: ', marks: ['strong'] },
    { text: 'si vas a superar los 60–75 minutos en el agua, lleva un gel energético de fácil digestión hacia el minuto 40–45.' },
  ]),
  makeBullet([
    { text: 'En 10 km: ', marks: ['strong'] },
    { text: 'toma como referencia 30–60 g de carbohidratos por hora, combinando isotónico y geles cada 35–45 minutos.' },
  ]),
  makeBullet([
    { text: 'Regla innegociable: ', marks: ['strong'] },
    { text: 'todo lo que vayas a tomar en carrera debe probarse antes en tus entrenamientos largos.' },
  ]),

  makeBlock('h2', 'Paso 5: Las 2 semanas previas (descarga o tapering)'),
  makeParagraph([
    {
      text: 'En la semana −2 reduce el volumen un 25–30 % manteniendo pequeños bloques cortos a ritmo travesía (Z3). En la semana de la prueba baja al 40–50 % del volumen habitual y realiza 48 h antes una sesión suave de 800–1.000 m con 4 × 25 m vivos para activar.',
    },
  ]),

  makeBlock('h2', 'Los 4 errores que más arruinan un 5 km o 10 km'),
  makeBullet('Salir demasiado fuerte los primeros 300 m y pagar el exceso de lactato a mitad de travesía.'),
  makeBullet('Olvidar el trabajo de fuerza y prevención de hombros fuera del agua (2 sesiones cortas/semana).'),
  makeBullet(
    [
      { text: 'No controlar la carga real de entrenamiento en una plataforma como ' },
      { text: 'Swimtific', marks: ['link_swimtific', 'strong'] },
      { text: ' (14 días gratis) para saber cuándo apretar y cuándo recuperar.' },
    ],
    [makeLinkDef('link_swimtific', 'https://swimtific.com')]
  ),
  makeBullet('Estrenar gafas, neopreno o nutrición el mismo día de la carrera.'),

  makeBlock('h2', '¿Quieres preparar tu próxima travesía con un plan a tu medida?'),
  makeParagraph([
    {
      text: 'Cada nadador parte de una técnica, un horario y una experiencia distinta. Si quieres llegar a tu próximo 5 km o 10 km con planificación semanal real, feedback continuo y metodología olímpica adaptada a ti:',
    },
  ]),
  makeBullet(
    [
      { text: 'Desde cualquier lugar: ', marks: ['strong'] },
      { text: 'planes de entrenamiento individualizados online o mixtos', marks: ['link_online'] },
      { text: ' (desde 60 €/mes).' },
    ],
    [makeLinkDef('link_online', '/servicios/plan-entrenamiento-online-o-mixto')]
  ),
  makeBullet(
    [
      { text: 'En Cabrils y El Maresme (Barcelona): ', marks: ['strong'] },
      { text: 'Pack Progreso Trimestral (5+1) en la piscina de Cabrils', marks: ['link_pack'] },
      { text: ' (300 € IVA incl. · 50 €/sesión) o versión en català de ' },
      { text: 'classes particulars de natació al Maresme', marks: ['link_ca'] },
      { text: '.' },
    ],
    [
      makeLinkDef('link_pack', '/servicios/pack-progreso-trimestral'),
      makeLinkDef('link_ca', '/classes-natacio-maresme'),
    ]
  ),
  makeBullet(
    [
      { text: '¿Tienes dudas? ', marks: ['strong'] },
      { text: 'Escríbeme desde Contacto', marks: ['link_contacto'] },
      { text: ' y trazamos juntos tu hoja de ruta.' },
    ],
    [makeLinkDef('link_contacto', '/contacto')]
  ),
];

const imagePath = path.resolve(__dirname, '../public/carrusel-4.jpg');
let mainImage;

if (fs.existsSync(imagePath)) {
  const imageAsset = await client.assets.upload('image', fs.createReadStream(imagePath), {
    filename: 'como-preparar-travesia-5km-10km-aguas-abiertas.jpg',
  });

  mainImage = {
    _type: 'image',
    asset: {
      _type: 'reference',
      _ref: imageAsset._id,
    },
  };
}

const doc = {
  _id: docId,
  _type: 'post',
  title,
  slug: {
    _type: 'slug',
    current: slug,
  },
  author: {
    _type: 'reference',
    _ref: authorId,
  },
  publishedAt: new Date().toISOString(),
  excerpt,
  body,
  ...(mainImage ? { mainImage } : {}),
};

const result = await client.createOrReplace(doc);

console.log(
  JSON.stringify(
    {
      ok: true,
      id: result._id,
      slug,
      title,
      url: `https://entrenamientoaguasabiertas.com/blog/${slug}`,
    },
    null,
    2
  )
);
