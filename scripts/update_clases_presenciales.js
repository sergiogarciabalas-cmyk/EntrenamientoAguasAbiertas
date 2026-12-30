import { createClient } from '@sanity/client';

const SANITY_TOKEN = process.env.SANITY_TOKEN;

if (!SANITY_TOKEN) {
    console.error('❌ ERROR: Necesitas definir la variable de entorno SANITY_TOKEN con permisos de escritura.');
    console.error('Ejemplo: SANITY_TOKEN="tu_token_aqui" node scripts/update_clases_presenciales.js');
    process.exit(1);
}

const client = createClient({
    projectId: 't01yxrzf',
    dataset: 'production',
    useCdn: false,
    token: SANITY_TOKEN,
    apiVersion: '2024-02-28',
});

async function run() {
    // 1. Actualizar wp-page-140 (clases-presenciales)
    const clasesDoc = await client.fetch(`*[_id == "wp-page-140"][0]`);
    if (!clasesDoc) throw new Error('No se encontró wp-page-140');

    const newTableHtml = `<table style="border-collapse: collapse; width: 100%;">
  <tbody>
    <tr>
      <td style="width: 50%; text-align: center;"><strong>Nº PERSONAS</strong></td>
      <td style="width: 50%; text-align: center;"><strong>PRECIO / SESIÓN (60 min)</strong></td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">1 persona (Individual)</td>
      <td style="width: 50%; text-align: center;">60€/hora por persona</td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">2 personas</td>
      <td style="width: 50%; text-align: center;">50€/persona (total 100€)</td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">3 personas</td>
      <td style="width: 50%; text-align: center;">40€/persona (total 120€)</td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">4 personas</td>
      <td style="width: 50%; text-align: center;">35€/persona (total 140€)</td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">Grupo de 5 a 10 personas</td>
      <td style="width: 50%; text-align: center;">25€/hora por persona</td>
    </tr>
    <tr>
      <td style="width: 50%; text-align: center;">Grupo grande: a partir de 11 personas</td>
      <td style="width: 50%; text-align: center;">20€/hora por persona</td>
    </tr>
  </tbody>
</table>`;

    const updatedClasesContent = [];
    for (const block of clasesDoc.content || []) {
        if (block._type === 'htmlBlock' && block.html && block.html.includes('Nº PERSONAS')) {
            updatedClasesContent.push({ ...block, html: newTableHtml });
            continue;
        }
        if (block._type === 'block' && block.children) {
            const fullText = block.children.map(c => c.text || '').join('');
            if (fullText.includes('Duración:')) {
                updatedClasesContent.push({
                    ...block,
                    children: [
                        {
                            _key: block.children[0]?._key || 'dur0',
                            _type: 'span',
                            marks: ['strong'],
                            text: 'Duración de la sesión: 60 minutos. ',
                        },
                        {
                            _key: 'dur1',
                            _type: 'span',
                            marks: [],
                            text: 'Todas las tarifas anteriores corresponden a sesiones de 60 minutos. En el caso de superar los 60 minutos, la tarifa pasará a ser de 120 minutos. Es imprescindible dejar bien clara la duración de la sesión antes de contratar el servicio.',
                        },
                    ],
                });
                continue;
            }
            if (fullText.includes('puedes traerte a un amigo')) {
                // Eliminar este párrafo
                continue;
            }
            if (fullText.includes('dividiremos las clases presenciales en individual')) {
                updatedClasesContent.push({
                    ...block,
                    children: [
                        {
                            _key: block.children[0]?._key || 'div0',
                            _type: 'span',
                            marks: [],
                            text: 'Las clases presenciales tienen la característica de que puedes solicitarlas cuando quieras. La tarifa se ajusta según el número de personas que asistan a la sesión (desde clase individual de 1 persona hasta grupos de 2, 3, 4 o de 5 a 10 personas), siempre dejando acordada previamente la duración de la sesión (60 o 120 minutos) antes de contratar el servicio.',
                        },
                    ],
                });
                continue;
            }
        }
        updatedClasesContent.push(block);
    }

    await client.patch('wp-page-140').set({ content: updatedClasesContent }).commit();
    console.log('✅ Actualizada página clases-presenciales (wp-page-140)');

    // 2. Actualizar wp-page-387 (servicios-sergi-swim-coach)
    const serviciosDoc = await client.fetch(`*[_id == "wp-page-387"][0]`);
    if (serviciosDoc && serviciosDoc.content) {
        const updatedServiciosContent = serviciosDoc.content.map(block => {
            if (block._type === 'htmlBlock' && block.html && block.html.includes('tráete un acompañante')) {
                return {
                    ...block,
                    html: block.html.replace(
                        'Indiv: 60€ (tráete un acompañante)',
                        'Indiv (60 min): 60€<br><small>2p: 50€/p · 3p: 40€/p · 4p: 35€/p</small>'
                    ),
                };
            }
            return block;
        });
        await client.patch('wp-page-387').set({ content: updatedServiciosContent }).commit();
        console.log('✅ Actualizada página servicios (wp-page-387)');
    }

    // 3. Actualizar wp-page-138 (plan-entrenamiento-online-o-mixto)
    const planDoc = await client.fetch(`*[_id == "wp-page-138"][0]`);
    if (planDoc && planDoc.content) {
        const updatedPlanContent = planDoc.content.map(block => {
            if (block._type === 'block' && block.children) {
                const newChildren = block.children
                    .map(c => {
                        if (!c.text) return c;
                        let t = c.text.replace(/\s*Tráete a un amigo\.?/gi, '');
                        t = t.replace('60€/sesión', '60€/sesión de 60 min');
                        return { ...c, text: t };
                    });
                return { ...block, children: newChildren };
            }
            return block;
        });
        await client.patch('wp-page-138').set({ content: updatedPlanContent }).commit();
        console.log('✅ Actualizada página plan-entrenamiento-online-o-mixto (wp-page-138)');
    }
}

run().catch(err => {
    console.error('❌ Error:', err.message);
    process.exit(1);
});
