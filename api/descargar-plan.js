const SESSION_ID_REGEX = /^cs_(live|test)_[a-zA-Z0-9]+$/;
const DOWNLOAD_FILENAME = 'Plan-12-Semanas-3K-5K-Sergi-Swim-Coach.pdf';
const PDF_SIGNATURE = Buffer.from('%PDF-');

function buildDirectDownloadUrl(rawUrl) {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.endsWith('dropbox.com')) {
        parsed.searchParams.set('dl', '1');
    }
    return parsed.toString();
}

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');

    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        res.status(405).json({ valid: false, reason: 'method_not_allowed' });
        return;
    }

    const rawSessionId = typeof req.query.session_id === 'string' ? req.query.session_id.trim() : '';
    const mode = req.query.mode === 'verify' ? 'verify' : 'download';

    if (!rawSessionId || !SESSION_ID_REGEX.test(rawSessionId)) {
        res.status(400).json({ valid: false, reason: 'invalid_session' });
        return;
    }

    const stripeKey = (process.env.STRIPE_RESTRICTED_KEY || '').trim();
    const pdfUrl = (process.env.PLAN_3K5K_PDF_URL || '').trim();
    const expectedProductId = (process.env.STRIPE_PLAN_3K5K_PRODUCT_ID || '').trim();
    const parsedHours = Number(process.env.PLAN_DOWNLOAD_WINDOW_HOURS);
    const windowHours = Number.isFinite(parsedHours) && parsedHours > 0 ? parsedHours : 72;

    if (!stripeKey || !pdfUrl) {
        console.error('Missing server environment variables for /api/descargar-plan');
        res.status(503).json({ valid: false, reason: 'server_not_configured' });
        return;
    }

    let session;
    try {
        const stripeRes = await fetch(
            `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(rawSessionId)}?expand[]=line_items`,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${stripeKey}`,
                },
            }
        );

        if (stripeRes.status === 404) {
            res.status(404).json({ valid: false, reason: 'invalid_session' });
            return;
        }

        if (!stripeRes.ok) {
            console.error('Stripe API error in /api/descargar-plan:', stripeRes.status);
            res.status(502).json({ valid: false, reason: 'verification_unavailable' });
            return;
        }

        session = await stripeRes.json();
    } catch (error) {
        console.error('Failed to contact Stripe in /api/descargar-plan:', error?.message);
        res.status(502).json({ valid: false, reason: 'verification_unavailable' });
        return;
    }

    const isPaidOrFreeCompleted =
        session.payment_status === 'paid' ||
        (session.payment_status === 'no_payment_required' && session.status === 'complete');

    if (!isPaidOrFreeCompleted) {
        res.status(403).json({ valid: false, reason: 'unpaid' });
        return;
    }

    if (expectedProductId) {
        const lineItems = Array.isArray(session.line_items?.data) ? session.line_items.data : [];
        const matchesProduct = lineItems.some((item) => {
            const product = item?.price?.product;
            const productId = typeof product === 'string' ? product : product?.id;
            return productId === expectedProductId;
        });

        if (!matchesProduct) {
            res.status(403).json({ valid: false, reason: 'wrong_product' });
            return;
        }
    }

    const createdMs = Number(session.created) * 1000;
    const expiresAtMs = createdMs + windowHours * 3600 * 1000;
    const expiresAt = new Date(expiresAtMs).toISOString();

    if (!Number.isFinite(expiresAtMs) || Date.now() > expiresAtMs) {
        res.status(410).json({ valid: false, reason: 'expired', expiresAt });
        return;
    }

    if (mode === 'verify') {
        const customerName = session.customer_details?.name || '';
        const customerEmail = session.customer_details?.email || session.customer_email || '';
        res.status(200).json({
            valid: true,
            customerName,
            customerEmail,
            expiresAt,
            windowHours,
        });
        return;
    }

    try {
        const downloadUrl = buildDirectDownloadUrl(pdfUrl);
        const fileRes = await fetch(downloadUrl, { redirect: 'follow' });

        if (!fileRes.ok) {
            console.error('Upstream PDF fetch failed in /api/descargar-plan:', fileRes.status);
            res.status(502).json({ valid: false, reason: 'download_failed' });
            return;
        }

        const buffer = Buffer.from(await fileRes.arrayBuffer());

        if (buffer.length < PDF_SIGNATURE.length || !buffer.subarray(0, PDF_SIGNATURE.length).equals(PDF_SIGNATURE)) {
            console.error('Upstream response did not contain a valid PDF signature');
            res.status(502).json({ valid: false, reason: 'invalid_pdf_source' });
            return;
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${DOWNLOAD_FILENAME}"`);
        res.setHeader('Content-Length', String(buffer.length));
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.status(200).send(buffer);
    } catch (error) {
        console.error('Error streaming PDF in /api/descargar-plan:', error?.message);
        res.status(502).json({ valid: false, reason: 'download_failed' });
    }
}
