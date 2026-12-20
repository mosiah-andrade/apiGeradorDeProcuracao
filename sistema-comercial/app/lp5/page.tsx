import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';
import { ActionLinks, Eyebrow, SiteFooter, SiteNav } from '@/app/components/LandingShared';
import { ActivitiesPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Atividades e Follow-up Comercial | Asaweb',
  description: 'Registre ligações, mensagens, tarefas e notas, agende retornos e acompanhe atividades por cliente.',
};

export default function Page() {
  return <main className="min-h-screen bg-[#faf8fc] text-slate-900">
    <SiteNav />
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:py-24">
      <div><Eyebrow>05 · Atividades e follow-up</Eyebrow><h1 className="max-w-xl text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Não deixe o orçamento solar parado esperando um retorno.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">Registre ligações, mensagens, tarefas e notas diretamente na ficha do cliente. Agende o retorno e acompanhe o que está pendente ou concluído.</p><ActionLinks /><div className="mt-8 flex gap-6 border-t border-violet-100 pt-5"><div><p className="text-2xl font-black text-violet-700">4 tipos</p><p className="text-xs text-slate-500">de atividade</p></div><div><p className="text-2xl font-black text-violet-700">Por cliente</p><p className="text-xs text-slate-500">histórico vinculado</p></div></div></div>
      <div className="rounded-[2rem] bg-[#eee8f5] p-3 sm:p-5"><ActivitiesPreview /></div>
    </section>
    <section className="bg-white px-5 py-20 sm:px-8"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><Eyebrow>Do combinado ao concluído</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Follow-up não pode depender da memória.</h2><p className="mt-4 leading-7 text-slate-600">Cada atividade fica vinculada ao cliente e pode ter tipo, título e data agendada. Ao concluir, o registro continua no histórico comercial.</p></div><div className="mt-10 grid gap-4 md:grid-cols-4">{[['Ligação','Combine o próximo contato.'],['Mensagem','Registre o retorno por texto.'],['Tarefa','Organize o que precisa ser feito.'],['Nota','Guarde informações importantes.']].map(([title,desc],i)=><article key={title} className="rounded-xl border border-slate-200 p-5"><span className="text-xs font-black text-violet-700">0{i+1}</span><h3 className="mt-3 font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></article>)}</div></div></section>
    <section className="mx-auto max-w-5xl px-5 py-20 text-center"><Eyebrow>Relacionamento consistente</Eyebrow><h2 className="text-3xl font-black sm:text-4xl">Não deixe uma boa oportunidade esfriar por falta de retorno.</h2><div className="flex justify-center"><ActionLinks secondary={false} /></div></section>
    <LeadQualification />
    <SiteFooter />
  </main>;
}
