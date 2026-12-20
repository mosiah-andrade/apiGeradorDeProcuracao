import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';
import { KanbanPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Funil Kanban de Vendas Solares | Asaweb',
  description: 'Visualize clientes por etapa, mova cartões entre status e acompanhe oportunidades no quadro Kanban.',
};

export default function Page() {
  return <main className="min-h-screen bg-[#f3f6fa] text-slate-900">
    <SiteNav />
    <section className="mx-auto max-w-[1500px] px-5 pb-16 pt-14 sm:px-8 lg:pt-20">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-2xl"><Eyebrow>04 · Funil comercial Kanban</Eyebrow><h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Do lead que pediu simulação ao projeto fotovoltaico fechado.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Visualize os clientes em cada etapa do processo comercial. Arraste os cartões conforme a negociação avança, identifique gargalos e mantenha o funil em movimento.</p></div><div className="lg:pb-2"><ActionLinks /></div></div>
      <div className="mt-12 rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/70 sm:p-5"><KanbanPreview /></div>
    </section>
    <section className="bg-white px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3"><article className="border-t-4 border-sky-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-sky-700">Entrada</p><h2 className="mt-2 text-xl font-black">Novo lead</h2><p className="mt-2 text-sm leading-6 text-slate-600">Veja os contatos que chegaram e precisam de uma primeira abordagem.</p></article><article className="border-t-4 border-amber-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">Negociação</p><h2 className="mt-2 text-xl font-black">Em andamento</h2><p className="mt-2 text-sm leading-6 text-slate-600">Acompanhe conversas, propostas enviadas e análises em andamento.</p></article><article className="border-t-4 border-emerald-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Próxima etapa</p><h2 className="mt-2 text-xl font-black">Avance o cartão</h2><p className="mt-2 text-sm leading-6 text-slate-600">Atualize o status do cliente para refletir o que aconteceu na negociação.</p></article></div></section>
    <section className="mx-auto max-w-5xl px-5 py-20 text-center"><Eyebrow>Visão do processo inteiro</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Menos procura por informações. Mais foco na próxima oportunidade.</h2><div className="flex justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
