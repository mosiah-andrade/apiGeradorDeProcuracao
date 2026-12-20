import { BrowserFrame, PreviewNotice } from './LandingShared';

export function DimensionamentoPreview() {
  return (
    <div>
      <PreviewNotice />
      <BrowserFrame title="app.asaweb.tech/proposta/nova">
        <div className="grid md:grid-cols-[.9fr_1.1fr]">
          <div className="border-b border-slate-100 p-5 md:border-b-0 md:border-r">
            <div className="mb-5 flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-100 text-amber-700">☀</span><div><p className="text-xs font-bold text-slate-900">Análise técnica</p><p className="text-[10px] text-slate-400">Dimensionamento fotovoltaico</p></div></div>
            <div className="space-y-3">
              {[['CEP da instalação','53401-420'],['Consumo mensal','650 kWh'],['Potência do painel','550 W']].map(([label,value]) => <div key={label} className="rounded-lg border border-slate-200 p-3"><p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>)}
            </div>
            <div className="mt-4 rounded-lg bg-amber-500 px-4 py-3 text-center text-xs font-extrabold text-slate-950">Gerar análise completa</div>
          </div>
          <div className="bg-slate-50 p-5">
            <p className="text-xs font-bold text-slate-700">Resumo do dimensionamento</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[['Potência sugerida','5,50 kWp'],['Módulos','10 un.'],['Geração estimada','690 kWh/mês'],['Payback estimado','3,8 anos']].map(([label,value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[9px] font-bold uppercase text-slate-400">{label}</p><p className="mt-2 text-lg font-black text-slate-900">{value}</p></div>)}
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3"><div className="flex justify-between text-[10px] font-bold text-slate-500"><span>Geração mensal estimada</span><span>kWh</span></div><div className="mt-4 flex h-20 items-end gap-1.5">{[42,55,68,72,82,88,78,80,73,65,54,48].map((h,i)=><div key={i} className="flex-1 rounded-t bg-amber-400" style={{height:h+'%'}} />)}</div><div className="mt-2 flex justify-between text-[8px] text-slate-400"><span>JAN</span><span>JUN</span><span>DEZ</span></div></div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

export function PropostaPreview() {
  return (
    <div>
      <PreviewNotice />
      <div className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
        <div className="rounded-xl bg-slate-950 p-5 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-amber-300">Proposta comercial</p>
          <h3 className="mt-2 text-xl font-black">Monte a oferta. Apresente valor.</h3>
          <div className="mt-6 space-y-3">
            <div className="rounded-lg bg-white/10 p-3"><p className="text-[9px] uppercase text-slate-400">Cliente</p><p className="mt-1 text-sm font-bold">Mariana Costa</p></div>
            <div className="rounded-lg bg-white/10 p-3"><p className="text-[9px] uppercase text-slate-400">Composição do kit</p><p className="mt-1 text-xs">Kit Solar Fotovoltaico</p><p className="mt-1 text-xs text-slate-300">10 módulos · inversor · estrutura</p></div>
            <div className="rounded-lg bg-white/10 p-3"><p className="text-[9px] uppercase text-slate-400">Total orçado</p><p className="mt-1 text-2xl font-black text-amber-300">R$ 18.900,00</p></div>
          </div>
          <div className="mt-5 rounded-lg bg-amber-500 px-4 py-3 text-center text-xs font-extrabold text-slate-950">Gerar proposta em PDF</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-100 p-4 sm:p-6">
          <div className="mx-auto max-w-[390px] bg-white p-5 shadow-xl sm:p-7">
            <div className="flex items-start justify-between border-b-2 border-amber-500 pb-4"><div><p className="text-lg font-black tracking-tight text-slate-900">asa<span className="text-amber-500">web</span></p><p className="text-[8px] uppercase tracking-widest text-slate-400">Energia solar · Proposta</p></div><div className="text-right"><p className="text-[8px] text-slate-400">PROPOSTA Nº</p><p className="text-xs font-bold text-slate-800">#2026-014</p></div></div>
            <div className="py-5"><p className="text-[8px] font-bold uppercase tracking-widest text-amber-600">Uma nova forma de gerar energia</p><h4 className="mt-2 text-2xl font-black leading-tight text-slate-900">Seu projeto solar começa aqui.</h4><p className="mt-2 text-[10px] leading-5 text-slate-500">Proposta preparada para Mariana Costa · Paulista/PE</p></div>
            <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-950 p-3 text-white"><div><p className="text-[7px] text-slate-400">POTÊNCIA</p><p className="mt-1 text-sm font-black">5,5 kWp</p></div><div><p className="text-[7px] text-slate-400">GERAÇÃO</p><p className="mt-1 text-sm font-black">690 kWh</p></div><div><p className="text-[7px] text-slate-400">PAYBACK</p><p className="mt-1 text-sm font-black">3,8 anos</p></div></div>
            <div className="mt-4 flex items-center gap-3"><div className="grid h-14 w-20 grid-cols-3 gap-0.5 rounded bg-slate-800 p-1">{Array.from({length:9},(_,i)=><span key={i} className="bg-blue-400/80" />)}</div><div><p className="text-[9px] font-bold text-slate-800">Sistema fotovoltaico</p><p className="mt-1 text-[8px] text-slate-500">Equipamentos e instalação inclusos</p></div></div>
            <div className="mt-5 border-t border-slate-200 pt-3"><div className="flex justify-between text-[9px] text-slate-500"><span>Investimento total</span><span className="font-black text-slate-900">R$ 18.900,00</span></div><p className="mt-3 text-[8px] leading-4 text-slate-400">Exemplo visual ilustrativo. Valores e indicadores não representam uma proposta real.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CrmPreview() {
  return (
    <div>
      <PreviewNotice />
      <BrowserFrame title="app.asaweb.tech/clientes · ficha comercial">
        <div className="bg-slate-50 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Carteira de clientes</p><h3 className="mt-1 text-xl font-black text-slate-900">Ficha comercial</h3></div><span className="rounded-lg bg-emerald-600 px-3 py-2 text-[10px] font-bold text-white">+ Novo cliente</span></div>
          <div className="mt-4 grid gap-3 lg:grid-cols-[.8fr_1.2fr]">
            <div className="space-y-2">
              {['Mariana Costa','João Henrique','Comercial Boa Vista'].map((name,i)=><div key={name} className={`rounded-xl border p-3 ${i===0?'border-emerald-300 bg-white shadow-sm':'border-slate-200 bg-white/70'}`}><div className="flex items-center justify-between"><p className="text-xs font-bold text-slate-800">{name}</p><span className={`rounded-full px-2 py-1 text-[8px] font-bold ${i===0?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>{i===0?'Quente':'Morno'}</span></div><p className="mt-1 text-[10px] text-slate-400">{['Paulista · Indicação','Olinda · Instagram','Recife · Site'][i]}</p></div>)}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3"><div><p className="text-[9px] font-bold uppercase tracking-wider text-emerald-700">Oportunidade comercial</p><h4 className="mt-1 text-lg font-black text-slate-900">Mariana Costa</h4><p className="text-[10px] text-slate-400">Indicação · Paulista/PE</p></div><span className="rounded-full bg-red-100 px-2 py-1 text-[9px] font-bold text-red-700">Lead quente</span></div>
              <div className="mt-3 grid grid-cols-3 gap-2">{[['Propostas','2'],['Última','R$ 18,9 mil'],['Próximo contato','22/12/26']].map(([a,b])=><div key={a} className="rounded-lg bg-slate-50 p-2"><p className="text-[8px] font-bold uppercase text-slate-400">{a}</p><p className="mt-1 text-[10px] font-black text-slate-800">{b}</p></div>)}</div>
              <div className="mt-3 rounded-lg border border-slate-200 p-3"><p className="text-[9px] font-bold text-slate-500">QUALIFICAÇÃO E NEGOCIAÇÃO</p><div className="mt-2 grid grid-cols-2 gap-2 text-[10px]"><span className="text-slate-400">Consumo médio</span><b className="text-slate-700">650 kWh/mês</b><span className="text-slate-400">Origem do lead</span><b className="text-slate-700">Indicação</b><span className="text-slate-400">Próximo contato</span><b className="text-slate-700">22/12/2026</b></div></div>
              <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-[10px] text-emerald-900"><b>Observação:</b> Cliente quer avaliar a instalação antes do próximo ciclo de faturamento.</div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

export function KanbanPreview() {
  const columns = [
    {name:'Novo lead',color:'bg-sky-500',cards:[['Ana Paula','Instagram'],['Rafael Lima','Site']]},
    {name:'Em negociação',color:'bg-amber-500',cards:[['Mariana Costa','Indicação']]},
    {name:'Proposta enviada',color:'bg-violet-500',cards:[['João Henrique','650 kWh/mês']]},
    {name:'Análise técnica',color:'bg-blue-500',cards:[['Mercado Boa Vista','1.200 kWh/mês']]},
    {name:'Proposta comercial',color:'bg-emerald-500',cards:[['Carlos Eduardo','Aguardando retorno']]},
  ];
  return (
    <div>
      <PreviewNotice />
      <BrowserFrame title="app.asaweb.tech/kanban">
        <div className="bg-slate-50 p-3 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Gestão comercial</p><h3 className="text-lg font-black text-slate-900">Funil de vendas</h3></div><span className="rounded-lg bg-amber-500 px-3 py-2 text-[9px] font-bold text-slate-950">+ Novo cliente</span></div>
          <div className="grid gap-2 md:grid-cols-5">
            {columns.map(col=><div key={col.name} className="min-w-0 rounded-xl border border-slate-200 bg-slate-100 p-2"><div className="mb-2 flex items-center justify-between gap-1 rounded-lg bg-white p-2"><div className="flex min-w-0 items-center gap-1.5"><span className={`h-2 w-2 shrink-0 rounded-full ${col.color}`} /><p className="truncate text-[9px] font-extrabold text-slate-700">{col.name}</p></div><span className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold text-slate-500">{col.cards.length}</span></div>
              {col.cards.map(([name,detail])=><div key={name} className="mb-2 rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm"><p className="text-[9px] font-bold text-slate-800">{name}</p><p className="mt-1 text-[8px] text-slate-400">{detail}</p><div className="mt-2 h-1 rounded bg-slate-100"><div className={`h-1 w-2/3 rounded ${col.color}`} /></div></div>)}
              <div className="rounded-lg border border-dashed border-slate-300 py-2 text-center text-[8px] font-semibold text-slate-400">+ Adicionar cartão</div>
            </div>)}
          </div>
          <p className="mt-3 text-[9px] text-slate-400">Exemplo ilustrativo das etapas e cartões. Arrastar cartões funciona dentro do sistema.</p>
        </div>
      </BrowserFrame>
    </div>
  );
}

export function ActivitiesPreview() {
  const tasks = [
    {day:'HOJE · 09:30',title:'Ligar para Mariana Costa',type:'Ligação',done:false,detail:'Confirmar recebimento da proposta'},
    {day:'HOJE · 14:00',title:'Enviar condições comerciais',type:'Tarefa',done:false,detail:'Cliente: João Henrique'},
    {day:'AMANHÃ · 10:00',title:'Retorno sobre dimensionamento',type:'Mensagem',done:false,detail:'Cliente: Ana Paula'},
    {day:'ONTEM · 16:20',title:'Apresentação da proposta',type:'Ligação',done:true,detail:'Cliente: Mercado Boa Vista'},
  ];
  return (
    <div>
      <PreviewNotice />
      <BrowserFrame title="app.asaweb.tech/clientes · atividades e follow-up">
        <div className="grid md:grid-cols-[.72fr_1.28fr]">
          <div className="border-b border-slate-100 bg-violet-50/70 p-5 md:border-b-0 md:border-r">
            <p className="text-[10px] font-bold uppercase tracking-wider text-violet-700">Rotina comercial</p><h3 className="mt-2 text-2xl font-black leading-tight text-slate-900">O próximo contato não fica esquecido.</h3><div className="mt-5 grid grid-cols-2 gap-2"><div className="rounded-xl bg-white p-3"><p className="text-[9px] uppercase text-slate-400">Pendentes</p><p className="mt-1 text-2xl font-black text-slate-900">3</p></div><div className="rounded-xl bg-white p-3"><p className="text-[9px] uppercase text-slate-400">Concluídas</p><p className="mt-1 text-2xl font-black text-emerald-700">1</p></div></div><div className="mt-4 rounded-xl border border-violet-200 bg-white p-3"><p className="text-[9px] font-bold uppercase text-violet-700">Nova atividade</p><p className="mt-2 rounded-lg border border-slate-200 px-3 py-2 text-[10px] text-slate-400">Ex.: Ligar para validar proposta</p><div className="mt-2 grid grid-cols-2 gap-2"><span className="rounded-lg bg-slate-50 px-2 py-2 text-[9px] text-slate-600">Tarefa</span><span className="rounded-lg bg-slate-50 px-2 py-2 text-[9px] text-slate-600">Data agendada</span></div><div className="mt-2 rounded-lg bg-violet-700 py-2 text-center text-[9px] font-bold text-white">+ Adicionar</div></div>
          </div>
          <div className="p-5"><div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Agenda de follow-up</p><h4 className="mt-1 text-lg font-black text-slate-900">Suas próximas ações</h4></div><span className="rounded-lg bg-violet-50 px-3 py-2 text-[9px] font-bold text-violet-700">Esta semana</span></div><div className="mt-4 space-y-3">{tasks.map(task=><div key={task.title} className={`flex gap-3 rounded-xl border p-3 ${task.done?'border-slate-100 bg-slate-50':'border-slate-200 bg-white'}`}><span className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${task.done?'border-emerald-500 bg-emerald-500':'border-violet-300'}`} /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-[8px] font-bold tracking-wider text-violet-700">{task.day}</p><span className="rounded bg-slate-100 px-2 py-0.5 text-[8px] text-slate-500">{task.type}</span></div><p className={`mt-1 text-xs font-bold ${task.done?'text-slate-400 line-through':'text-slate-800'}`}>{task.title}</p><p className="mt-1 text-[9px] text-slate-400">{task.detail}</p></div></div>)}</div></div>
        </div>
      </BrowserFrame>
    </div>
  );
}
