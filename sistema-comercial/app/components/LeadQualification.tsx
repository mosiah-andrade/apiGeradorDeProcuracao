'use client';

import { useState, type FormEvent } from 'react';

const WHATSAPP_NUMBER = '5581982925376';

export default function LeadQualification({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [business, setBusiness] = useState('Sou integrador / empresa de energia solar');
  const [team, setTeam] = useState('1 a 3 pessoas');
  const [pain, setPain] = useState('Organizar leads e clientes');
  const [volume, setVolume] = useState('Até 20 oportunidades por mês');
  const light = variant === 'light';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      'Olá! Vim pela landing page de dimensionamento fotovoltaico da Asaweb Solar e quero conhecer a plataforma.',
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
    ].join('\\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.assign(url);
  }

  const fieldClass = 'mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm font-normal text-slate-800 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100';

  return (
    <section id="qualificacao" className={light ? 'scroll-mt-8 border-y border-[#d8e1dc] bg-[#f5f7f4] px-5 py-16 text-slate-900 sm:px-8 lg:py-20' : 'scroll-mt-8 bg-[#102b25] px-5 py-16 text-white sm:px-8 lg:py-24'}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
        <div>
          <p className={light ? 'text-[10px] font-black uppercase tracking-[.2em] text-emerald-700' : 'text-xs font-black uppercase tracking-[.22em] text-amber-300'}>Vamos falar do seu negócio solar</p>
          <h2 className={light ? 'mt-4 max-w-xl text-3xl font-black leading-tight sm:text-4xl' : 'mt-4 max-w-xl text-4xl font-black leading-tight sm:text-5xl'}>Solicite uma demonstração guiada pelo WhatsApp</h2>
          <p className={light ? 'mt-5 max-w-lg text-sm leading-6 text-slate-600' : 'mt-5 max-w-lg text-base leading-7 text-emerald-50/75'}>Preencha os dados ao lado para direcionarmos o atendimento técnico conforme o perfil da sua empresa e o volume mensal de projetos.</p>
          <div className={light ? 'mt-8 border-t border-[#cfd9d3] pt-5 text-xs leading-6 text-slate-600' : 'mt-8 grid max-w-md grid-cols-2 gap-3'}>
            {light ? <><p className="font-bold text-slate-800">Canal de atendimento</p><p className="mt-1">(81) 98292-5376</p><p className="mt-4">Como suas respostas seguem para o WhatsApp, você poderá revisar a mensagem antes de enviá-la.</p><a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="mt-4 inline-flex font-bold text-emerald-800 underline underline-offset-4">Prefere abrir o WhatsApp diretamente? ↗</a></> : <><div className="rounded-xl border border-white/15 bg-white/5 p-4"><p className="text-2xl font-black text-amber-300">01</p><p className="mt-1 text-xs font-semibold text-white/80">Entendemos seu perfil</p></div><div className="rounded-xl border border-white/15 bg-white/5 p-4"><p className="text-2xl font-black text-amber-300">02</p><p className="mt-1 text-xs font-semibold text-white/80">Seguimos no WhatsApp</p></div></>}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div><p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Pré-atendimento</p><h3 className="mt-1 text-xl font-black text-slate-900">Qual é o seu cenário?</h3></div>
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold uppercase text-emerald-800">2 minutos</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-bold text-slate-700">Seu nome
              <input required value={name} onChange={e => setName(e.target.value)} placeholder="Como podemos chamar você?" className={fieldClass} />
            </label>
            <label className="block text-xs font-bold text-slate-700">Cidade / Estado
              <input required value={city} onChange={e => setCity(e.target.value)} placeholder="Ex.: Recife / PE" className={fieldClass} />
            </label>
            <label className="block text-xs font-bold text-slate-700 sm:col-span-2">Como você atua no setor solar?
              <select value={business} onChange={e => setBusiness(e.target.value)} className={fieldClass}>
                <option>Sou integrador / empresa de energia solar</option><option>Sou vendedor ou representante comercial</option><option>Sou distribuidor / fornecedor fotovoltaico</option><option>Estou começando no mercado solar</option><option>Sou cliente interessado em energia solar</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700">Tamanho da equipe comercial
              <select value={team} onChange={e => setTeam(e.target.value)} className={fieldClass}>
                <option>Trabalho sozinho</option><option>1 a 3 pessoas</option><option>4 a 10 pessoas</option><option>Mais de 10 pessoas</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700">Oportunidades por mês
              <select value={volume} onChange={e => setVolume(e.target.value)} className={fieldClass}>
                <option>Até 20 oportunidades por mês</option><option>21 a 50 oportunidades por mês</option><option>51 a 100 oportunidades por mês</option><option>Mais de 100 oportunidades por mês</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-slate-700 sm:col-span-2">O que mais precisa melhorar hoje?
              <select value={pain} onChange={e => setPain(e.target.value)} className={fieldClass}>
                <option>Organizar leads e clientes</option><option>Dimensionar sistemas e montar propostas</option><option>Acompanhar o funil e as negociações</option><option>Não perder retornos e follow-ups</option><option>Ter tudo integrado em um só sistema</option>
              </select>
            </label>
          </div>
          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-md bg-amber-400 px-5 py-4 text-sm font-black text-[#102b25] transition hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-100">Enviar dados e falar no WhatsApp <span aria-hidden="true">↗</span></button>
          <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">O WhatsApp será aberto com suas respostas preenchidas para o número (81) 98292-5376. Você revisa e envia a mensagem.</p>
        </form>
      </div>
    </section>
  );
}
