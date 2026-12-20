import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';
import { CrmPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'CRM para Integradores Solares | Asaweb',
  description: 'Centralize cadastro, origem, temperatura do lead, observações, propostas e próximo contato dos clientes.',
};

export default function Page() {
  return <main className="min-h-screen bg-[#f4f8f5] text-slate-900">
    <SiteNav />
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[.72fr_1.28fr]">
        <div><Eyebrow>03 · CRM e gestão de clientes</Eyebrow><h1 className="text-5xl font-black leading-[1.03] tracking-tight sm:text-6xl">Conheça o cliente. Não apenas o contato.</h1><p className="mt-6 text-lg leading-8 text-slate-600">Tenha os dados do cliente, o contexto da negociação e o próximo contato reunidos na ficha comercial. Sua equipe deixa de depender de conversas soltas e anotações espalhadas.</p><ActionLinks /></div>
        <div className="rounded-[1.75rem] border border-emerald-100 bg-[#e5efe8] p-3 sm:p-5"><CrmPreview /></div>
      </div>
    </section>
    <section className="bg-white px-5 py-20 sm:px-8"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><Eyebrow>Uma ficha que ajuda a decidir</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Consumo, telhado, concessionária e negociação no mesmo histórico.</h2></div><div className="mt-10 grid gap-8 md:grid-cols-3"><article><span className="text-3xl font-black text-emerald-700">01</span><h3 className="mt-3 font-extrabold">Qualifique a oportunidade</h3><p className="mt-2 text-sm leading-6 text-slate-600">Registre origem do lead, temperatura e observações para entender o momento de cada cliente.</p></article><article><span className="text-3xl font-black text-emerald-700">02</span><h3 className="mt-3 font-extrabold">Conecte o contexto técnico</h3><p className="mt-2 text-sm leading-6 text-slate-600">Consulte consumo médio, potência sugerida, demanda estimada e propostas relacionadas ao cliente.</p></article><article><span className="text-3xl font-black text-emerald-700">03</span><h3 className="mt-3 font-extrabold">Planeje o relacionamento</h3><p className="mt-2 text-sm leading-6 text-slate-600">Defina o próximo contato e acompanhe as atividades registradas na ficha.</p></article></div></div></section>
    <section className="mx-auto max-w-5xl px-5 py-20 text-center"><Eyebrow>Gestão de carteira</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Cada oportunidade tem uma história. Mantenha tudo no mesmo lugar.</h2><div className="flex justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
