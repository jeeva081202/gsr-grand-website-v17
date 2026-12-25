(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],body=document.body;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap,phone=matchMedia('(max-width:900px)'),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),ease=k=>k*k*(3-2*k);
if(window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true})}

let lenis;if(!still&&window.Lenis&&!phone.matches&&matchMedia('(hover:hover)').matches){lenis=new Lenis({lerp:.1});lenis.on('scroll',()=>ScrollTrigger.update());gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const menu=$('#menu'),shut=()=>{body.classList.remove('menu');menu.setAttribute('aria-expanded','false');$('span',menu).textContent='Menu';lenis?.start()};
menu.addEventListener('click',()=>{const on=body.classList.toggle('menu');menu.setAttribute('aria-expanded',on);$('span',menu).textContent=on?'Close':'Menu';on?lenis?.stop():lenis?.start()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('menu')){shut();menu.focus()}});
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();shut();
  if(a.dataset.pick){const s=$('form select');s.value=a.dataset.pick;s.dispatchEvent(new Event('change',{bubbles:true}))}
  if(lenis)lenis.scrollTo(t,{duration:1.6});else t.scrollIntoView({behavior:still?'auto':'smooth'})});

const up=h=>gsap.fromTo($$('.w>span',h),{yPercent:130},{yPercent:0,duration:1.2,ease:'expo.out',stagger:.07,overwrite:true});
if(!still){const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){up(e.target);seen.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});$$('.rise').forEach(h=>{gsap.set($$('.w>span',h),{yPercent:130});seen.observe(h)})}

// the opening film: tabs jump to each place, the picture leans a little with the pointer
const tour=$('#tour');if(tour){
  const fly=$('.fly'),lens=$('.lens'),tabs=$$('.scenes [data-t]'),t0=tabs.map(b=>+b.dataset.t),stop=$('.stop'),tall=matchMedia('(max-width:900px) and (min-height:481px)');
  let want=!still,near=true;tour.muted=tour.defaultMuted=true;
  const go=()=>{if(want&&near&&!document.hidden)tour.play().catch(()=>{});else tour.pause();fly.classList.toggle('stopped',!want);stop.setAttribute('aria-label',want?'Pause the film':'Play the film')};
  const load=()=>{const k=tall.matches?'-phone':'',t=tour.currentTime;tour.poster=`img/tour${k}.webp`;lens.style.backgroundImage=`url(img/tour${k}.webp)`;tour.src=`video/tour${k}.mp4`;tour.currentTime=t||.14;go()};
  tall.addEventListener('change',load);load();
  const mark=()=>{const t=tour.currentTime,end=tour.duration||23.4;let n=0;t0.forEach((v,i)=>{if(t>=v-.02)n=i});
    tabs.forEach((b,i)=>{const e=t0[i+1]??end;b.classList.toggle('on',i===n);b.setAttribute('aria-pressed',i===n);b.style.setProperty('--p',i<n?1:i>n?0:clamp((t-t0[i])/(e-t0[i])))});if(near&&!tour.paused)requestAnimationFrame(mark)};
  for(const n of['play','seeked','loadedmetadata'])tour.addEventListener(n,mark);
  tabs.forEach((b,i)=>b.addEventListener('click',()=>{tour.currentTime=t0[i]+.12;go()}));
  stop.addEventListener('click',()=>{want=!want;go()});
  new IntersectionObserver(([e])=>{near=e.isIntersecting;go()}).observe(fly);document.addEventListener('visibilitychange',go);
  for(const n of['touchend','click'])addEventListener(n,()=>{if(tour.paused&&want&&near)tour.play().catch(()=>{})},{passive:true});
  if(!still){let x=0,y=0,cx=0,cy=0;const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches,say=$('.say');
    if(mouse)fly.addEventListener('pointermove',e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5});
    gsap.ticker.add(()=>{if(!near)return;cx+=(x-cx)*.05;cy+=(y-cy)*.05;const s=clamp(scrollY/fly.offsetHeight);
      lens.style.transform=mouse||s?`scale(${1+(mouse?.035:0)+s*.16}) translate(${-cx*2.6}%,${-cy*2.2}%)`:'';say.style.opacity=clamp(1-s*2)})}}
// numbers count up once
if(!still){const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);const d=e.target,n=+d.dataset.to,s=d.textContent.endsWith('+')?'+':'',o={v:0};gsap.to(o,{v:n,duration:1.8,ease:'power3.out',onUpdate(){d.textContent=Math.round(o.v).toLocaleString('en-IN')+s}})}),{rootMargin:'0px 0px -12% 0px'});$$('.nums dd').forEach(d=>cnt.observe(d))}
if($('.map')){// the map: tap a place and the view flies to it
const PINS=[["arch", "Entrance arch", "White gates and stone columns at the main road.", 18.7, 84, 2.3, "arch"], ["park", "Park", "Lawns, round walks and palms beside the avenue.", 25.5, 67, 2.2, ""], ["avenue", "Avenue", "A wide tar road with lights and trees on both sides.", 33, 73, 2.3, "avenue"], ["pool", "Pool", "Beside the way in, a short walk from the plots.", 49, 65.7, 2.4, ""], ["club", "Clubhouse", "Three floors, with a pool and lawns.", 53.6, 35, 2.4, "club"], ["plots", "Plots", "Straight roads, corner plots and a compound wall all round.", 66, 52, 1.75, ""]],map=$('.map'),stage=$('.stage'),A=2000/1029;let v={x:0,y:0,s:1},an=0,cur=-1,W,H,bw,bh,tour=0;
const put=()=>{stage.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.s})`;stage.style.setProperty('--u',1/v.s)};
const lim=t=>({s:t.s,x:Math.min(0,Math.max(W-bw*t.s,t.x)),y:Math.min(0,Math.max(H-bh*t.s,t.y))});
const fly=(t,ms=1700)=>{t=lim(t);cancelAnimationFrame(an);if(!ms||still){v=t;return put()}const a={...v},t0=performance.now(),ca=[(W/2-a.x)/a.s,(H/2-a.y)/a.s],cb=[(W/2-t.x)/t.s,(H/2-t.y)/t.s],f=n=>{let k=Math.min(1,(n-t0)/ms);const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,s=a.s*Math.pow(t.s/a.s,e)*(1-Math.sin(Math.PI*k)*.12),cx=ca[0]+(cb[0]-ca[0])*e,cy=ca[1]+(cb[1]-ca[1])*e;s;v=lim({s:Math.max(1,s),x:W/2-cx*Math.max(1,s),y:H/2-cy*Math.max(1,s)});put();if(k<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)};
const size=()=>{W=map.clientWidth;H=map.clientHeight;if(!W)return;bw=Math.max(W,H*A);bh=bw/A;stage.style.width=bw+'px';stage.style.height=bh+'px'};
const mark=i=>{cur=i;map.classList.toggle('go',i>=0);$$('.pin,.chips button').forEach(b=>b.classList.toggle('on',i>=0&&+b.dataset.i===i));if(i<0)return;const p=PINS[i];$('.sheet h3').textContent=p[1];$('.sheet p').textContent=p[2];const c=$('.pic');c.classList.toggle('no',!p[6]);if(p[6])c.style.backgroundImage=`url(img/${p[6]}.webp)`;if(W<=900){const b=$(`.chips [data-i="${i}"]`);$('.chips').scrollTo({left:b.offsetLeft-W/2+b.offsetWidth/2,behavior:'smooth'})}};
const go=i=>{mark(i);const p=PINS[i],s=p[5]*(W<=900?.78:1);fly({s,x:W/2-bw*p[3]/100*s,y:H*(W<=900?.4:.5)-bh*p[4]/100*s})};
const home=first=>{size();mark(-1);const c={s:1,x:W/2-bw*.46,y:(H-bh)/2};if(first){v=lim({s:1.35,x:W/2-bw*.46*1.35,y:H/2-bh*.3*1.35});put();fly(c,2600)}else fly(c)};
$$('.pin,.chips button').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;i<0?home():go(i)}));$('.nx').addEventListener('click',()=>go((cur+1)%PINS.length));
let g=null;map.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;cancelAnimationFrame(an);g={x:e.clientX,y:e.clientY,v:{...v}};});addEventListener('pointermove',e=>{if(!g)return;v=lim({s:v.s,x:g.v.x+e.clientX-g.x,y:e.pointerType==='mouse'?g.v.y+e.clientY-g.y:v.y});put()});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>g=null);
let ow=0;addEventListener('resize',()=>{if(innerWidth!==ow){ow=innerWidth;cancelAnimationFrame(an);size();cur<0?(v=lim({s:1,x:W/2-bw*.46,y:0}),put()):go(cur)}});ow=innerWidth;
size();v=lim({s:1.35,x:W/2-bw*.46*1.35,y:H/2-bh*.3*1.35});put();mark(-1);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();home(true)}},{threshold:.35}).observe(map);
}
// evening panels open one after another
{const pn=$$('.pn');if(pn.length){let at=0,held=false,seen=false;const open=i=>{at=i;pn.forEach((p,k)=>p.classList.toggle('on',k===i))};pn.forEach((p,i)=>{p.addEventListener('click',e=>{if(!p.classList.contains('on')){e.preventDefault();e.stopPropagation();held=true;open(i)}});p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){held=true;open(i)}});p.addEventListener('focus',()=>{if(p.matches(':focus-visible')){held=true;open(i)}})});open(0);new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(pn[0]);if(!still)setInterval(()=>{if(seen&&!held)open((at+1)%pn.length)},4200)}}
if(!still)$$('.lane ul').forEach(u=>[...u.children].forEach(l=>{const c=l.cloneNode(true);c.setAttribute('aria-hidden','true');u.append(c)}));
const film=$('#film');if(film){const hold=$('#hold'),tall=matchMedia('(max-aspect-ratio:4/5)');let want=!still,near=true;film.muted=film.defaultMuted=true;if(still)film.removeAttribute('autoplay');
  const go=()=>{if(want&&near&&!document.hidden)film.play().catch(()=>{});else film.pause();body.classList.toggle('held',!want);hold.setAttribute('aria-label',want?'Pause the film':'Play the film')};
  const load=()=>{const k=tall.matches,t=film.currentTime;film.poster=`img/first-${k?'p':'w'}.webp`;film.src=k?'video/film-phone.mp4':'video/film.mp4';if(t)film.currentTime=t;go()};tall.addEventListener('change',load);load();
  hold.addEventListener('click',()=>{want=!want;go()});new IntersectionObserver(([e])=>{near=e.isIntersecting;go()}).observe(film);document.addEventListener('visibilitychange',go);for(const n of['touchend','click'])addEventListener(n,()=>{if(film.paused&&want&&near)film.play().catch(()=>{})},{passive:true})}
const header=$('header'),open=$('.fly,.open');let py=0;header.classList.toggle('dark',!!$('.short,.fly'));
const roll=()=>{const y=scrollY,h=open.offsetHeight;header.classList.toggle('over',y<h-80);header.classList.toggle('solid',y>=h-80);header.classList.toggle('away',y>h*.5&&y>py+2&&!body.classList.contains('menu'));if(y<py-2)header.classList.remove('away');body.classList.toggle('past',y>h*.6);py=y};addEventListener('scroll',roll,{passive:true});roll();
if(!still){const m=phone.matches,sc=(trigger,start,end)=>({trigger,start,end,scrub:true});
  if($('.lead'))gsap.from('.lead>p,.lead>.btn',{y:30,opacity:0,duration:1.2,ease:'power3.out',delay:.6,clearProps:'transform,opacity'});
  if($('.say'))gsap.from('.say>p,.say>.btn,.scenes',{y:34,opacity:0,duration:1.1,stagger:.12,delay:.9,ease:'power3.out',clearProps:'transform'});
  if($('.mast')){gsap.from('.mast span',{yPercent:110,duration:1.7,stagger:.14,ease:'expo.out',delay:.2});gsap.from('.lines>*',{y:40,opacity:0,duration:1.2,stagger:.1,delay:.8,ease:'power3.out',clearProps:'transform,opacity'});gsap.to('.mast',{yPercent:m?26:34,ease:'none',scrollTrigger:sc('.cover','top top','bottom top')})}
  if(film)gsap.fromTo('.reel .film',{clipPath:'inset(14% 12% 14% 12%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:sc('.reel','top bottom','top 8%')});
  $$('.list h3').forEach(h=>gsap.fromTo(h,{x:m?40:160},{x:0,ease:'none',scrollTrigger:sc(h,'top bottom','top 45%')}));
  $$('.big').forEach(b=>gsap.fromTo($$('.x',b),{opacity:.16},{opacity:1,stagger:.1,ease:'none',scrollTrigger:sc(b,'top 82%','bottom 55%')}));
  $$('.list .ph,.why .ph').forEach(p=>gsap.fromTo($('img',p),{scale:1.25},{scale:1,ease:'none',scrollTrigger:sc(p,'top bottom','bottom 60%')}));
  const line=$('.visit ol');if(line)gsap.fromTo(line,{'--p':0},{'--p':1,ease:'none',scrollTrigger:sc(line,'top 82%',m?'bottom 60%':'top 30%')});
  $$('.txt>*,.visit li>*,.why dl>div,blockquote,.jobs li,details').forEach(x=>gsap.from(x,{y:30,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:x,start:'top 93%'}}));
  gsap.from('.talk li',{y:60,opacity:0,duration:1,stagger:.09,ease:'back.out(1.6)',clearProps:'transform,opacity',scrollTrigger:{trigger:'.talk',start:'top 85%'}});
  document.fonts?.ready.then(()=>ScrollTrigger.refresh());addEventListener('load',()=>ScrollTrigger.refresh())}

// forms go to the client's own inboxes; the preview copy does not send
$$('form').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const n=$('.note',f),b=$('button',f);n.className='w note';
  if('preview' in body.dataset){n.textContent='Preview only: this form starts sending once the site is live.';return}
  b.disabled=true;n.textContent='Sending…';
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;n.textContent=f.dataset.ok;f.reset()}catch{n.classList.add('bad');n.textContent='This could not be sent. Please call us on 99948 16781.'}
  b.disabled=false}));
for(const day of $$('input[type=date]')){const d=new Date;day.min=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')}
})();
