import type { Metadata } from 'next';
import LeadQualification from '@/app/components/LeadQualification';

import { DimensionamentoPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Dimensionamento Fotovoltaico | Asaweb Solar',
  description: 'Organize o dimensionamento de projetos fotovoltaicos, do consumo ao diagnóstico técnico e à proposta comercial.',
};

const photos = {
  hero: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2200&q=85',
  installer: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85',
  panels: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85',
  rooftop: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85',
};

const faqs = [
  ['A plataforma atende projetos residenciais, comerciais e rurais?', 'Sim. O dimensionamento pode apoiar diferentes tipos de projeto. Os dados de consumo, localização e características da instalação orientam a análise.'],
  ['Posso padronizar os parâmetros de perda e potência de módulo da minha equipe?', 'A análise permite trabalhar com os parâmetros técnicos informados no fluxo, ajudando a manter um padrão de avaliação entre os orçamentos.'],
  ['A prévia mostra todas as etapas necessárias do projeto executivo?', 'Não. A demonstração desta página é ilustrativa e apresenta o fluxo comercial de dimensionamento. O projeto executivo deve ser validado pelo responsável técnico.'],
  ['Como funciona a demonstração comercial pelo WhatsApp?', 'Preencha o formulário ao final da página. Suas respostas serão organizadas em uma mensagem para iniciar a conversa com nossa equipe pelo WhatsApp.'],
  ['Sou vendedor ou distribuidor solar. A Asaweb também faz sentido para mim?', 'A plataforma é apresentada com foco na rotina comercial de integradores solares. Podemos entender seu cenário e explicar quais recursos fazem sentido para sua operação.'],
];

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <div role="img" aria-label={alt} className={className} style={{ backgroundImage: `url("${src}")`, backgroundPosition: 'center', backgroundSize: 'cover' }} />;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#102b25]">
      <header className="sticky top-0 z-50 border-b border-[#dce4df] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#topo" className="shrink-0 text-xl font-black tracking-tight text-[#102b25]">asa<span className="text-amber-500">web</span><span className="ml-2 text-[9px] font-extrabold uppercase tracking-[.18em] text-emerald-800">Solar</span></a>
          <nav className="hidden items-center gap-6 text-[11px] font-bold text-slate-600 lg:flex">
            <a href="#topo" className="hover:text-emerald-800">Dimensionamento</a>
            <a href="/lp2" className="hover:text-emerald-800">Propostas</a>
            <a href="#demonstracao" className="hover:text-emerald-800">Simulador</a>
            <a href="/lp3" className="hover:text-emerald-800">Carteira</a>
            <a href="#faq" className="hover:text-emerald-800">FAQ</a>
          </nav>
          <a href="#qualificacao" className="shrink-0 rounded-md bg-[#0d3b2e] px-4 py-2.5 text-[10px] font-extrabold text-white transition hover:bg-[#14513e]">Solicitar demonstração ↗</a>
        </div>
      </header>
      <section id="topo" className="relative isolate min-h-[590px] overflow-hidden bg-[#092c23] text-white lg:min-h-[650px]">
        <Photo src={photos.hero} alt="Usina solar fotovoltaica em campo aberto" className="absolute inset-0 -z-20 h-full w-full opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06291f]/95 via-[#0a3429]/85 to-[#0a3429]/50" />
        <div className="mx-auto flex min-h-[590px] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-[650px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-amber-300">Asaweb Solar · Engenharia e gestão de projetos</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">Dimensione projetos solares com mais segurança e agilidade.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-emerald-50/85 sm:text-lg">Organize o histórico de consumo, a potência do arranjo, a geração estimada e os principais indicadores técnicos em um único fluxo — para sua integradora responder com maior critério e velocidade comercial.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#qualificacao" className="inline-flex items-center rounded-md bg-amber-400 px-6 py-3 text-sm font-extrabold text-[#102b25] transition hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-200">Quero conhecer a plataforma <span className="ml-3">↗</span></a>
            <a href="#demonstracao" className="text-sm font-bold text-white underline decoration-white/40 underline-offset-4 hover:text-amber-200">Ver demonstração do cálculo</a>
          </div>
          <div className="mt-20 grid gap-6 border-t border-white/25 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01 · Consumo', 'Análise do histórico de consumo e da disponibilidade.'],
              ['02 · Irradiação', 'Dados e parâmetros para orientar a estimativa.'],
              ['03 · Indicadores', 'Geração mensal, potência e payback estimado.'],
              ['04 · Proposta', 'Informações organizadas para apoiar a negociação comercial.'],
            ].map(([title, body]) => <div key={title}><p className="text-xs font-black text-amber-300">{title}</p><p className="mt-2 max-w-xs text-xs leading-5 text-emerald-50/75">{body}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_.95fr] lg:items-center lg:py-24">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-emerald-700">O gargalo do processo manual</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Onde o dimensionamento em planilhas costuma travar a sua integradora</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">A rotina de cada orçamento exige atenção. Deixar as informações espalhadas aumenta o retrabalho e dificulta a passagem do diagnóstico técnico para a proposta comercial.</p>
          <div className="mt-8 divide-y divide-[#cbd6d0] border-y border-[#cbd6d0]">
            {[
              ['01.', 'Planilhas paralelas e fórmulas quebradas', 'Cada vendedor duplica uma planilha diferente, sem histórico do padrão nem registro do que mudou entre um orçamento e o seguinte.'],
              ['02.', 'Demora para devolver o pré-dimensionamento', 'Quando o cálculo vira uma tarefa à parte, a equipe perde tempo até dar ao cliente uma primeira estimativa e avançar para a conversa comercial.'],
              ['03.', 'Subdimensionamento ou sobredimensionamento', 'Desconsiderar sazonalidade, tipo de ligação ou irradiação regional compromete a segurança da estimativa e a margem de negociação do cliente.'],
              ['04.', 'Falta de padrão técnico na apresentação', 'Números soltos não mostram de onde veio a estimativa. É mais difícil explicar o raciocínio e sustentar o valor da proposta.'],
            ].map(([number, title, body]) => <article key={number} className="grid gap-2 py-5 sm:grid-cols-[42px_1fr]"><span className="text-xs font-black text-amber-600">{number}</span><div><h3 className="text-sm font-extrabold">{title}</h3><p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600">{body}</p></div></article>)}
          </div>
        </div>
        <div className="relative min-h-[430px] overflow-hidden rounded-sm bg-[#0d342a]">
          <Photo src={photos.installer} alt="Profissional realizando instalação de painel fotovoltaico" className="absolute inset-0 h-full w-full opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06291f]/90 via-transparent to-transparent" />
          <div className="absolute bottom-0 p-7 text-white"><p className="text-xs font-bold uppercase tracking-wider text-amber-300">Mais critério na rotina</p><h3 className="mt-2 max-w-md text-2xl font-black leading-tight">Cada erro na estimativa vira retrabalho em campo ou frustração na conta do cliente.</h3><p className="mt-3 max-w-md text-xs leading-5 text-white/80">Organize as informações desde o primeiro contato e leve mais clareza para a conversa comercial.</p></div>
        </div>
      </section>

      <section className="border-y border-[#dce4df] bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-emerald-700">O que precisa entrar na análise</p><h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">Critério técnico do primeiro cálculo até a proposta comercial</h2></div><p className="max-w-lg text-sm leading-6 text-slate-600">Cinco frentes integradas para que vendedores e engenheiros falem a mesma língua nos projetos residenciais, comerciais e rurais.</p></div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <article className="overflow-hidden border border-[#d8e1dc] bg-[#f8faf8]"><div className="p-6"><p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">01 · Consumo</p><h3 className="mt-2 text-xl font-black">Análise de consumo estruturada</h3><p className="mt-3 max-w-xl text-xs leading-5 text-slate-600">Considere o histórico de faturas mês a mês, o consumo do imóvel e o tipo de ligação para orientar a estimativa de geração e a configuração do sistema.</p></div><Photo src={photos.panels} alt="Fileiras de módulos fotovoltaicos em uma usina solar" className="h-52 w-full" /></article>
            <article className="overflow-hidden border border-[#d8e1dc] bg-white"><Photo src={photos.hero} alt="Painéis solares instalados em área aberta" className="h-52 w-full" /><div className="p-6"><p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">02 · Projeto</p><h3 className="mt-2 text-xl font-black">Dimensionamento consistente</h3><p className="mt-3 max-w-xl text-xs leading-5 text-slate-600">Calcule potência pico recomendada (kWp), quantidade de módulos conforme o modelo selecionado e estimativa de geração necessária em cada cenário.</p></div></article>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              ['03 · Geografia', 'Geração regionalizada', 'Projete a energia anual considerando irradiação solar e dados informados para a localização e sazonalidade ao longo dos 12 meses.'],
              ['04 · Indicadores', 'Indicadores técnicos e financeiros', 'Acompanhe geração mensal e anual, potência sugerida, investimento e retorno estimado para apoiar a análise.'],
              ['05 · Comercial', 'O próximo passo é a proposta', 'Transforme os parâmetros do dimensionamento em uma apresentação clara para o cliente, facilitando sua explicação e qualificação.'],
            ].map(([eyebrow, title, body], i) => <article key={eyebrow} className={i === 1 ? 'bg-[#0d3b2e] p-6 text-white' : 'border border-[#d8e1dc] bg-[#f8faf8] p-6'}><p className={i === 1 ? 'text-[10px] font-black uppercase tracking-wider text-amber-300' : 'text-[10px] font-black uppercase tracking-wider text-emerald-700'}>{eyebrow}</p><h3 className="mt-3 text-lg font-black">{title}</h3><p className={i === 1 ? 'mt-3 text-xs leading-5 text-emerald-50/75' : 'mt-3 text-xs leading-5 text-slate-600'}>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section id="demonstracao" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-emerald-700">Prévia ilustrativa · dados fictícios</p><h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">Experimente a lógica de dimensionamento na prática</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">Ajuste consumo, localização e parâmetros para entender como uma análise organizada pode apoiar a tomada de decisão. Esta prévia é demonstrativa e não substitui o cálculo técnico do projeto.</p></div><a href="#qualificacao" className="rounded-md border border-[#9aada3] px-4 py-2.5 text-xs font-bold text-[#164b3b] transition hover:bg-white">Quero ver uma demonstração ↗</a></div>
        <div className="mt-10 rounded-xl border border-[#cfd9d3] bg-white p-3 shadow-[0_24px_65px_-38px_rgba(10,45,34,.4)] sm:p-5"><DimensionamentoPreview /></div>
        <p className="mt-4 text-[10px] leading-5 text-slate-500">Valores apresentados apenas para demonstrar a composição visual da análise. Os resultados reais dependem dos dados e parâmetros de cada projeto.</p>
      </section>

      <section className="bg-[#0d3b2e] px-5 py-20 text-white sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-amber-300">Fluxo de trabalho integrado</p><h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">Do envio da conta de energia ao diagnóstico técnico em menos tempo</h2>
          <div className="mt-10 grid gap-7 border-t border-white/25 pt-7 md:grid-cols-3">
            {[
              ['01', 'Organize os dados da unidade consumidora', 'Reúna histórico de consumo mensal, tipo de ligação, tensão e características básicas da instalação em um único cadastro padronizado.'],
              ['02', 'Valide potência, geração e indicadores', 'Acompanhe a potência sugerida em kWp, quantidade de módulos, estimativa de energia mensal e indicadores de retorno considerando HSP e as condições do projeto.'],
              ['03', 'Apresente com clareza e avance na venda', 'A estimativa técnica organizada ajuda a equipe comercial a apresentar a solução de maneira mais consistente para o cliente.'],
            ].map(([number, title, body]) => <article key={number}><p className="text-xs font-black text-amber-300">{number} / PROCESSO</p><h3 className="mt-3 text-lg font-black">{title}</h3><p className="mt-3 text-xs leading-6 text-emerald-50/75">{body}</p></article>)}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-[1.2fr_.8fr]"><Photo src={photos.panels} alt="Usina fotovoltaica sob céu azul" className="h-56 w-full rounded-sm" /><Photo src={photos.installer} alt="Equipe técnica trabalhando em instalação solar" className="h-56 w-full rounded-sm" /></div>
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:py-24">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-emerald-700">Perguntas frequentes</p><h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Dúvidas comuns antes de conhecer a plataforma</h2><p className="mt-4 text-sm leading-6 text-slate-600">Respostas diretas sobre escopo, critérios técnicos e como funciona a demonstração com a equipe Asaweb.</p></div>
        <div className="divide-y divide-[#cfd9d3] border-y border-[#cfd9d3]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold"><span>{question}</span><span className="text-lg text-emerald-700 transition group-open:rotate-45">＋</span></summary><p className="mt-3 max-w-2xl pr-8 text-xs leading-6 text-slate-600">{answer}</p></details>)}</div>
      </section>

      <LeadQualification variant="light" />
      <footer className="bg-[#06271f] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 border-b border-white/15 pb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><a href="#topo" className="text-xl font-black">asa<span className="text-amber-400">web</span> <span className="text-[9px] uppercase tracking-widest text-emerald-200">Solar</span></a><p className="mt-3 max-w-xs text-[11px] leading-5 text-emerald-50/65">Plataforma de gestão e dimensionamento para empresas integradoras de energia solar fotovoltaica no Brasil.</p></div>
          <div><p className="text-[10px] font-black uppercase tracking-wider text-amber-300">Navegação</p><div className="mt-3 grid gap-2 text-[11px] text-emerald-50/75"><a href="#topo">Início</a><a href="/lp2">Propostas</a><a href="#demonstracao">Simulador</a><a href="/lp3">Carteira</a><a href="#faq">Perguntas frequentes</a></div></div>
          <div><p className="text-[10px] font-black uppercase tracking-wider text-amber-300">Conheça a plataforma</p><p className="mt-3 text-[11px] leading-5 text-emerald-50/75">Veja como organizar o diagnóstico técnico e transformar dados de consumo em uma conversa comercial mais clara.</p><a href="#qualificacao" className="mt-3 inline-flex rounded-md bg-amber-400 px-3 py-2 text-[10px] font-extrabold text-[#102b25]">Solicitar demonstração ↗</a></div>
          <div><p className="text-[10px] font-black uppercase tracking-wider text-amber-300">Atendimento</p><a href="https://wa.me/5581982925376" className="mt-3 block text-sm font-bold text-white">(81) 98292-5376</a><p className="mt-2 text-[10px] text-emerald-50/60">Fale com a equipe Asaweb pelo WhatsApp.</p></div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 pt-5 text-[9px] text-emerald-50/45"><span>© {new Date().getFullYear()} Asaweb Tech. Todos os direitos reservados.</span><span>Plataforma de gestão para integradores de energia solar.</span></div>
      </footer>
    </main>
  );
}
