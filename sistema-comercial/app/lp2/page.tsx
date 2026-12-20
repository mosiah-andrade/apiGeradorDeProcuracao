import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import LeadQualification from '@/app/components/LeadQualification';
import { SiteFooter } from '@/app/components/LandingShared';
import { PropostaPreview } from '@/app/components/LandingShowcases';

export const metadata: Metadata = {
  title: 'Propostas Comerciais para Energia Solar | Asaweb Tech',
  description: 'Apresente projetos fotovoltaicos com indicadores, composição do kit e uma proposta comercial pronta para compartilhar.',
};

const photo = {
  hero: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1500&q=85',
  manual: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1100&q=85',
  team: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=85',
  solar: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1500&q=85',
};

const problems = [
  ['01.', 'Aparência amadora que derruba a percepção de valor', 'Planilhas enviadas em PDF não comunicam a qualidade do projeto. O cliente compara apenas o preço e não enxerga o cuidado técnico envolvido.'],
  ['02.', 'Retrabalho constante a cada revisão', 'Alterar consumo, equipamentos ou condições comerciais exige refazer partes do documento e aumenta o risco de inconsistências.'],
  ['03.', 'Cliente não entende o retorno financeiro', 'Sem indicadores organizados, fica difícil explicar economia estimada, investimento e prazo de retorno de forma simples.'],
  ['04.', 'Demora no envio e perda de ritmo comercial', 'Enquanto a proposta não fica pronta, o cliente continua conversando com outros integradores e pode fechar com quem respondeu primeiro.'],
];

const benefits = [
  ['Mais confiança na apresentação', 'Mostre os dados do projeto em uma sequência clara, com identidade visual consistente e leitura simples.'],
  ['Padronização de toda a equipe', 'Crie uma experiência comercial uniforme, mesmo quando diferentes vendedores preparam as propostas.'],
  ['Agilidade para responder revisões', 'Atualize as informações do projeto e mantenha o processo comercial avançando sem reconstruir tudo do zero.'],
  ['Defesa natural de margem e qualidade', 'Explique equipamentos, geração e escopo antes de discutir preço. O cliente entende melhor o valor da solução.'],
  ['Leitura impecável no celular e no computador', 'A proposta pode ser compartilhada digitalmente e consultada pelo cliente onde estiver.'],
];

const steps = [
  ['01.', 'Estruture os dados do projeto', 'Informe os dados do cliente, consumo, região e potência do sistema. A plataforma reúne as informações técnicas disponíveis.'],
  ['02.', 'Monte a proposta no padrão da sua integradora', 'Ajuste a composição dos equipamentos, os valores e as condições comerciais para apresentar uma oferta coerente com a sua operação.'],
  ['03.', 'Apresente, envie e conduza o fechamento', 'Compartilhe a proposta em PDF e use o material como apoio na conversa comercial com o cliente.'],
];

const faqs = [
  ['Posso personalizar as propostas com a marca da minha integradora?', 'A proposta é gerada a partir dos dados e recursos disponíveis na plataforma. Consulte a demonstração para conhecer as opções de apresentação e identificação da empresa.'],
  ['A proposta apresenta potência, geração e payback?', 'A prévia comercial reúne indicadores técnicos e financeiros disponíveis no projeto, como potência, geração estimada, investimento e payback.'],
  ['Consigo alterar os equipamentos e os valores?', 'A composição e os valores podem ser revisados no fluxo de montagem da proposta antes de gerar o documento.'],
  ['O cliente consegue visualizar pelo WhatsApp no celular?', 'Sim. O PDF pode ser compartilhado pelo WhatsApp e aberto em dispositivos móveis, sem exigir que o cliente acesse o painel da plataforma.'],
  ['Como funciona para conhecer a plataforma?', 'Preencha o formulário desta página. Suas respostas serão organizadas em uma mensagem para o nosso atendimento pelo WhatsApp.'],
];

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-4 text-[10px] font-black uppercase tracking-[.2em] ${dark ? 'text-amber-300' : 'text-emerald-800'}`}>{children}</p>;
}

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#17251f]">
      <header className="sticky top-0 z-30 border-b border-[#dfe5df] bg-[#f7f8f4]/95 backdrop-blur">
        <div className="mx-auto flex min-h-[62px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <a href="/login" className="shrink-0 text-lg font-black tracking-tight">Asaweb <span className="text-emerald-800">Tech</span></a>
          <nav aria-label="Navegação da página" className="hidden items-center gap-6 text-[11px] font-semibold text-[#56645c] lg:flex">
            <a href="#problemas" className="hover:text-emerald-900">Problemas</a><a href="#demonstracao" className="hover:text-emerald-900">Demonstração</a><a href="#pdf" className="hover:text-emerald-900">Proposta PDF</a><a href="#como-funciona" className="hover:text-emerald-900">Como funciona</a><a href="#faq" className="hover:text-emerald-900">FAQ</a>
          </nav>
          <a href="#qualificacao" className="rounded-md bg-[#0e3025] px-4 py-2.5 text-[10px] font-extrabold text-white transition hover:bg-emerald-900">Solicitar demonstração</a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:py-16">
        <div>
          <p className="mb-5 text-[10px] font-bold text-emerald-800">Asaweb Tech　›　Propostas comerciais solares</p>
          <Eyebrow>Apresentação comercial para integradores</Eyebrow>
          <h1 className="max-w-2xl text-[2.65rem] font-black leading-[.99] tracking-[-.045em] sm:text-6xl">Sua proposta solar precisa transmitir a mesma qualidade do seu projeto.</h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#58645d]">Quando um cliente avalia uma instalação solar, o primeiro sinal de confiança é o documento que ele recebe. Apresente potência, geração estimada, investimento e payback com leitura objetiva para comunicar valor real e facilitar o fechamento.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#qualificacao" className="rounded-md bg-[#f4ce22] px-5 py-3 text-xs font-black text-[#18231d] shadow-sm hover:bg-yellow-300">Solicitar demonstração ↗</a><a href="https://wa.me/5581982925376" target="_blank" rel="noreferrer" className="rounded-md border border-[#b9c4bb] px-5 py-3 text-xs font-bold text-[#25352c] hover:bg-white">Falar no WhatsApp</a></div>
          <a href="#demonstracao" className="mt-5 inline-block text-[11px] font-bold text-emerald-900 underline underline-offset-4">Ver como funciona ↓</a>
          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#d9e0d9] pt-5 text-[10px]"><div><b className="block text-[#24352b]">Propostas profissionais</b><span className="mt-1 block text-[#7a867e]">Mais confiança</span></div><div><b className="block text-[#24352b]">Projeto organizado</b><span className="mt-1 block text-[#7a867e]">Dados em contexto</span></div><div><b className="block text-[#24352b]">PDF para compartilhar</b><span className="mt-1 block text-[#7a867e]">Pronto para o cliente</span></div></div>
        </div>
        <div className="relative min-h-[340px] overflow-hidden rounded-sm bg-[#d9e1d9] lg:min-h-[510px]">
          <Photo src={photo.hero} alt="Profissional analisando documentos e preparando uma proposta comercial" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a2119]/90 to-transparent p-6 pt-24 text-white"><p className="max-w-md text-xs font-bold leading-5">Apresentação comercial estruturada para valorizar cada projeto fotovoltaico.</p></div>
        </div>
      </section>

      <section id="problemas" className="scroll-mt-20 bg-[#0d2d23] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><Eyebrow dark>O custo invisível de montar propostas manualmente</Eyebrow><h2 className="max-w-lg text-3xl font-black leading-tight tracking-tight sm:text-4xl">O custo invisível de montar propostas manualmente.</h2><p className="mt-5 max-w-lg text-sm leading-6 text-emerald-50/75">Boas partes do tempo da equipe são gastas organizando informações, revisando arquivos e ajustando layouts. Planilhas improvisadas e PDFs desalinhados aumentam a chance de erros e passam uma impressão menos profissional.</p><div className="mt-7 h-56 overflow-hidden rounded-sm"><Photo src={photo.manual} alt="Profissional revisando documentos e cálculos em uma mesa" /></div></div>
          <div className="divide-y divide-white/15">{problems.map(([n,title,body])=><article key={n} className="grid gap-3 py-5 sm:grid-cols-[48px_1fr]"><span className="text-xs font-black text-amber-300">{n}</span><div><h3 className="text-base font-extrabold">{title}</h3><p className="mt-2 max-w-2xl text-xs leading-6 text-emerald-50/70">{body}</p></div></article>)}</div>
        </div>
      </section>

      <section id="demonstracao" className="scroll-mt-20 border-b border-[#dce3dc] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl"><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>Leitura técnica visual</Eyebrow><h2 className="max-w-2xl text-3xl font-black leading-tight sm:text-4xl">Veja como os números do projeto ganham clareza comercial.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#66736a]">Apresente parte da análise dimensionada para visualizar a estrutura completa de uma proposta fotovoltaica: os dados essenciais em destaque, investimentos e indicadores.</p></div><span className="rounded-full border border-[#d5ded6] px-3 py-2 text-[10px] font-bold text-[#56665b]">Exemplo ilustrativo · dados fictícios</span></div>
          <div className="overflow-hidden rounded-sm border border-[#d5ddd6] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8e2] bg-[#f1f4ef] px-5 py-3 text-[10px] font-semibold text-[#657268]"><span>Projeto residencial · Sistema fotovoltaico</span><span>Dados de demonstração · 10 módulos</span></div>
            <div className="grid lg:grid-cols-[.75fr_1.25fr]">
              <div className="border-b border-[#e2e8e2] p-4 lg:border-b-0 lg:border-r"><div className="h-48 overflow-hidden rounded-sm"><Photo src={photo.solar} alt="Instalação de painéis solares em telhado residencial" /></div><div className="py-4"><p className="text-[9px] uppercase tracking-wider text-[#7a887d]">Cliente de exemplo</p><h3 className="mt-1 text-base font-black">Família Ribeiro Almeida</h3><div className="mt-4 grid grid-cols-2 gap-3 text-[10px]"><span className="text-[#78847b]">Localidade</span><b>Paulista · PE</b><span className="text-[#78847b]">Consumo médio</span><b>650 kWh/mês</b><span className="text-[#78847b]">Sistema</span><b>Residencial</b><span className="text-[#78847b]">Módulos</span><b>10 unidades</b></div></div></div>
              <div className="p-5 sm:p-7"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Potência do sistema','5,50 kWp'],['Módulos','10 un.'],['Geração estimada','690 kWh/mês'],['Retorno estimado','3,8 anos']].map(([a,b])=><div key={a} className="border-b-2 border-emerald-800 pb-3"><p className="text-[9px] text-[#7b887e]">{a}</p><p className="mt-2 text-xl font-black tracking-tight">{b}</p></div>)}</div><div className="mt-7 grid gap-5 sm:grid-cols-[1fr_.8fr]"><div><p className="text-xs font-extrabold">Geração estimada ao longo do ano</p><div className="mt-4 flex h-32 items-end gap-1.5">{[48,57,65,74,82,88,85,80,73,65,56,49].map((v,i)=><div key={i} className="flex-1 rounded-t-[2px] bg-[#e8c928]" style={{height:v+'%'}} />)}</div><div className="mt-2 flex justify-between text-[8px] text-[#849087]"><span>JAN</span><span>ABR</span><span>AGO</span><span>DEZ</span></div></div><div className="rounded-sm bg-[#f1f5ef] p-4"><p className="text-[9px] font-bold uppercase text-[#78857b]">Resumo financeiro</p><p className="mt-4 text-[9px] text-[#78857b]">Investimento estimado</p><p className="text-2xl font-black">R$ 31.800</p><p className="mt-3 text-[9px] text-[#78857b]">Economia mensal estimada</p><p className="text-lg font-black">R$ 968</p><p className="mt-3 text-[9px] font-bold text-emerald-800">Indicadores para apoiar a decisão</p></div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="pdf" className="scroll-mt-20 border-b border-[#dce3dc] bg-[#eef2ec] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><Eyebrow>Prévia do documento em PDF</Eyebrow><h2 className="max-w-lg text-3xl font-black leading-tight sm:text-4xl">Um documento comercial pronto para impressionar no WhatsApp ou na mesa.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#657168]">Navegue pelas informações do modelo ilustrativo ao lado. Toda a informação é apresentada de forma objetiva: dados técnicos, equipamentos, investimento e apresentação visual do projeto.</p><ul className="mt-6 space-y-3 text-xs text-[#4c5c51]"><li className="border-b border-[#d5ded5] pb-3">01. Capa e resumo executivo</li><li className="border-b border-[#d5ded5] pb-3">02. Equipamentos e geração</li><li className="border-b border-[#d5ded5] pb-3">03. Investimento e payback</li></ul><div className="mt-6 flex flex-wrap gap-3"><a href="#qualificacao" className="rounded-md bg-[#0e3025] px-4 py-3 text-[11px] font-bold text-white">Quero essa solução ↗</a><span className="rounded-md border border-[#bdc9bf] px-4 py-3 text-[11px] font-bold text-[#526157]">Prévia visual do PDF</span></div></div>
          <div className="min-w-0"><PropostaPreview /></div>
        </div>
      </section>

      <section className="border-b border-[#dce3dc] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><Eyebrow>Benefícios comerciais</Eyebrow><h2 className="max-w-lg text-3xl font-black leading-tight sm:text-4xl">Apresentação à altura da sua engenharia de campo.</h2><p className="mt-4 text-sm leading-7 text-[#657168]">Quando a proposta comercial é clara e organizada, o profissional responsável pelo projeto transmite mais segurança e valoriza a qualidade da solução entregue.</p><div className="mt-7 h-56 overflow-hidden rounded-sm"><Photo src={photo.team} alt="Equipe técnica trabalhando em uma instalação fotovoltaica" /></div></div><div className="divide-y divide-[#d9e1da] border-t border-[#d9e1da]">{benefits.map(([title,body],i)=><article key={title} className="grid gap-3 py-5 sm:grid-cols-[42px_1fr]"><span className="text-xs font-black text-emerald-800">{String(i+1).padStart(2,'0')}.</span><div><h3 className="text-sm font-extrabold">{title}</h3><p className="mt-2 max-w-2xl text-xs leading-6 text-[#6b786f]">{body}</p></div></article>)}</div></div></section>

      <section id="como-funciona" className="scroll-mt-20 border-b border-[#dce3dc] bg-white px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>Como funciona</Eyebrow><h2 className="max-w-2xl text-3xl font-black leading-tight sm:text-4xl">Da análise do consumo à proposta pronta em três etapas.</h2></div><a href="#qualificacao" className="rounded-md border border-[#bac7bc] px-4 py-3 text-[11px] font-bold hover:bg-[#f3f6f2]">Agendar conversa ↗</a></div><div className="mt-12 grid gap-8 md:grid-cols-3">{steps.map(([n,title,body])=><article key={n} className="border-t-2 border-[#1a3b2d] pt-5"><p className="text-sm font-black text-emerald-800">{n}</p><h3 className="mt-4 text-lg font-black">{title}</h3><p className="mt-3 text-xs leading-6 text-[#68756c]">{body}</p></article>)}</div></div></section>

      <section id="faq" className="scroll-mt-20 border-b border-[#dce3dc] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>Perguntas frequentes</Eyebrow><h2 className="max-w-md text-3xl font-black leading-tight sm:text-4xl">Dúvidas comuns antes de começar.</h2><p className="mt-4 text-sm leading-6 text-[#68756c]">Veja respostas para perguntas sobre apresentação, compartilhamento e montagem de propostas comerciais solares.</p></div><div className="divide-y divide-[#d9e1da] border-t border-[#d9e1da]">{faqs.map(([q,a])=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold"><span>{q}</span><span className="text-lg text-emerald-800 transition group-open:rotate-45">+</span></summary><p className="max-w-3xl pt-4 text-xs leading-6 text-[#69766d]">{a}</p></details>)}</div></div></section>

      <LeadQualification variant="light" contextLabel="propostas comerciais solares" />
      <footer className="bg-[#0d2d23] px-5 py-10 text-white sm:px-8"><div className="mx-auto grid max-w-7xl gap-8 text-xs sm:grid-cols-[1.3fr_1fr_1fr]"><div><p className="text-lg font-black">Asaweb Tech</p><p className="mt-3 max-w-sm leading-6 text-emerald-50/65">Tecnologia para integradores de energia solar. Mais organização comercial, clareza na apresentação e controle da operação.</p></div><div><p className="font-bold text-amber-300">Navegação</p><div className="mt-3 grid gap-2 text-emerald-50/75"><a href="#problemas">Problemas</a><a href="#demonstracao">Demonstração</a><a href="#pdf">Proposta PDF</a><a href="#faq">Perguntas frequentes</a></div></div><div><p className="font-bold text-amber-300">Atendimento</p><a className="mt-3 inline-block text-emerald-50/80 underline underline-offset-4" href="https://wa.me/5581982925376" target="_blank" rel="noreferrer">(81) 98292-5376 · WhatsApp</a></div></div><div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-5 text-[10px] text-emerald-50/50">© {new Date().getFullYear()} Asaweb Tech. Todos os direitos reservados.</div></footer>
    </main>
  );
}
