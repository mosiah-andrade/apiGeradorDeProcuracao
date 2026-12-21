'use client';

import { useEffect, useRef, useState } from 'react';

const WIDTH = 1920;
const HEIGHT = 1080;
const LENGTH = 24;

const scenes = [
  { from: 0, to: 4, label: 'TECNOLOGIA PARA QUEM MOVE O SOL', title: ['Sua operação solar.', 'Em outro nível.'], copy: 'Uma plataforma para conectar gestão, informação técnica e documentos.', mode: 'brand' },
  { from: 4, to: 8, label: 'GESTÃO COMERCIAL', title: ['Cada oportunidade', 'tem seu próximo passo.'], copy: 'Organize contatos, acompanhe negociações e enxergue seu funil com clareza.', mode: 'kanban' },
  { from: 8, to: 12, label: 'INTELIGÊNCIA TÉCNICA', title: ['A informação certa.', 'Na hora certa.'], copy: 'Encontre fichas técnicas e consulte informações dos equipamentos.', mode: 'library' },
  { from: 12, to: 16, label: 'DOCUMENTAÇÃO', title: ['Menos trabalho repetitivo.', 'Mais agilidade.'], copy: 'Prepare procurações e organize os dados dos processos de homologação.', mode: 'document' },
  { from: 16, to: 20, label: 'PROPOSTAS COMERCIAIS', title: ['Apresente projetos', 'com profissionalismo.'], copy: 'Transforme dados do projeto em propostas comerciais organizadas.', mode: 'proposal' },
  { from: 20, to: 24, label: 'ASAweb · ENERGIA SOLAR', title: ['O próximo projeto', 'começa com organização.'], copy: 'Conheça a plataforma Asaweb.', mode: 'brand' },
];

function rounded(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, color: string) {
  c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function write(c: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color: string, weight = 500) {
  c.fillStyle = color; c.font = weight + ' ' + size + 'px Arial, sans-serif'; c.fillText(value, x, y);
}
function productWindow(c: CanvasRenderingContext2D, mode: string, time: number) {
  const x = 970, y = 145, w = 790;
  c.save(); c.translate(Math.sin(time * .22) * 9, Math.cos(time * .16) * 6);
  rounded(c,x,y,w,700,26,'#ffffff'); rounded(c,x,y,w,66,26,'#f8fafc'); c.fillStyle='#f8fafc'; c.fillRect(x,y+35,w,31);
  ['#f87171','#fbbf24','#34d399'].forEach((color,i)=>{c.fillStyle=color;c.beginPath();c.arc(x+30+i*25,y+33,7,0,Math.PI*2);c.fill();});
  rounded(c,x+150,y+18,470,30,8,'#fff'); write(c,'app.asaweb.tech',x+170,y+39,14,'#94a3b8');
  if(mode==='kanban') {
    write(c,'Funil comercial',x+40,y+112,29,'#0f172a',800); write(c,'Acompanhe suas oportunidades',x+40,y+143,15,'#64748b');
    const columns=[['NOVO LEAD','Ana Paula','Rafael Lima'],['EM NEGOCIAÇÃO','Mariana Costa','Carlos Souza'],['PROPOSTA ENVIADA','João Henrique'],['FECHADO','Mercado Boa Vista']];
    columns.forEach((col,i)=>{const xx=x+30+i*185;rounded(c,xx,y+174,170,470,12,'#f1f5f9');write(c,col[0],xx+12,y+202,12,'#475569',800);col.slice(1).forEach((name,j)=>{const yy=y+220+j*150+(i===1&&j===0?Math.sin(time*.45)*5:0);rounded(c,xx+9,yy,152,128,10,'#fff');write(c,name,xx+20,yy+30,15,'#0f172a',700);write(c,'Projeto fotovoltaico',xx+20,yy+56,11,'#94a3b8');write(c,'R$ 18.900',xx+20,yy+96,14,'#047857',700);});});
  } else if(mode==='library') {
    write(c,'Biblioteca de equipamentos',x+40,y+112,28,'#0f172a',800); rounded(c,x+40,y+140,700,48,9,'#f1f5f9'); write(c,'⌕  Buscar fabricante ou equipamento...',x+60,y+171,16,'#94a3b8');
    ['Módulo fotovoltaico 550 W','Inversor string trifásico','Estrutura para telhado','Cabo solar fotovoltaico'].forEach((name,i)=>{const yy=y+212+i*96;rounded(c,x+40,yy,700,78,12,'#fff');rounded(c,x+56,yy+14,48,48,8,'#fff1f2');write(c,'PDF',x+65,yy+43,13,'#e11d48',800);write(c,name,x+124,yy+33,17,'#1e293b',700);write(c,'Ficha técnica · Documento PDF',x+124,yy+57,12,'#94a3b8');write(c,'↗',x+690,yy+46,20,'#059669',700);});
  } else {
    write(c,mode==='document'?'Gerador de procuração':'Proposta comercial',x+40,y+112,28,'#0f172a',800);
    rounded(c,x+40,y+145,315,480,12,'#f8fafc');
    const labels=mode==='document'?['Titular','CPF / CNPJ','Unidade consumidora','Concessionária']:['Cliente','Consumo mensal','Potência do sistema','Investimento'];
    const values=mode==='document'?['Mariana Costa','123.***.***-00','UC 00012345','Neoenergia']:['Mariana Costa','650 kWh/mês','5,50 kWp','R$ 18.900,00'];
    labels.forEach((label,i)=>{const yy=y+177+i*91;write(c,label.toUpperCase(),x+60,yy,11,'#64748b',800);rounded(c,x+60,yy+12,275,46,8,'#fff');write(c,values[i],x+75,yy+42,14,'#334155',600);});
    rounded(c,x+60,y+550,275,44,8,'#047857');write(c,mode==='document'?'GERAR PROCURAÇÃO':'GERAR PROPOSTA PDF',x+84,y+578,12,'#fff',800);
    rounded(c,x+390,y+145,350,480,8,'#e2e8f0');rounded(c,x+420,y+166,290,438,4,'#fff');write(c,mode==='document'?'INSTRUMENTO DE PROCURAÇÃO':'PROPOSTA COMERCIAL',x+445,y+211,13,'#0f172a',800);write(c,'ASAweb · ENERGIA SOLAR',x+445,y+240,10,'#047857',800);
    for(let i=0;i<10;i++) rounded(c,x+445,y+278+i*23,220-(i%3)*20,5,2,'#e2e8f0');
    if(mode==='proposal'){['5,5 kWp','690 kWh','3,8 anos'].forEach((v,i)=>{rounded(c,x+445+i*78,y+520,70,42,5,'#ecfdf5');write(c,v,x+452+i*78,y+545,10,'#047857',700);});}
  }
  c.restore();
}
function render(c: CanvasRenderingContext2D, time: number) {
  const scene=scenes.find(s=>time>=s.from&&time<s.to)??scenes[5];
  const local=(time-scene.from)/(scene.to-scene.from);
  const fade=Math.min(1,local*2.2,(1-local)*2.2+.02);
  const bg=c.createLinearGradient(0,0,WIDTH,HEIGHT);bg.addColorStop(0,'#071c18');bg.addColorStop(.6,'#103c2d');bg.addColorStop(1,'#071a17');c.fillStyle=bg;c.fillRect(0,0,WIDTH,HEIGHT);
  c.save();c.globalAlpha=.12;
  for(let i=0;i<15;i++){const xx=(i*190+time*8)%2200-100;c.fillStyle='#d6aa50';c.beginPath();c.arc(xx,100+(i%5)*220,65+(i%3)*35,0,Math.PI*2);c.fill();}
  c.restore();
  c.fillStyle='#d6aa50';c.fillRect(130,140,58,5);c.globalAlpha=fade;
  write(c,scene.label,130,205,18,'#f5c76a',800);
  scene.title.forEach((line,i)=>write(c,line,130,355+i*96,67,'#fff',800));
  write(c,scene.copy,132,590,22,'#d1e5dc',500);
  if(scene.mode!=='brand')productWindow(c,scene.mode,time);
  else {
    c.save();c.translate(1450,550);c.rotate(time*.025);c.strokeStyle='rgba(245,199,106,.55)';c.lineWidth=3;
    for(let i=0;i<5;i++){c.beginPath();c.arc(0,0,90+i*55,0,Math.PI*1.65);c.stroke();}c.restore();
    write(c,'asa',1220,580,112,'#fff',900);write(c,'web',1410,580,112,'#f5c76a',900);write(c,'ENERGIA SOLAR',1240,630,20,'#d1e5dc',800);
  }
  c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.25)';c.fillRect(130,930,1660,3);c.fillStyle='#f5c76a';c.fillRect(130,930,1660*time/LENGTH,3);
  write(c,'ASAWEB  ·  TECNOLOGIA PARA INTEGRADORES SOLARES',130,980,14,'#c3d8cf',700);
  write(c,Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0')+'  /  0:24',1640,980,14,'#c3d8cf',700);
}

export default function ProductDemoAnimation() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const [playing,setPlaying]=useState(true);
  const [muted,setMuted]=useState(true);
  const [progress,setProgress]=useState(0);
  const elapsedRef=useRef(0);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const element=canvas.current;const context=element?.getContext('2d');if(!element||!context)return;
    let raf=0;
    let lastTime=performance.now();
    let elapsed=elapsedRef.current;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick=(now:number)=>{
      if(!playing)return;
      if(reduced){
        render(context,0);setProgress(0);setReady(true);return;
      }
      const delta=Math.min((now-lastTime)/1000,0.1);
      lastTime=now;
      elapsed=Math.min(LENGTH,elapsed+delta);
      elapsedRef.current=elapsed;
      render(context,elapsed);setProgress(elapsed);setReady(true);
      if(elapsed>=LENGTH){setPlaying(false);return;}
      raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
  },[playing]);
  useEffect(()=>{
    if(muted||!playing)return;
    const Audio=window.AudioContext;if(!Audio)return;
    const audio=new Audio();const master=audio.createGain();master.gain.value=.025;master.connect(audio.destination);
    const notes=[110,146.83,164.81,220];let i=0;
    const play=()=>{if(audio.state!=='running')return;const osc=audio.createOscillator();const gain=audio.createGain();osc.type='sine';osc.frequency.value=notes[i++%notes.length];gain.gain.setValueAtTime(.0001,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.2,audio.currentTime+.45);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+2.4);osc.connect(gain);gain.connect(master);osc.start();osc.stop(audio.currentTime+2.5);};
    play();const id=window.setInterval(play,2600);return()=>{window.clearInterval(id);void audio.close();};
  },[muted,playing]);
  return <section aria-label="Filme institucional Asaweb" className="overflow-hidden rounded-2xl bg-[#071c18] shadow-2xl">
    <div className="relative aspect-video w-full">
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} className="h-full w-full object-contain" aria-label="Filme institucional animado com as ferramentas Asaweb" />
      {!ready&&<div className="absolute inset-0 grid place-items-center text-sm text-white">Preparando o filme institucional…</div>}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b241e] px-4 py-4 text-white sm:px-6">
      <div><p className="text-sm font-bold">Asaweb — filme institucional</p><p className="mt-1 text-xs text-emerald-100/60">24 segundos · 4 segundos por cena · ritmo institucional com cenas mais longas</p></div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={()=>{elapsedRef.current=0;setProgress(0);setPlaying(true);}} className="rounded-lg border border-white/20 px-4 py-2 text-xs font-bold hover:bg-white/10">Reiniciar</button>
        <button type="button" onClick={()=>setPlaying(v=>!v)} className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950">{playing?'Pausar':'Reproduzir'}</button>
        <button type="button" onClick={()=>setMuted(v=>!v)} className="rounded-lg border border-white/20 px-4 py-2 text-xs font-bold hover:bg-white/10">{muted?'Ativar trilha':'Silenciar'}</button>
      </div>
    </div>
    <div className="h-1 bg-white/10"><div className="h-full bg-amber-400 transition-[width] duration-200" style={{width:(progress/LENGTH*100)+'%'}} /></div>
    <p className="px-4 py-3 text-center text-[10px] text-emerald-100/50">Interfaces reconstruídas para fins institucionais, com dados fictícios. Não representam gravações de operações reais.</p>
  </section>;
}
