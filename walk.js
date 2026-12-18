// The walkthrough block: plays the steps by itself while it is on the screen. Tap a step or press Pause to stop it.
// Time of one step: 2/5 of the old reading time (about 2 to 5 seconds), plus S.more[k] ms if a page adds time.
// Pages fit their animations into gap(), so the last animation ends 0.8 seconds before the next step starts.
const pace=(S,k)=>.4*(1500+230*(S[k][1]+' '+S[k][2]).split(' ').length)+(S.more?.[k]||0),gap=(S,k)=>pace(S,k)-800;
const walk=({S,text,show,step})=>{
const $=i=>document.getElementById(i),small=matchMedia('(max-width:959px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),N=S.length;
const box=$('walk'),btn=$('play'),cap=$('cap');for(let k=0;k<N;k++)$('s'+k).prepend(document.createElement('i'));
const ICON={Play:'M2 1L14 7.5L2 14Z',Pause:'M2 1H6V14H2ZM9 1H13V14H9Z','Play again':'M2 1L14 7.5L2 14Z'};
let mode='wait',t=0,last=0,raf=0,now=-1;const seen={stage:0,say:0};
const face=w=>{btn.innerHTML=`<svg viewBox="0 0 15 15" aria-hidden="true"><path d="${ICON[w]}"/></svg>${w}`};
const bars=p=>{for(let k=0;k<N;k++)$('s'+k).firstChild.style.setProperty('--p',k<step()?1:k>step()?0:p)};
const time=k=>pace(S,k);
const set=m=>{mode=m;face(m==='play'?'Pause':m==='done'?'Play again':'Play');$('say').setAttribute('aria-live',m==='play'?'off':'polite');if(m!=='play')bars(m==='wait'?0:1);cancelAnimationFrame(raf);if(m==='play'){last=performance.now();raf=requestAnimationFrame(tick)}};
const inView=()=>seen.stage>.6&&(seen.say>.5||small.matches&&box.offsetHeight>innerHeight);
const tick=n=>{const d=Math.min(n-last,100);last=n;if(now!==step()){now=step();t=0}if(inView())t+=d;bars(Math.min(1,t/time(now)));if(t>=time(now)){if(now===N-1)return set('done');t=0;show(now+1)}raf=requestAnimationFrame(tick)};
btn.onclick=()=>{if(mode==='play')return set('stop');if(step()===N-1)show(0);t=0;now=step();set('play')};
for(const id of['steps','stage','dye','knife'])for(const ev of['click','input'])$(id)?.addEventListener(ev,e=>e.isTrusted&&set('stop'));
const eye=new IntersectionObserver(es=>{for(const e of es)seen[e.target.id]=e.intersectionRatio;if(mode==='wait'&&!calm.matches&&inView()){t=0;now=step();set('play')}},{threshold:[0,.25,.5,.55,.65,.8,1]});eye.observe($('stage'));eye.observe($('say'));
// keep the block the same height in every step, so the page below does not jump
const fit=()=>{cap.style.minHeight='';if(!small.matches)return;let m=0;const a=step();for(let k=0;k<N;k++){text(k);m=Math.max(m,cap.offsetHeight)}text(a);cap.style.minHeight=m+'px'};
face('Play');fit();let w=innerWidth;addEventListener('resize',()=>{if(w!==innerWidth){w=innerWidth;fit()}});document.fonts?.ready.then(fit)};
