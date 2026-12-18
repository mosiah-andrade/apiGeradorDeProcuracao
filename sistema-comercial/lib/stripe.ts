// lib/stripe.ts
import Stripe from 'stripe';

let stripeClient: Stripe | undefined;

/**
 * Inicialização sob demanda: o Next.js pode importar este módulo durante o build
 * sem exigir que as credenciais de produção estejam presentes.
 * A chave continua obrigatória no momento em que uma operação Stripe é chamada.
 */
export const stripe = new Proxy({} as Stripe, {
  get(_target, property) {
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY não configurada no ambiente.');
    }

    stripeClient ??= new Stripe(secretKey, {
      apiVersion: '2026-04-22.dahlia',
      typescript: true,
    });

    const value = Reflect.get(stripeClient, property, stripeClient);
    return typeof value === 'function' ? value.bind(stripeClient) : value;
  },
});
