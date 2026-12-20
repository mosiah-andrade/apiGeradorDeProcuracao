'use client';

import { useState, type FormEvent } from 'react';

const WHATSAPP_NUMBER = '5581982925376';

export default function LeadQualification() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [business, setBusiness] = useState('Sou integrador / empresa de energia solar');
  const [team, setTeam] = useState('1 a 3 pessoas');
  const [pain, setPain] = useState('Organizar leads e clientes');
  const [volume, setVolume] = useState('Até 20 oportunidades por mês');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      'Olá! Vim pela landing page da Asaweb Solar e quero conhecer a plataforma.',
      '',
      '*Meu perfil:*',
      `Nome: ${name.trim()}`,
      `Cidade/UF: ${city.trim()}`,
      `Atuação: ${business}`,
      `Equipe comercial: ${team}`,
      `Volume de oportunidades: ${volume}`,
      `Principal necessidade: ${pain}`,
      '',
      'Quero entender como a Asaweb pode ajudar minha operação solar.'
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="qualificacao" className="scroll-mt-8 bg-[#102b25] px-5 py-16 text-white sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[.22em] text-amber-300">Vamos falar do seu negócio solar</p>
          <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight sm:text-5xl">Descubra como organizar sua operação comercial fotovoltaica.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-emerald-50/75">Responda algumas perguntas rápidas. Vamos receber seu contexto no WhatsApp e conversar sobre dimensionamento, propostas, CRM e acompanhamento de vendas.</p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-4"><p className="text-2xl font-black text-amber-300">01</p><p className="mt-1 text-xs font-semibold text-white/80">Entendemos seu perfil</p></div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4"><p className="text-2xl font-black text-amber-300">02</p><p className="mt-1 text-xs font-semibold text-white/80">Seguimos no WhatsApp</p></div>
          </div>
          <p className="mt-6 text-xs text-emerald-50/50">Sem compromisso. Seus dados serão usados para dar continuidade a este atendimento.</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-5 text-slate-900 shadow-2xl sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div><p className="text-xs font-black uppercase tracking-wider text-emerald-700">Pré-atendimento</p><h3 className="mt-1 text-2xl font-black">Qual é o seu cenário?</h3></div>
            <span className="rounded-full bg-amber-100 px-3 py-1.5 text-[10px] font-extrabold uppercase text-amber-800">2 minutos</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-bold text-slate-700">Seu nome
              <input required value={name} onChange={e => setName(e.target.value)} placeholder="Como podemos chamar você?" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 text-sm font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
            </label>
            <label className="block text-xs font-bold text-slate-700">Cidade / Estado
              <input required value={city} onChange={e => setCity(e.target.value)} placeholder="Ex.: Recife / PE" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 text-sm font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
            </label>
            <label className="block text-xs font-bold text-slate-700 sm:col-span-2">Como você atua no setor solar?
              <select value={business} onChange={e => setBusiness(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">
                <option>Sou integrador / empresa de energia solar</option><option>Sou vendedor ou representante comercial</option><option>Sou distribuidor / fornecedor fotovoltaico</option><option>Estou começando no mercado solar</option><option>Sou cliente interessado em energia solar</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700">Tamanho da equipe comercial
              <select value={team} onChange={e => setTeam(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">
                <option>Trabalho sozinho</option><option>1 a 3 pessoas</option><option>4 a 10 pessoas</option><option>Mais de 10 pessoas</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700">Oportunidades por mês
              <select value={volume} onChange={e => setVolume(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">
                <option>Até 20 oportunidades por mês</option><option>21 a 50 oportunidades por mês</option><option>51 a 100 oportunidades por mês</option><option>Mais de 100 oportunidades por mês</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700 sm:col-span-2">O que mais precisa melhorar hoje?
              <select value={pain} onChange={e => setPain(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100">
                <option>Organizar leads e clientes</option><option>Dimensionar sistemas e montar propostas</option><option>Acompanhar o funil e as negociações</option><option>Não perder retornos e follow-ups</option><option>Ter tudo integrado em um só sistema</option>
              </select>
            </label>
          </div>
          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#20b866] px-5 py-4 text-sm font-black text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-[#169d55] focus:outline-none focus:ring-4 focus:ring-emerald-200">
            Continuar conversa no WhatsApp <span aria-hidden="true">↗</span>
          </button>
          <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">Ao continuar, o WhatsApp será aberto com suas respostas preenchidas para o número (81) 98292-5376.</p>
        </form>
      </div>
    </section>
  );
}
