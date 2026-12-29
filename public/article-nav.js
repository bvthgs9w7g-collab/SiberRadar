(()=>{'use strict';
const KEY='siberradar-return-v1';
let state=null,restored=false;
const here=()=>location.pathname+location.search+location.hash;
const read=()=>{try{const x=JSON.parse(sessionStorage.getItem(KEY)||'null');return x&&typeof x.from==='string'&&typeof x.to==='string'&&Number.isFinite(x.y)&&Date.now()-x.at<1800000?x:null}catch{return null}};
const save=x=>{try{sessionStorage.setItem(KEY,JSON.stringify(x))}catch{}};
const clear=()=>{try{sessionStorage.removeItem(KEY)}catch{}};
const backForward=()=>{try{return performance.getEntriesByType('navigation')[0]?.type==='back_forward'}catch{return false}};
const samePath=(a,b)=>{try{const x=new URL(a,location.origin),y=new URL(b,location.origin);return x.origin===location.origin&&y.origin===location.origin&&x.pathname===y.pathname&&x.search===y.search&&x.hash===y.hash}catch{return false}};
const match=()=>{const r=read();return r&&samePath(r.from,here())&&(r.returning||backForward())?r:null};
const restore=(force=false)=>{const r=force?read():match();if(restored||!r||!samePath(r.from,here()))return;restored=true;const go=()=>window.scrollTo({top:Math.max(0,r.y),left:0,behavior:'instant'});requestAnimationFrame(()=>{go();requestAnimationFrame(go);setTimeout(go,120)});clear()};
window.SiberNav={setState(x){state=x},getState(){return match()?.state||null},restore};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
 if(a.hasAttribute('data-story-back')){const r=read();if(!r||!samePath(r.to,here()))return;let ref;try{ref=new URL(document.referrer)}catch{return}const from=new URL(r.from,location.origin);if(from.origin!==location.origin||ref.origin!==location.origin||ref.pathname!==from.pathname||ref.search!==from.search)return;e.preventDefault();save({...r,returning:true});history.back();return}
 if(/^\/(tr|en)\/news\/[a-z0-9_.-]+\/$/.test(u.pathname)&&!samePath(u.pathname+u.search+u.hash,here())){restored=false;save({from:here(),to:u.pathname+u.search+u.hash,y:window.scrollY,at:Date.now(),state,returning:false});}
},true);
const dynamic=()=>!!document.querySelector('script[src$="app.js"]');
const init=()=>{if(!dynamic())restore()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('pageshow',e=>{if(e.persisted)restore(true)});
})();
