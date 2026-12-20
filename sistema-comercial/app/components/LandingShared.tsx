import Link from 'next/link';
import type { ReactNode } from 'react';

export function SiteNav({ light = true }: { light?: boolean }) {
  return (
    <header className={`relative z-20 border-b ${light ? 'border-slate-200 bg-white' : 'border-white/15 bg-slate-950 text-white'}`}>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/login" className={`text-[25px] font-black tracking-[-.07em] ${light ? 'text-slate-900' : 'text-white'}`}>
          asa<span className="text-amber-500">web</span><span className="ml-2 border-l border-current/20 pl-2 text-[10px] font-black tracking-[.2em] text-emerald-700">ENERGIA SOLAR</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-semibold sm:gap-7">
          <Link href="/planos" className={light ? 'text-slate-600 hover:text-slate-950' : 'text-slate-300 hover:text-white'}>Planos</Link>
          <Link href="/login" className={light ? 'text-slate-600 hover:text-slate-950' : 'text-slate-300 hover:text-white'}>Entrar</Link>
          <a href="#qualificacao" className="rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200">Falar com especialista</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} Asaweb Tech · Plataforma de gestão para integradores solares
    </footer>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`mb-4 text-xs font-extrabold uppercase tracking-[.2em] ${dark ? 'text-amber-300' : 'text-amber-700'}`}>{children}</p>;
}

export function ActionLinks({ secondary = true }: { secondary?: boolean }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a href="#qualificacao" className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-6 py-3.5 font-extrabold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200">Quero conhecer a Asaweb <span className="ml-3">→</span></a>
      {secondary && <Link href="/planos" className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-6 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50">Ver planos</Link>}
    </div>
  );
}

export function PreviewNotice({ children = 'Prévia ilustrativa · dados fictícios' }: { children?: ReactNode }) {
  return <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{children}</div>;
}

export function BrowserFrame({ children, title = 'app.asaweb.tech' }: { children: ReactNode; title?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-30px_rgba(15,23,42,.35)]">
      <div className="flex h-10 items-center gap-2 border-b border-slate-200 bg-slate-50 px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <div className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-[10px] text-slate-400">{title}</div>
      </div>
      {children}
    </div>
  );
}
