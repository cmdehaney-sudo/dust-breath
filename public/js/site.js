(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const safeImg=u=>/^(https:\/\/|\/images\/)/i.test(u||'')?u:'';
const safeVid=u=>/^(https:\/\/|\/video\/)/i.test(u||'')?u:'';
const PAL={Sport:['#22231F','#A76F50','#F0EDE4'],Culture:['#A76F50','#22231F','#F0EDE4'],Music:['#555D46','#F0EDE4','#A76F50'],Life:['#F0EDE4','#555D46','#22231F'],Faith:['#111111','#F0EDE4','#A76F50'],Stories:['#7c5139','#F0EDE4','#22231F']};
const pal=s=>PAL[s.pillar]||PAL.Faith;
let REG={};try{REG=JSON.parse(document.getElementById('shorts-data').textContent)||{}}catch(e){}
const get=id=>REG[id];
/* ---------- kinetic short engine ---------- */
function wrap(ctx,text,maxW){
  const words=String(text).split(/\s+/).filter(Boolean),lines=[];let line='';
  for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t}
  if(line)lines.push(line);return lines;
}
function fitHead(ctx,text,W,H,maxLines){
  let size=Math.min(W*.2,H*.16);
  for(;size>14;size*=.92){ctx.font=`900 ${size}px Archivo, 'Arial Narrow', Impact, sans-serif`;const l=wrap(ctx,text.toUpperCase(),W);if(l.length<=maxLines&&l.length*size*.95<H)return{size,lines:l}}
  ctx.font=`900 14px Archivo, sans-serif`;return{size:14,lines:wrap(ctx,text.toUpperCase(),W)};
}
const ease=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);
function makeShort(canvas,s,opt={}){
  const ctx=canvas.getContext('2d');
  try{ctx.fontStretch='condensed'}catch(e){}
  const [bg,fg,ac]=pal(s),h=hash(s.id);
  const D=s.trailer?9:15;
  const parts=Array.from({length:90},(_,i)=>({x:((h>>(i%13))*(i+3)*7919%1000)/1000,y:((i*2654435761)>>>0)%1000/1000,r:.6+((i*97)%10)/5,v:.02+((i*31)%10)/220,o:.15+((i*17)%10)/18}));
  let img=null;const iu=safeImg(s.image);if(iu){img=new Image();img.src=iu}
  let W=0,H=0,dpr=1,raf=0,t0=0,acc=0,playing=false;
  function size(){dpr=Math.min(2,devicePixelRatio||1);const r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(typeof draw==='function'&&!playing)draw(acc||(RM?4:0))}
  size();
  const ro=new ResizeObserver(size);ro.observe(canvas);
  function draw(t){
    const tt=t%D,pad=Math.max(16,W*.07),portrait=H>W*1.1;
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    if(img&&img.complete&&img.naturalWidth){const k=1.05+.08*(tt/D),iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(W/iw,H/ih)*k;ctx.globalAlpha=.55;ctx.drawImage(img,(W-iw*sc)/2-(tt/D)*W*.03,(H-ih*sc)/2,iw*sc,ih*sc);ctx.globalAlpha=1;ctx.fillStyle=bg;ctx.globalAlpha=.45;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
    // breathing ring
    const br=.5+.5*Math.sin(t*2*Math.PI/5);
    ctx.strokeStyle=ac;ctx.lineWidth=Math.max(1.5,W*.004);ctx.globalAlpha=.55;
    ctx.beginPath();ctx.arc(W*(.62+.08*Math.sin(t/4)),H*(portrait?.34:.42),Math.min(W,H)*(.34+.06*br),0,7);ctx.stroke();ctx.globalAlpha=1;
    // dust particles rising
    for(const p of parts){const y=(p.y-t*p.v)%1;const yy=(y<0?y+1:y)*H;ctx.globalAlpha=p.o*(.4+.6*br);ctx.fillStyle=fg;ctx.beginPath();ctx.arc(p.x*W+Math.sin(t+p.y*9)*6,yy,p.r*(W/600+.6),0,7);ctx.fill()}
    ctx.globalAlpha=1;
    // giant drifting pillar word
    ctx.font=`900 ${H*.42}px Archivo, Impact, sans-serif`;ctx.fillStyle=fg;ctx.globalAlpha=.1;ctx.textBaseline='alphabetic';
    ctx.fillText((s.pillar||'').toUpperCase(),W*.05-tt*W*.02,H*.98);ctx.globalAlpha=1;
    // label chip
    const la=ease(tt/.6);
    ctx.font=`700 ${Math.max(11,W*.026)}px Inter, sans-serif`;
    const lab=(s.series&&s.series!=='Unassigned'?s.series:s.pillar||'').toUpperCase();
    const lw=ctx.measureText(lab).width+20,lh=Math.max(24,W*.055);
    ctx.globalAlpha=la;ctx.fillStyle='#A76F50';ctx.fillRect(pad-(1-la)*40,pad*(portrait?1.6:1),lw,lh);ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.fillText(lab,pad+10-(1-la)*40,pad*(portrait?1.6:1)+lh/2+1);ctx.globalAlpha=1;
    ctx.textBaseline='alphabetic';
    const head=fitHead(ctx,s.title,W-pad*2.6,H*(portrait?.5:.62),portrait?7:4);
    const blockH=head.lines.length*head.size*.92;
    const end=s.trailer?7.2:12.6;
    if(tt<(s.trailer?4.6:7.2)){
      // headline words slam in
      const by=portrait?H*.58-blockH/2:H*.52-blockH/2+head.size*.4;
      let k=0;const words=head.lines.map(l=>l.split(' '));const total=words.flat().length;const span=s.trailer?1.6:2.6;
      ctx.font=`900 ${head.size}px Archivo, 'Arial Narrow', Impact, sans-serif`;
      words.forEach((ws,li)=>{let x=pad;ws.forEach(w=>{const st=.5+(k/total)*span,a=ease((tt-st)/.35);const sc=1+(1-a)*.35;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=fg;ctx.translate(x,by+li*head.size*.92+head.size*.8);ctx.scale(sc,sc);ctx.fillText(w,0,0);ctx.restore();x+=ctx.measureText(w+' ').width;k++})});
      const out=ease((tt-((s.trailer?4.6:7.2)-.4))/.4);if(out>0){ctx.fillStyle=bg;ctx.globalAlpha=out;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
    }else if(tt<(s.trailer?7.2:10.6)){
      // standfirst lines
      const st=s.trailer?4.6:7.2,fs=Math.max(16,Math.min(W*(portrait?.075:.05),H*.08));
      ctx.font=`italic 400 ${fs}px 'Instrument Serif', Georgia, serif`;
      const txt=String(s.summary||'').length>170?String(s.summary).slice(0,168).replace(/\s+\S*$/,'')+'…':String(s.summary||'');
      const lines=wrap(ctx,txt,W-pad*2).slice(0,portrait?9:5);
      const y0=H*.5-lines.length*fs*1.15/2;
      lines.forEach((l,i)=>{const a=ease((tt-st-i*.22)/.5);ctx.globalAlpha=a;ctx.fillStyle=fg;ctx.fillText(l,pad,y0+i*fs*1.15+(1-a)*18)});ctx.globalAlpha=1;
    }else if(!s.trailer&&tt<end){
      // scripture / breath
      const a=ease((tt-10.6)/.6),ref=s.scripture||'Genesis 2:7';
      const fs=Math.min(W*.13,H*.12);ctx.font=`italic 400 ${fs}px 'Instrument Serif', Georgia, serif`;ctx.fillStyle=fg;ctx.globalAlpha=a;
      const lines=wrap(ctx,ref,W-pad*2);lines.forEach((l,i)=>ctx.fillText(l,pad,H*.5+i*fs));
      ctx.font=`700 ${Math.max(11,W*.026)}px Inter, sans-serif`;ctx.fillStyle='#A76F50';ctx.fillText('READ IT WITH THE STORY',pad,H*.5-fs*.9);ctx.globalAlpha=1;
    }else{
      // end card
      const st=end,a=ease((tt-st)/.5);
      const fs=Math.min(W*.2,H*.15);ctx.font=`900 ${fs}px Archivo, Impact, sans-serif`;ctx.globalAlpha=a;ctx.fillStyle=fg;
      ctx.fillText('DUST',pad,H*.46);ctx.fillStyle='#A76F50';ctx.fillText('+',pad+ctx.measureText('DUST ').width,H*.46);ctx.fillStyle=fg;ctx.fillText('BREATH',pad,H*.46+fs*.92);
      ctx.font=`italic 400 ${Math.max(15,fs*.32)}px 'Instrument Serif', Georgia, serif`;ctx.fillText(s.trailer?'New series. Soon.':'Made of dust. Given breath.',pad,H*.46+fs*1.6);ctx.globalAlpha=1;
    }
    if(opt.onTime)opt.onTime(tt/D,tt,D);
  }
  function loop(now){if(!playing)return;const t=acc+(now-t0)/1000;if(!opt.loop&&t>=D){acc=D-.001;draw(acc);playing=false;opt.onEnd&&opt.onEnd();return}draw(t);raf=requestAnimationFrame(loop)}
  const api={
    D,play(){if(playing)return;if(RM){draw(4);return}playing=true;t0=performance.now();raf=requestAnimationFrame(loop)},
    pause(){if(!playing)return;acc+=(performance.now()-t0)/1000;playing=false;cancelAnimationFrame(raf)},
    get playing(){return playing},
    seek(t){acc=Math.max(0,t);t0=performance.now();if(!playing)draw(acc)},
    time(){return playing?acc+(performance.now()-t0)/1000:acc},
    stop(){playing=false;cancelAnimationFrame(raf);ro.disconnect()}
  };
  draw(RM?4:0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!playing)draw(acc||(RM?4:0))});
  return api;
}


/* ---------- player ---------- */
const PL=document.createElement('div');PL.className='pl';PL.setAttribute('role','dialog');PL.setAttribute('aria-modal','true');PL.setAttribute('aria-label','Short video');
PL.innerHTML=`<button class="nav p" type="button" aria-label="Previous short">←</button><div class="frame"><div class="segs"></div><canvas></canvas><button class="tap l" type="button" aria-label="Back to start"></button><button class="tap r" type="button" aria-label="Next short"></button><button class="pp" type="button" aria-label="Pause">❚❚</button><button class="x" type="button" aria-label="Close">✕</button><div class="foot"></div></div><button class="nav n" type="button" aria-label="Next short">→</button>`;
document.body.appendChild(PL);
let cur=null,queue=[],qi=0,lastFocus=null;
function openShort(id,q){
  const s=get(id);if(!s)return;
  const ids=String(q||'').split(',').filter(x=>get(x));
  queue=(ids.length?ids:[id]).map(get);qi=Math.max(0,queue.findIndex(x=>x.id===id));
  lastFocus=document.activeElement;PL.classList.add('open');document.body.style.overflow='hidden';
  pauseFilms();startQ();PL.querySelector('.x').focus();
}
function startQ(){
  if(cur){cur.stop();cur=null}
  const fr=PL.querySelector('.frame');fr.querySelector('video')?.remove();
  const s=queue[qi];
  PL.querySelector('.segs').innerHTML=queue.map((_,i)=>`<i><b style="width:${i<qi?100:0}%"></b></i>`).join('');
  const bar=PL.querySelectorAll('.segs b')[qi];
  const txt=s.brand?'Get the Letter':s.trailer?'See the series':'Read the story';
  PL.querySelector('.foot').innerHTML=`<a href="${esc(s.link)}">${txt}</a>`;
  const vu=safeVid(s.video);
  if(vu){const v=document.createElement('video');v.src=vu;v.playsInline=true;v.autoplay=true;fr.insertBefore(v,fr.querySelector('.tap'));v.ontimeupdate=()=>{bar.style.width=(v.currentTime/(v.duration||1)*100)+'%'};v.onended=next;cur={stop(){v.pause()},pause(){v.pause()},play(){v.play()},get playing(){return !v.paused},seek(t){v.currentTime=t},time(){return v.currentTime}};return}
  cur=makeShort(PL.querySelector('canvas'),s,{onTime:p=>{bar.style.width=(p*100)+'%'},onEnd:next});
  cur.play();PL.querySelector('.pp').textContent='❚❚';
}
function next(){if(qi<queue.length-1){qi++;startQ()}else closeShort()}
function prev(){if(cur&&cur.time&&cur.time()>2){cur.seek(0);cur.play();return}if(qi>0){qi--;startQ()}else if(cur){cur.seek(0);cur.play()}}
function closeShort(){if(cur){cur.stop();cur=null}PL.classList.remove('open');document.body.style.overflow='';resumeFilms();lastFocus&&lastFocus.focus&&lastFocus.focus()}
PL.querySelector('.x').onclick=closeShort;
PL.querySelector('.tap.r').onclick=next;PL.querySelector('.nav.n').onclick=next;
PL.querySelector('.tap.l').onclick=prev;PL.querySelector('.nav.p').onclick=prev;
PL.querySelector('.pp').onclick=e=>{if(!cur)return;if(cur.playing){cur.pause();e.target.textContent='▶'}else{cur.play();e.target.textContent='❚❚'}};
PL.addEventListener('click',e=>{if(e.target===PL)closeShort()});
document.addEventListener('keydown',e=>{if(!PL.classList.contains('open'))return;if(e.key==='Escape')closeShort();if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();if(e.key===' '){e.preventDefault();PL.querySelector('.pp').click()}});

/* ---------- inline films ---------- */
let FILMS=[];
const filmIO=new IntersectionObserver(es=>es.forEach(e=>{const f=FILMS.find(x=>x.el===e.target);if(!f)return;f.vis=e.isIntersecting;if(f.vis&&!PL.classList.contains('open'))f.api.play();else f.api.pause()}),{threshold:.2});
document.querySelectorAll('.film[data-film]').forEach(el=>{
  const s=get(el.dataset.film);if(!s)return;const prog=el.querySelector('.prog');
  const api=makeShort(el.querySelector('canvas'),s,{loop:true,onTime:p=>{prog.style.width=(p*100)+'%'}});
  FILMS.push({el,api,vis:false});filmIO.observe(el);
});
function pauseFilms(){FILMS.forEach(f=>f.api.pause())}
function resumeFilms(){FILMS.forEach(f=>f.vis&&f.api.play())}

/* ---------- reveal ---------- */
const revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>RM?el.classList.add('seen'):revIO.observe(el));

/* ---------- interactions ---------- */
document.addEventListener('click',e=>{
  const p=e.target.closest('[data-play]');
  if(p&&!PL.contains(p)){e.preventDefault();e.stopPropagation();openShort(p.dataset.play,p.dataset.q);return}
  const b=e.target.closest('[data-r]');
  if(b){const r=document.getElementById(b.dataset.r);if(r)r.scrollBy({left:(+b.dataset.d)*r.clientWidth*.8,behavior:'smooth'});return}
  const f=e.target.closest('.filters button');
  if(f){document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',String(x===f)));let n=0;document.querySelectorAll('#grid .card').forEach(c=>{const show=f.dataset.f==='All'||c.dataset.pillar===f.dataset.f;c.hidden=!show;if(show){n++;c.classList.add('seen')}});const none=document.getElementById('grid-none');if(none)none.hidden=n>0}
});
document.addEventListener('keydown',e=>{
  const f=e.target.closest&&e.target.closest('.film[data-play]');
  if(f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openShort(f.dataset.play,f.dataset.q);return}
  if(PL.classList.contains('open')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  const r=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.rail');
  if(r){e.preventDefault();r.scrollBy({left:(e.key==='ArrowRight'?1:-1)*r.clientWidth*.8,behavior:'smooth'})}
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('.nlf');if(!f)return;
  const v=(f.querySelector('input[type=email]').value||'').trim(),m=f.parentElement.querySelector('.msg');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){e.preventDefault();m.textContent='Please enter a valid email address.';return}
  if(!f.dataset.live){e.preventDefault();m.textContent='Sign-ups open when the Letter launches. Check back soon.';return}
  m.textContent='Thanks. Check your inbox to confirm.';
});
})();
