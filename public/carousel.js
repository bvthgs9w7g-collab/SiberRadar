(()=>{'use strict';
let live=[];
function mount(scope=document){destroy();for(const root of scope.querySelectorAll('[data-carousel]')){const slides=[...root.querySelectorAll('[data-slide]')],dots=[...root.querySelectorAll('[data-dot]')],prev=root.querySelector('[data-prev]'),next=root.querySelector('[data-next]'),pause=root.querySelector('[data-pause]'),status=root.querySelector('[data-carousel-status]');if(slides.length<2||!prev||!next||!pause)continue;let idx=0,timer=null,hover=false,focus=false;const motion=window.matchMedia('(prefers-reduced-motion: reduce)');let manualPause=motion.matches;const t=root.dataset;
const stop=()=>{if(timer!==null){clearInterval(timer);timer=null}};
const run=()=>{stop();if(!manualPause&&!hover&&!focus&&!document.hidden)timer=setInterval(()=>show(idx+1,false),6000)};
function show(i,announce){idx=(i+slides.length)%slides.length;slides.forEach((s,j)=>{s.hidden=j!==idx;s.setAttribute('aria-hidden',String(j!==idx))});dots.forEach((d,j)=>{d.setAttribute('aria-current',String(j===idx));d.setAttribute('aria-pressed',String(j===idx))});if(status&&announce)status.textContent=(idx+1)+' / '+slides.length+' · '+(slides[idx].querySelector('h2')?.textContent||'');}
function toggle(){manualPause=!manualPause;pause.textContent=manualPause?t.play:t.pause;pause.setAttribute('aria-label',pause.textContent);run()}
const goPrev=()=>{show(idx-1,true);run()},goNext=()=>{show(idx+1,true);run()};
const dotHandler=e=>{const b=e.target.closest('[data-dot]');if(!b)return;show(Number(b.dataset.dot),true);run()};
const enter=()=>{hover=true;stop()},leave=()=>{hover=false;run()},focusIn=()=>{focus=true;stop()},focusOut=e=>{if(!root.contains(e.relatedTarget)){focus=false;run()}};
const key=e=>{if(e.key==='ArrowLeft'){e.preventDefault();goPrev()}else if(e.key==='ArrowRight'){e.preventDefault();goNext()}};
const motionChange=e=>{if(e.matches){manualPause=true;pause.textContent=t.play;pause.setAttribute('aria-label',t.play);stop()}};
prev.addEventListener('click',goPrev);next.addEventListener('click',goNext);pause.addEventListener('click',toggle);root.addEventListener('click',dotHandler);root.addEventListener('mouseenter',enter);root.addEventListener('mouseleave',leave);root.addEventListener('focusin',focusIn);root.addEventListener('focusout',focusOut);root.addEventListener('keydown',key);document.addEventListener('visibilitychange',run);motion.addEventListener?.('change',motionChange);
root.classList.add('carousel-ready');pause.textContent=manualPause?t.play:t.pause;pause.setAttribute('aria-label',pause.textContent);show(0,false);run();
live.push(()=>{stop();prev.removeEventListener('click',goPrev);next.removeEventListener('click',goNext);pause.removeEventListener('click',toggle);root.removeEventListener('click',dotHandler);root.removeEventListener('mouseenter',enter);root.removeEventListener('mouseleave',leave);root.removeEventListener('focusin',focusIn);root.removeEventListener('focusout',focusOut);root.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',run);motion.removeEventListener?.('change',motionChange)});}}
function destroy(){for(const clean of live)clean();live=[]}
window.SiberCarousel={mount,destroy};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>mount(document),{once:true});else mount(document);
})();
