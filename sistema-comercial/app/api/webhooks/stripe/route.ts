import { stripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe'; // Importe o tipo oficial

export async function POST(req: Request) {
  const body = await req.text();
  const sig = (await headers()).get('stripe-signature') as string;
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: unknown) {
    return new NextResponse(`Webhook Error: ${err instanceof Error ? err.message : 'Invalid signature'}`, { status: 400 });
  }

  const { type, data } = event;

  try {
  switch (type) {
    case 'checkout.session.completed': {
      const session = data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;

      if (!userId) {
        return new NextResponse('No userId in metadata', { status: 400 });
      }

      // 1. Atualizar o perfil do utilizador
      await supabaseAdmin
        .from('profiles')
        .update({ stripe_customer_id: session.customer as string })
        .eq('id', userId);

      // 2. Procurar a assinatura (usando await direto para evitar o erro de tipo Response)
      const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
      if (!subscriptionId) throw new Error('Subscription não encontrada na sessão.');
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const subscriptionItem = subscription.items.data[0];
      if (!subscriptionItem) throw new Error('Item da assinatura não encontrado.');

      // 3. Inserir na tabela de subscrições
      const { error } = await supabaseAdmin.from('subscriptions').upsert({
        id: subscription.id,
        user_id: userId,
        status: subscription.status,
        price_id: subscriptionItem.price.id,
        quantity: subscriptionItem.quantity || 1,
        cancel_at_period_end: subscription.cancel_at_period_end,
        // Conversão de Timestamps para ISO String garantida
        current_period_start: new Date(subscriptionItem.current_period_start * 1000).toISOString(),
        current_period_end: new Date(subscriptionItem.current_period_end * 1000).toISOString(),
        created: new Date(subscription.created * 1000).toISOString(),
      });

      if (error) {
        console.error('Erro Supabase Subscriptions:', error.message);
        throw error;
      }
      break;
    }

    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
    const subscription = data.object as Stripe.Subscription;
    
    // Remove ou atualiza o status para 'canceled' no banco
    await supabaseAdmin
      .from('subscriptions')
      .update({ 
        status: 'canceled',
        price_id: null // Opcional: remover o vínculo com o preço
      })
      .eq('id', subscription.id);
      
    break;
  }
  }
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : 'Erro desconhecido';
  console.error('Falha Crítica no Webhook:', message);
  return new NextResponse(`Erro: ${message}`, { status: 500 });
}

  return NextResponse.json({ received: true });
}