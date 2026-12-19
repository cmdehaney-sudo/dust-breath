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
  let size=Math.min(W*.16,H*.14);
  for(;size>14;size*=.94){ctx.font=`500 ${size}px 'Bodoni Moda', Didot, Georgia, serif`;const l=wrap(ctx,text,W);if(l.length<=maxLines&&l.length*size*1.08<H)return{size,lines:l}}
  ctx.font=`500 14px 'Bodoni Moda', Georgia, serif`;return{size:14,lines:wrap(ctx,text,W)};
}
const ease=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);
const io=(t,a,b,f=.9)=>Math.min(ease((t-a)/f),1-ease((t-(b-f*.6))/(f*.6)));
const TINT={Sport:'#1c1d1a',Culture:'#2a221d',Music:'#1d211a',Life:'#22211d',Faith:'#0e0e0d',Stories:'#241d19'};
function makeShort(canvas,s,opt={}){
  const ctx=canvas.getContext('2d');
  const bg=TINT[s.pillar]||'#0e0e0d',fg='#f4f1ea',ac='#A76F50',h=hash(s.id);
  const D=s.trailer?9:15;
  const parts=Array.from({length:70},(_,i)=>({x:((h>>(i%13))*(i+3)*7919%1000)/1000,y:((i*2654435761)>>>0)%1000/1000,r:.4+((i*97)%10)/12,v:.008+((i*31)%10)/600,o:.08+((i*17)%10)/30}));
  let img=opt.img||null;const iu=safeImg(s.image);if(!img&&iu){img=new Image();img.src=iu}
  let W=0,H=0,dpr=1,raf=0,t0=0,acc=0,playing=false;
  function size(){dpr=Math.min(2,devicePixelRatio||1);const r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(typeof draw==='function'&&!playing)draw(acc||(RM?4:0))}
  const ui=(px,w=600)=>`${w} ${px}px 'Inter Tight', Inter, sans-serif`;
  function spaced(txt,x,y,sp){for(const ch of txt){ctx.fillText(ch,x,y);x+=ctx.measureText(ch).width+sp}}
  function spacedW(txt,sp){let w=0;for(const ch of txt)w+=ctx.measureText(ch).width+sp;return w-sp}
  function draw(t){
    const tt=t%D,pad=Math.max(20,W*.08),portrait=H>W*1.1,amb=!!opt.ambient;
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    if(img&&img.complete&&img.naturalWidth){const k=1.04+.06*((t%30)/30),iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(W/iw,H/ih)*k;ctx.globalAlpha=amb?.85:.6;ctx.drawImage(img,(W-iw*sc)/2,(H-ih*sc)/2,iw*sc,ih*sc);ctx.globalAlpha=1}
    // vignette
    const g=ctx.createRadialGradient(W*.5,H*.45,Math.min(W,H)*.1,W*.5,H*.5,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // breathing ring: one slow inhale every 6s
    const br=.5+.5*Math.sin(t*2*Math.PI/6);
    ctx.strokeStyle=fg;ctx.lineWidth=1;ctx.globalAlpha=.16+.08*br;
    ctx.beginPath();ctx.arc(W*(amb?.68:.5),H*(amb?.42:portrait?.4:.45),Math.min(W,H)*(.3+.035*br),0,7);ctx.stroke();
    ctx.globalAlpha=.08;ctx.beginPath();ctx.arc(W*(amb?.68:.5),H*(amb?.42:portrait?.4:.45),Math.min(W,H)*(.42+.05*br),0,7);ctx.stroke();ctx.globalAlpha=1;
    // dust rising
    ctx.fillStyle=fg;
    for(const p of parts){const y=(p.y-t*p.v)%1;const yy=(y<0?y+1:y)*H;ctx.globalAlpha=p.o*(.5+.5*br);ctx.beginPath();ctx.arc(p.x*W+Math.sin(t*.4+p.y*9)*8,yy,p.r*(W/700+.5),0,7);ctx.fill()}
    // a single clay mote
    ctx.globalAlpha=.9;ctx.fillStyle=ac;ctx.beginPath();ctx.arc(W*(amb?.68:.5)+Math.cos(t/3)*Math.min(W,H)*(.3+.035*br),H*(amb?.42:portrait?.4:.45)+Math.sin(t/3)*Math.min(W,H)*(.3+.035*br),Math.max(2,W*.004),0,7);ctx.fill();ctx.globalAlpha=1;
    if(!amb){
      ctx.textBaseline='alphabetic';ctx.textAlign='left';
      const lab=(s.trailer?'Series':s.series&&s.series!=='Unassigned'?s.series:s.pillar||'').toUpperCase();
      // top label
      ctx.font=ui(Math.max(10,W*.024));ctx.fillStyle=ac;ctx.globalAlpha=ease(tt/1.2);spaced(lab,pad,pad*1.6,Math.max(1.5,W*.004));
      ctx.fillStyle=fg;ctx.globalAlpha=ease(tt/1.2)*.6;ctx.font=ui(Math.max(10,W*.024),500);const m='DUST + BREATH';spaced(m,W-pad-spacedW(m,Math.max(1.5,W*.004)),pad*1.6,Math.max(1.5,W*.004));ctx.globalAlpha=1;
      const T1=s.trailer?4.4:7.4,T2=s.trailer?7.4:11,T3=s.trailer?7.4:13;
      if(tt<T1){
        const head=fitHead(ctx,s.title,W-pad*2,H*(portrait?.48:.55),portrait?7:4);
        const lh=head.size*1.06,by=H*(portrait?.52:.5)-head.lines.length*lh/2+head.size*.8;
        ctx.font=`500 ${head.size}px 'Bodoni Moda', Didot, Georgia, serif`;ctx.fillStyle=fg;
        head.lines.forEach((l,i)=>{const a=io(tt,.8+i*.35,T1,1.1);ctx.globalAlpha=Math.max(0,a);ctx.fillText(l,pad,by+i*lh+(1-ease((tt-.8-i*.35)/1.1))*14)});
        // hairline under headline
        const la=io(tt,1.6,T1,1.2);ctx.globalAlpha=Math.max(0,la);ctx.fillStyle=ac;ctx.fillRect(pad,by+(head.lines.length-1)*lh+head.size*.5,(W-pad*2)*.18*ease((tt-1.6)/1.2),1);ctx.globalAlpha=1;
      }else if(tt<T2){
        const fs=Math.max(17,Math.min(W*(portrait?.07:.045),H*.07));
        ctx.font=`italic 400 ${fs}px 'Instrument Serif', Georgia, serif`;ctx.fillStyle=fg;
        const raw=String(s.summary||''),txt=raw.length>170?raw.slice(0,168).replace(/\s+\S*$/,'')+'…':raw;
        const lines=wrap(ctx,txt,W-pad*2).slice(0,portrait?9:5);
        const y0=H*.5-lines.length*fs*1.22/2+fs*.8;
        lines.forEach((l,i)=>{const a=io(tt,T1+.2+i*.18,T2,1);ctx.globalAlpha=Math.max(0,a);ctx.fillText(l,pad,y0+i*fs*1.22)});ctx.globalAlpha=1;
      }else if(!s.trailer&&tt<T3){
        const a=io(tt,T2+.1,T3,1),ref=s.scripture||'Genesis 2:7';
        const fs=Math.min(W*.12,H*.1);ctx.textAlign='center';
        ctx.font=ui(Math.max(10,W*.024));ctx.fillStyle=ac;ctx.globalAlpha=Math.max(0,a);const k='READ IT WITH THE STORY';spaced(k,W/2-spacedW(k,2)/2,H*.44,2);
        ctx.font=`italic 400 ${fs}px 'Instrument Serif', Georgia, serif`;ctx.fillStyle=fg;
        wrap(ctx,ref,W-pad*2).forEach((l,i)=>ctx.fillText(l,W/2,H*.44+fs*1.25+i*fs));ctx.textAlign='left';ctx.globalAlpha=1;
      }else{
        const st=s.trailer?T2:T3,a=ease((tt-st-.2)/1.2);
        const fs=Math.min(W*.12,H*.09);ctx.textAlign='center';ctx.globalAlpha=a;
        ctx.font=`500 ${fs}px 'Bodoni Moda', Didot, Georgia, serif`;ctx.fillStyle=fg;
        const a1='DUST ',a2='+',a3=' BREATH',w=ctx.measureText(a1+a2+a3).width;let x=W/2-w/2;ctx.textAlign='left';
        ctx.fillText(a1,x,H*.5);x+=ctx.measureText(a1).width;ctx.fillStyle=ac;ctx.fillText(a2,x,H*.5);x+=ctx.measureText(a2).width;ctx.fillStyle=fg;ctx.fillText(a3,x,H*.5);
        ctx.textAlign='center';ctx.font=`italic 400 ${Math.max(16,fs*.42)}px 'Instrument Serif', Georgia, serif`;ctx.globalAlpha=ease((tt-st-.8)/1.2)*.85;
        ctx.fillText(s.trailer?'New series. Coming soon.':'Made of dust. Given breath.',W/2,H*.5+fs*.95);ctx.textAlign='left';ctx.globalAlpha=1;
      }
    }
    if(opt.onTime)opt.onTime(tt/D,tt,D);
  }
  function loop(now){if(!playing)return;const t=acc+(now-t0)/1000;if(!opt.loop&&t>=D){acc=D-.001;draw(acc);playing=false;opt.onEnd&&opt.onEnd();return}draw(t);raf=requestAnimationFrame(loop)}
  const api={
    D,play(){if(playing)return;if(RM&&opt.ambient){draw(4);return}playing=true;t0=performance.now();raf=requestAnimationFrame(loop)},
    pause(){if(!playing)return;acc+=(performance.now()-t0)/1000;playing=false;cancelAnimationFrame(raf)},
    get playing(){return playing},
    seek(t){acc=Math.max(0,t);t0=performance.now();if(!playing)draw(acc)},
    time(){return playing?acc+(performance.now()-t0)/1000:acc},
    stop(){playing=false;cancelAnimationFrame(raf);ro.disconnect()}
  };
  /* size only once every helper above exists: size() draws, and draw() needs ui() */
  size();
  const ro=new ResizeObserver(size);ro.observe(canvas);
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
document.querySelectorAll('[data-film]').forEach(el=>{
  const s=get(el.dataset.film);if(!s)return;const prog=el.querySelector('.prog');
  const im=el.querySelector('img.leadimg');
  const api=makeShort(el.querySelector('canvas'),s,{loop:true,ambient:true,img:im,onTime:p=>{prog.style.width=(p*100)+'%'}});
  const on=()=>requestAnimationFrame(()=>el.classList.add('on'));if(!im||im.complete)on();else{im.addEventListener('load',on);im.addEventListener('error',on)}
  FILMS.push({el,api,vis:false});filmIO.observe(el);
});
function pauseFilms(){FILMS.forEach(f=>f.api.pause())}
function resumeFilms(){FILMS.forEach(f=>f.vis&&f.api.play())}

/* ---------- header + date ---------- */
const hdr=document.getElementById('hdr');
if(hdr&&document.body.classList.contains('home')){const sen=document.createElement('div');hdr.before(sen);new IntersectionObserver(([e])=>hdr.classList.toggle('stuck',!e.isIntersecting)).observe(sen)}
const td=document.getElementById('today');
if(td){try{td.textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/London'})+' · London'}catch(e){}}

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
  const f=e.target.closest&&e.target.closest('[data-film][data-play]');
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
/* ---------- menu drawer ---------- */
(()=>{const b=document.querySelector('.burger'),m=document.getElementById('menu');if(!b||!m)return;
const set=o=>{if(o){const h=document.getElementById('hdr');m.style.top=Math.max(0,h?h.getBoundingClientRect().bottom:0)+'px'}m.hidden=!o;b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('menu-open',o);if(o){const f=m.querySelector('a');f&&f.focus()}};
b.addEventListener('click',()=>set(m.hidden));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});
m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});})();
/* ---------- article: reading progress + share ---------- */
(()=>{const bar=document.querySelector('.readbar'),art=document.querySelector('article .abody');
if(bar&&art){let tk=0;const up=()=>{tk=0;const r=art.getBoundingClientRect(),h=r.height-innerHeight*.6;bar.style.transform=`scaleX(${Math.min(1,Math.max(0,-r.top/Math.max(1,h)))})`};addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(up)},{passive:true});up()}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Link copied'}catch(e){b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy link',2200)}));
document.querySelectorAll('[data-share]').forEach(b=>{if(!navigator.share){b.hidden=true;return}b.addEventListener('click',()=>navigator.share({title:b.dataset.title,url:b.dataset.share}).catch(()=>{}))});})();
