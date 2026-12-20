import Link from 'next/link';

type LandingFeaturePageProps = {
  number: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  pain: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  closing: string;
};

export default function LandingFeaturePage({
  number, eyebrow, title, highlight, description, pain, benefits, steps, closing,
}: LandingFeaturePageProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#071426] text-white">
      <header className="relative z-10 border-b border-white/10 bg-[#071426]/90">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link href="/login" className="text-2xl font-black tracking-tight">asa<span className="text-cyan-400">web</span><span className="ml-2 text-xs font-semibold tracking-[.25em] text-slate-400">SOLAR</span></Link>
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/planos" className="hidden text-slate-300 transition hover:text-white sm:block">Planos</Link>
            <Link href="/login" className="text-slate-300 transition hover:text-white">Entrar</Link>
            <Link href="/register" className="rounded-xl bg-cyan-400 px-4 py-2.5 font-extrabold text-slate-950 transition hover:bg-cyan-300">Começar agora</Link>
          </nav>
        </div>
      </header>

      <section className="relative isolate px-6 pb-24 pt-20 sm:pt-28">
        <div className="absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-500/15 blur-[110px]" />
        <div className="absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" /> {eyebrow}
            </div>
            <p className="mb-4 text-sm font-black tracking-[.3em] text-slate-500">ASAweb • FUNCIONALIDADE {number}</p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">{title} <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">{highlight}</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="rounded-2xl bg-cyan-400 px-7 py-4 text-center font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300">Quero experimentar <span aria-hidden="true">→</span></Link>
              <Link href="/planos" className="rounded-2xl border border-white/15 px-7 py-4 text-center font-bold text-white transition hover:bg-white/5">Conhecer os planos</Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">Acesse a plataforma e conheça os recursos disponíveis para sua operação.</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#142a43] to-[#0b1a2d] p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">ASAweb Solar</p><p className="mt-1 text-lg font-extrabold">Sua operação em foco</p></div>
                <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xl">☀️</div>
              </div>
              <div className="my-7 rounded-2xl border border-white/10 bg-[#071426]/70 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">O desafio</p>
                <p className="mt-3 text-xl font-bold leading-snug text-white">{pain}</p>
              </div>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={benefit} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[.04] p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-sm font-black text-cyan-300">0{index + 1}</span>
                    <p className="pt-0.5 text-sm font-semibold leading-6 text-slate-200">{benefit}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl bg-cyan-300 px-4 py-3 text-slate-950">
                <span className="text-sm font-black">Mais controle. Mais clareza.</span><span className="text-xl">↗</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-slate-900 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.25em] text-cyan-700">Um fluxo mais simples</p><h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Da primeira informação à próxima decisão.</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <span className="text-sm font-black text-cyan-700">ETAPA 0{index + 1}</span>
                <h3 className="mt-5 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-[#12304a] to-[#0d1d32] px-7 py-14 text-center sm:px-14">
          <p className="text-xs font-black uppercase tracking-[.25em] text-cyan-300">Leve sua operação adiante</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">{closing}</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">Centralize sua rotina comercial em uma plataforma criada para as necessidades de integradores de energia solar.</p>
          <Link href="/register" className="mt-9 inline-flex rounded-2xl bg-cyan-400 px-8 py-4 font-black text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300">Criar minha conta <span className="ml-2">→</span></Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Asaweb Tech. Soluções digitais para o setor solar. <span className="mx-2">•</span> <Link href="/termos" className="hover:text-white">Termos</Link> <span className="mx-2">•</span> <Link href="/privacidade" className="hover:text-white">Privacidade</Link>
      </footer>
    </main>
  );
}
