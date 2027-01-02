export interface DigitalProductConfig {
    id: string;
    name: string;
    price: number;
    currency: string;
    /**
     * Pega aquí tu enlace de Stripe Payment Link (https://buy.stripe.com/...)
     * o define la variable de entorno VITE_STRIPE_PLAN_3K5K_URL en Vercel.
     * Mientras esté vacío, los botones de compra redirigen al formulario de contacto.
     */
    stripePaymentLink: string;
}

export const DIGITAL_PRODUCTS: Record<'plan12Semanas3k5k', DigitalProductConfig> = {
    plan12Semanas3k5k: {
        id: 'plan-12-semanas-3k-5k',
        name: 'Plan Entrenamiento Aguas Abiertas · 12 Semanas (3K–5K)',
        price: 39,
        currency: 'EUR',
        stripePaymentLink: (import.meta.env.VITE_STRIPE_PLAN_3K5K_URL || '').trim(),
    },
};
