import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';
import { DimensionamentoPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Dimensionamento Fotovoltaico | Asaweb Solar',
  description: 'Faça a análise técnica do projeto solar com CEP, consumo, potência, geração estimada e indicadores para a proposta.',
};

export default function Page() {
  return <main className="min-h-screen bg-[#fbf8ef] text-slate-900">
    <SiteNav />
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:py-24">
      <div><Eyebrow>01 · Dimensionamento fotovoltaico</Eyebrow><h1 className="max-w-xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Do consumo à potência certa para o projeto.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">Comece o orçamento com uma análise técnica organizada. Informe o CEP, o consumo e a potência dos módulos para estimar o sistema e visualizar os indicadores que ajudam a conversa com o cliente.</p><ActionLinks /><p className="mt-5 text-xs text-slate-500">A análise usa os dados informados no formulário técnico da plataforma.</p></div>
      <div className="relative"><div className="absolute -inset-5 -rotate-2 rounded-[2rem] bg-[#f0e5c7]" /><div className="relative"><DimensionamentoPreview /></div></div>
    </section>
    <section className="border-y border-amber-100 bg-white px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3"><article><p className="text-sm font-bold text-amber-700">01 / LOCALIZAÇÃO</p><h2 className="mt-3 text-xl font-extrabold">Comece pelo CEP</h2><p className="mt-2 text-sm leading-6 text-slate-600">Informe a localização da instalação para consultar os dados de irradiação utilizados na análise.</p></article><article><p className="text-sm font-bold text-amber-700">02 / CONSUMO</p><h2 className="mt-3 text-xl font-extrabold">Considere a conta de energia</h2><p className="mt-2 text-sm leading-6 text-slate-600">Use o consumo mensal e a potência dos módulos para orientar o dimensionamento fotovoltaico.</p></article><article><p className="text-sm font-bold text-amber-700">03 / RESULTADO</p><h2 className="mt-3 text-xl font-extrabold">Leve os números à proposta</h2><p className="mt-2 text-sm leading-6 text-slate-600">Consulte potência, geração estimada, custo e payback calculados para compor o orçamento.</p></article></div></section>
    <section className="mx-auto max-w-5xl px-5 py-20 text-center"><Eyebrow>Mais clareza na etapa técnica</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-black sm:text-4xl">Um ponto de partida mais organizado para cada orçamento solar.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">Faça a análise, revise os resultados e avance para a composição da proposta dentro do mesmo fluxo.</p><div className="justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
