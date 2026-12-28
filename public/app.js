const main=document.querySelector('main')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const link=h=>'#yazi/'+encodeURIComponent(h.id)
const meta=h=>'<b>'+esc(h.kategori)+'</b> · '+esc(h.tarih)
function render(){
 const page=location.hash.slice(1), h=haberler.find(a=>link(a)===location.hash)||haberler[0]
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==location.hash))
 document.title=(page.startsWith('yazi/')?h.baslik:'Siber Güvenlik Haberleri')+' | SiberRadar'
 scrollTo(0,0)
 if(page==='hakkimda'||page.startsWith('yazi/')){
 main.innerHTML='<article><a href="#">← Ana sayfa</a>'+(page==='hakkimda'?'<h1>Hakkımda</h1><p>Ben '+esc(yazar)+'. SiberRadar’da güvenlik açıklarını, veri ihlallerini ve dijital gizlilik haberlerini takip ediyorum. Her yazının sonunda haberi dayandırdığım kaynağı bulabilirsiniz.</p>':
 `<div>${meta(h)}</div><h1>${esc(h.baslik)}</h1>${esc(yazar)}<img src="img/${Number(h.resim)}.webp" alt=""><strong>${esc(h.ozet)}</strong>${h.metin.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('')}<a href="${/^https:\/\//.test(h.kaynak)?esc(h.kaynak):'#'}" target="_blank" rel="noopener">Kaynağı incele ↗</a>`)+'</article>';return
 }
 main.innerHTML=(!page?`<section style="--art:url(img/${Number(h.resim)}.webp)"><small>● &nbsp; MANŞET</small><h1><a href="${link(h)}">${esc(h.baslik)}</a></h1><p>${esc(h.ozet)}</p><a class="cta" href="${link(h)}">Haberi oku &nbsp; →</a><time>${esc(h.tarih)}</time></section>`:'')+
 '<div class="bar"><h2>'+(!page?'Son Haberler':page==='ara'?'Haber Ara':'Tüm Haberler')+'</h2>'+(!page?'<a href="#haberler">Tüm haberler ↗</a>':'')+'</div><input type="search" placeholder="Haberlerde ara…" aria-label="Arama" '+(page==='ara'?'':'hidden')+'><aside></aside><div class="grid"></div>'
 const input=main.querySelector('input')
 let cat='Tümü'
 function list(){
 const items=haberler.filter(a=>(page||cat!=='Tümü'||a!==h)&&(cat==='Tümü'||a.kategori===cat)&&[a.baslik,a.ozet,a.metin,a.kategori].join(' ').toLocaleLowerCase('tr').includes(input.value.trim().toLocaleLowerCase('tr')))
 main.querySelector('.grid').innerHTML=items.map(a=>`<a class="card" href="${link(a)}"><img src="img/${Number(a.resim)}.webp" alt=""><div>${meta(a)}<h3>${esc(a.baslik)}</h3></div></a>`).join('')||'Haber bulunamadı.'
 }
 for(const c of new Set(['Tümü',...haberler.map(a=>a.kategori)])){
 const btn=document.createElement('button');btn.textContent=c;btn.className=c===cat?'on':''
 btn.onclick=()=>{main.querySelector('.on').className='';btn.className='on';cat=c;list()}
 main.querySelector('aside').append(btn)
 }
 input.oninput=list;list();if(!input.hidden)input.focus()
}
document.querySelector('#ara').onclick=()=>location.hash==='#ara'?render():location.hash='ara'
onhashchange=render;render()
