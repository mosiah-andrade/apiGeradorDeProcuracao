import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import ProductDemoAnimation from '@/app/components/ProductDemoAnimation';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';

export const metadata: Metadata = {
  title: 'Demonstração da Plataforma Asaweb | Energia Solar',
  description: 'Conheça o Kanban, a biblioteca de datasheets, o gerador de procurações e propostas comerciais da Asaweb.',
};

export default function Page() {
  return <main className="min-h-screen bg-[#f3f6fa] text-slate-900">
    <SiteNav />
    <section className="mx-auto max-w-[1500px] px-5 pb-16 pt-14 sm:px-8 lg:pt-20">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-2xl"><Eyebrow>04 · Plataforma comercial Asaweb</Eyebrow><h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Da oportunidade ao documento: veja a Asaweb em ação.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Uma demonstração visual das ferramentas que apoiam a rotina de integradores solares: gestão de oportunidades, consulta técnica e geração de documentos.</p></div><div className="lg:pb-2"><ActionLinks /></div></div>
    </section>
    <section id="demonstracao" className="scroll-mt-8 bg-[#e9eef0] px-5 py-16 sm:px-8"><div className="mx-auto max-w-7xl"><div className="mb-8 max-w-3xl"><Eyebrow>Filme institucional Asaweb</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Tecnologia que acompanha o ciclo do seu negócio.</h2><p className="mt-4 text-base leading-7 text-slate-600">Assista ao filme institucional e conheça, em uma narrativa contínua, como as ferramentas se conectam na rotina de integradores solares.</p></div><ProductDemoAnimation /></div></section>
    <section className="bg-white px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4"><article className="border-t-4 border-sky-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-sky-700">01 · Comercial</p><h2 className="mt-2 text-xl font-black">Kanban</h2><p className="mt-2 text-sm leading-6 text-slate-600">Visualize oportunidades e acompanhe as etapas da negociação.</p></article><article className="border-t-4 border-emerald-600 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">02 · Técnico</p><h2 className="mt-2 text-xl font-black">Datasheets</h2><p className="mt-2 text-sm leading-6 text-slate-600">Consulte e baixe arquivos técnicos homologados na biblioteca.</p></article><article className="border-t-4 border-amber-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">03 · Documentos</p><h2 className="mt-2 text-xl font-black">Procuração</h2><p className="mt-2 text-sm leading-6 text-slate-600">Gere documentos para apoiar os processos de homologação.</p></article><article className="border-t-4 border-violet-500 pt-4"><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700">04 · Vendas</p><h2 className="mt-2 text-xl font-black">Propostas PDF</h2><p className="mt-2 text-sm leading-6 text-slate-600">Prepare e apresente propostas comerciais fotovoltaicas.</p></article></div></section>
    <section className="mx-auto max-w-5xl px-5 py-20 text-center"><Eyebrow>Transforme a rotina da sua operação</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Gestão, informação técnica e documentos em um fluxo mais organizado.</h2><div className="flex justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
