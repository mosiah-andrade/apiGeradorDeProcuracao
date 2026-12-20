import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';
import { PropostaPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Propostas Comerciais em PDF | Asaweb Solar',
  description: 'Transforme o dimensionamento em uma proposta solar com composição do kit, potência, geração, payback e investimento.',
};

export default function Page() {
  return <main className="min-h-screen bg-white text-slate-900">
    <SiteNav />
    <section className="bg-[#101d2b] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:py-24">
        <div><Eyebrow dark>02 · Propostas comerciais</Eyebrow><h1 className="max-w-xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Sua proposta é parte da experiência de compra.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">Apresente o projeto com informações técnicas e comerciais no mesmo documento. Monte os itens do kit, revise o investimento e gere um PDF pronto para compartilhar com o cliente.</p><ActionLinks /></div>
        <PropostaPreview />
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8"><div className="grid items-start gap-12 lg:grid-cols-[.65fr_1.35fr]"><div><Eyebrow>Do cálculo ao documento</Eyebrow><h2 className="text-3xl font-black leading-tight sm:text-4xl">Uma proposta fotovoltaica que deixa claro o que será instalado, quanto vai gerar e quanto custa.</h2><p className="mt-4 leading-7 text-slate-600">Os dados da análise técnica alimentam o resumo comercial. Você ainda pode revisar a composição e os valores antes de gerar o arquivo.</p></div><div className="grid gap-4 sm:grid-cols-2"><article className="border-l-2 border-amber-500 pl-5"><h3 className="font-extrabold">Indicadores do sistema</h3><p className="mt-2 text-sm leading-6 text-slate-600">Mostre potência instalada, geração mensal estimada e payback calculado na análise.</p></article><article className="border-l-2 border-amber-500 pl-5"><h3 className="font-extrabold">Composição do kit</h3><p className="mt-2 text-sm leading-6 text-slate-600">Detalhe descrição, quantidade e valor unitário dos itens incluídos no orçamento.</p></article><article className="border-l-2 border-amber-500 pl-5"><h3 className="font-extrabold">Investimento total</h3><p className="mt-2 text-sm leading-6 text-slate-600">Confira o total calculado a partir dos itens antes de confirmar a proposta.</p></article><article className="border-l-2 border-amber-500 pl-5"><h3 className="font-extrabold">PDF para compartilhar</h3><p className="mt-2 text-sm leading-6 text-slate-600">Gere o documento comercial a partir das informações preenchidas na plataforma.</p></article></div></div></section>
    <section className="bg-amber-50 px-5 py-16 text-center"><Eyebrow>Apresentação profissional</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-black sm:text-4xl">Tire o orçamento da planilha e leve para uma proposta organizada.</h2><div className="flex justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
