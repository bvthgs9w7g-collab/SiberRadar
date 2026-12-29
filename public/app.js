(()=>{
'use strict';
const base=new URL('.',document.currentScript.src);
const main=document.querySelector('main');
const el=id=>document.getElementById(id);
const T={
tr:{home:'Ana Sayfa',news:'Haberler',vulns:'Zafiyetler',about:'Hakkımızda',brand:'SİBER GÜVENLİK İSTİHBARATI',status:'GÜNCEL İSTİHBARAT',sourcesStatus:'Kaynakları doğrulanabilir yayınlar',footer:'Dünyadan siber güvenlik gündemi ve savunma rehberleri.',footerNote:'Bağımsız bilgi platformu · Kaynaklar her içerikte belirtilir.',search:'Haber ara',skip:'İçeriğe geç',loading:'İçerik yükleniyor…',headline:'GÜNDEMDE',read:'Haberi oku',latest:'Son Haberler',allNews:'Tüm haberler',all:'Tümü',searchNews:'Haberlerde ara…',searchVuln:'CVE numarası veya ürün adıyla ara…',noResults:'Aramanıza uygun kayıt bulunamadı.',noNews:'Şu an gösterilecek haber bulunmuyor.',noVulns:'Bu kategoride kayıt bulunmuyor.',viewVuln:'Çözümü incele',viewAllVuln:'Tüm zafiyetler',priority:'Öncelikli Zafiyetler',priorityDesc:'Güvenlik ekipleri için hızlı bakış.',newsIntro:'Dünyanın dört bir yanından doğrulanmış siber güvenlik gelişmeleri.',vulnIntro:'Güncel güvenlik açıkları, etkilenen sürümler ve sade savunma adımları.',vulnKicker:'ZAFİYET RADARI',newsKicker:'KÜRESEL GÜNDEM',back:'← Geri dön',source:'Kaynaklar',editor:'SiberRadar Editör',published:'Yayımlanma',updated:'Güncelleme',affected:'Etkilenen sürümler',impact:'Olası etki',fixed:'Düzeltme durumu',steps:'Adım adım çözüm',verify:'Doğrulama',detect:'İncelenecek belirtiler',exploit:'Aktif istismar',kev:'CISA KEV',details:'Ayrıntılar',unknown:'Bilinmiyor',yes:'Evet',no:'Hayır',notConfirmed:'Teyit edilmedi',score:'CVSS',severity:'Risk seviyesi',count:'kayıt',loadMore:'Daha fazla göster',feedError:'Bazı içerikler şu anda yüklenemedi. Lütfen sayfayı yenileyin.',aboutIntro:'SiberRadar, küresel siber güvenlik gündemini ve teknik güvenlik açıklarını anlaşılır, doğrulanabilir bilgilerle bir araya getiren bağımsız bir bilgi platformudur.',aboutSub:'Amacımız güvenlik profesyonelleri ve teknoloji meraklılarının yeni gelişmeleri hızla anlamasına, riskleri önceliklendirmesine ve doğru savunma adımlarını planlamasına yardımcı olmaktır.',about1:'Doğrulanabilir kaynaklar',about1d:'Haberler resmî duyurular, üretici bültenleri ve güvenilir yayınlarla desteklenir. Kaynak bağlantıları her içerikte sunulur.',about2:'Uygulanabilir savunma',about2d:'Zafiyet kayıtlarında etki, sürüm, yama durumu ve savunma adımları açık biçimde ayrılır. Saldırı talimatları yayımlanmaz.',about3:'Güncel ve iki dilli',about3d:'İçerikler Türkçe ve İngilizce sunulur. Yeni gelişmeler ve değişen yama durumları düzenli olarak değerlendirilir.',aboutNote:'Yayın ilkesi: Belirsiz bilgiler açıkça işaretlenir; yeni doğrulamalar ile kayıtlar güncellenir. İçerikler, kurumunuzun değişiklik ve olay müdahale süreçleri yerine geçmez.',missing:'Bu içerik bulunamadı.',patched:'Yaması var',awaiting:'Yama bekleniyor',unavailable:'Yama yok / destek dışı',unknownPatch:'Durum teyit edilmedi',patchedDesc:'Üretici güncellemesi yayımlanan güvenlik açıkları.',awaitingDesc:'Kalıcı güncellemesi henüz doğrulanmayan, geçici önlemlerle izlenen açıklar.',unavailableDesc:'Güvenlik güncellemesi yayımlanmayacak veya destek dışı ürünler.',unknownPatchDesc:'Yama bilgisi kesinleşmeyen kayıtlar; üreticiden teyit gerektirir.',critical:'Kritik',high:'Yüksek',medium:'Orta',low:'Düşük',vulnerability:'Zafiyet',threat:'Tehdit İstihbaratı',it:'IT Siber Olaylar',ot:'OT Siber Olaylar',breach:'Veri İhlalleri',kvkk:'KVKK Duyuruları',privacy:'Gizlilik',policy:'Politika',research:'Makale / Analiz',other:'Gündem'},
en:{home:'Home',news:'News',vulns:'Vulnerabilities',about:'About us',brand:'CYBERSECURITY INTELLIGENCE',status:'SECURITY INTELLIGENCE',sourcesStatus:'Verifiable sources in every report',footer:'Global cybersecurity updates and practical defense guides.',footerNote:'Independent information platform · Sources included in every report.',search:'Search news',skip:'Skip to content',loading:'Loading content…',headline:'TOP STORY',read:'Read story',latest:'Latest news',allNews:'All news',all:'All',searchNews:'Search news…',searchVuln:'Search by CVE or product…',noResults:'No matching records found.',noNews:'No news to display yet.',noVulns:'No records in this category.',viewVuln:'View remediation',viewAllVuln:'All vulnerabilities',priority:'Priority vulnerabilities',priorityDesc:'At a glance for security teams.',newsIntro:'Verified cybersecurity developments from around the world.',vulnIntro:'Current vulnerabilities, affected versions and concise remediation steps.',vulnKicker:'VULNERABILITY RADAR',newsKicker:'GLOBAL SECURITY NEWS',back:'← Back',source:'Sources',editor:'SiberRadar Editorial',published:'Published',updated:'Updated',affected:'Affected versions',impact:'Potential impact',fixed:'Remediation status',steps:'Step-by-step remediation',verify:'Verification',detect:'What to investigate',exploit:'Active exploitation',kev:'CISA KEV',details:'Details',unknown:'Unknown',yes:'Yes',no:'No',notConfirmed:'Not confirmed',score:'CVSS',severity:'Severity',count:'records',loadMore:'Show more',feedError:'Some content could not be loaded. Please refresh the page.',aboutIntro:'SiberRadar is an independent information platform that brings global cybersecurity news and technical vulnerability coverage together in clear, verifiable reports.',aboutSub:'Our mission is to help security professionals and technology enthusiasts understand new developments, prioritize risks and plan effective defensive actions.',about1:'Verifiable sources',about1d:'Reports draw on official notices, vendor bulletins and reliable publications. Each report includes links to its sources.',about2:'Practical defense',about2d:'Vulnerability guides distinguish impact, affected versions, patch status and remediation steps. We do not publish attack instructions.',about3:'Current and bilingual',about3d:'Content is available in Turkish and English. New developments and changing patch statuses are reviewed regularly.',aboutNote:'Editorial principle: Uncertainty is marked clearly and records are updated when new information is verified. Content does not replace your organization’s change-management or incident-response processes.',missing:'This content could not be found.',patched:'Patch available',awaiting:'Patch pending',unavailable:'No patch / end of life',unknownPatch:'Status not confirmed',patchedDesc:'Vulnerabilities with a vendor security update.',awaitingDesc:'A permanent update is not yet verified; interim measures are monitored.',unavailableDesc:'Products without a planned security update or at end of life.',unknownPatchDesc:'Patch details are unconfirmed; consult the vendor.',critical:'Critical',high:'High',medium:'Medium',low:'Low',vulnerability:'Vulnerabilities',threat:'Threat intelligence',it:'IT cyber incidents',ot:'OT cyber incidents',breach:'Data breaches',kvkk:'Türkiye KVKK notices',privacy:'Privacy',policy:'Policy',research:'Article / analysis',other:'Other'}};
let lang='tr';try{lang=localStorage.getItem('siberradar-language')==='en'?'en':'tr'}catch{}
let news=[], vulns=[], loaded=false, failed=false;
try{const requested=new URLSearchParams(location.search).get('lang');if(requested==='tr'||requested==='en')lang=requested}catch{}
const tr=k=>T[lang][k]||k;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=v=>typeof v==='object'&&v!==null?(v[lang]??v.tr??v.en??''):(v??'');
const txt=v=>E(L(v));
const cats=['it','ot','breach','kvkk','vulnerability','threat','privacy','policy','research','other'];
const statuses=['patched','awaiting'];
const cveLabel=v=>typeof v.cve==='string'&&/^CVE-\d{4}-\d{4,}$/i.test(v.cve)?v.cve:v.id;
const severity=['critical','high','medium','low','unknown'];
const statusKey=s=>s==='unknown'?'unknownPatch':s;
const patch=v=>statuses.includes(v.patchStatus)?v.patchStatus:'unknown';
const sev=v=>severity.includes(v.severity)?v.severity:'unknown';
const category=v=>cats.includes(v.category)?v.category:'other';
const matchesCategory=(n,c)=>c==='all'||category(n)===c||((c==='it'||c==='ot')&&n.sector===c)||(c==='breach'&&category(n)==='kvkk');
const safeURL=s=>{try{let u=new URL(s);return u.protocol==='https:'?u.href:null}catch{return null}};
const dt=v=>{let d=new Date(v);return Number.isNaN(d.valueOf())?'':new Intl.DateTimeFormat(lang==='tr'?'tr-TR':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(d)};
const validAdded=x=>typeof x==='string'&&!Number.isNaN(Date.parse(x));
const sortAt=x=>validAdded(x.addedAt)?x.addedAt:(x.updatedAt||x.publishedAt||'');
const dateCmp=(a,b)=>sortAt(b).localeCompare(sortAt(a))||String(b.publishedAt||'').localeCompare(String(a.publishedAt||''))||String(a.id).localeCompare(String(b.id));
const added=x=>{if(!validAdded(x.addedAt))return '';const d=new Date(x.addedAt),loc=lang==='tr'?'tr-TR':'en-GB',tz='Europe/Istanbul';const date=new Intl.DateTimeFormat(loc,{day:'numeric',month:'long',year:'numeric',timeZone:tz}).format(d),clock=new Intl.DateTimeFormat(loc,{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:tz}).format(d);return '<span class="added-time">'+(lang==='tr'?'Eklenme: ':'Added: ')+'<time datetime="'+E(x.addedAt)+'">'+E(date+', '+clock)+' (UTC+3)</time></span>'};
const score=v=>'<span class="score '+sev(v)+'" title="'+E(tr('score'))+'">'+(typeof v.cvss==='number'&&v.cvss>=0&&v.cvss<=10?v.cvss.toFixed(1):'—')+'</span>';
const href=(kind,id)=>'/'+lang+'/'+(kind==='yazi'?'news':'vulnerabilities')+'/'+encodeURIComponent(String(id).toLowerCase())+'/';
const srcs=s=>Array.isArray(s)?s.filter(x=>x&&safeURL(x.url)):[];
const img=v=>new URL('img/editorial/'+encodeURIComponent(String(v.id).toLowerCase())+'.svg',base).href;
const imageAlt=n=>(lang==='tr'?'Temsili siber güvenlik görseli: ':'Representative cybersecurity illustration: ')+tr(category(n));
const icon='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="9"/><path d="M20 20 34 6M20 4V8M4 20H8M20 32V36M32 20H36"/><circle cx="20" cy="20" r="2.6" fill="currentColor"/></svg>';
const allText=(...args)=>args.map(a=>typeof a==='string'?a:JSON.stringify(a??'')).join(' ').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ı/g,'i');
const tt=v=>allText(v);
const unique=a=>{const seen=new Set();return (Array.isArray(a)?a:[]).filter(v=>v&&typeof v.id==='string'&&v.id&&!seen.has(v.id)&&(seen.add(v.id),true)).sort(dateCmp)};
const error=()=>failed?'<div role="status" class="feed-error">'+E(tr('feedError'))+'</div>':'';
const empty=k=>'<div class="empty">'+E(tr(k))+'</div>';
const meta=n=>'<div class="meta"><strong>'+E(tr(category(n)))+'</strong>'+((n.sector==='it'||n.sector==='ot')&&category(n)!==n.sector?'<span class="sector-tag">'+E(n.sector.toUpperCase())+'</span>':'')+'<span>·</span><time datetime="'+E(n.publishedAt)+'">'+E(tr('published'))+': '+E(dt(n.publishedAt))+'</time>'+added(n)+'</div>';
const card=n=>'<a class="card" href="'+href('yazi',n.id)+'"><div class="card-art" data-cat="'+category(n)+'">'+(img(n)?'<img src="'+E(img(n))+'" alt="'+E(imageAlt(n))+'" width="800" height="450" loading="lazy" decoding="async">':icon)+'</div><div class="card-body">'+meta(n)+'<h3>'+txt(n.title)+'</h3><p>'+txt(n.summary)+'</p><span class="card-more">'+E(tr('read'))+' →</span></div></a>';
const flags=v=>'<div class="flags">'+(v.exploited===true?'<span class="flag alert">'+E(tr('exploit'))+'</span>':'')+(v.kev===true?'<span class="flag alert">'+E(tr('kev'))+'</span>':'')+'<span class="flag '+(patch(v)==='patched'?'safe':patch(v)==='unknown'?'':'warn')+'">'+E(tr(statusKey(patch(v))))+'</span></div>';
const mini=v=>'<a class="v-mini" href="'+href('zafiyet',v.id)+'">'+score(v)+'<div><strong>'+E(v.product)+'</strong><small>'+E(cveLabel(v))+'</small>'+added(v)+flags(v)+'</div></a>';
const row=v=>'<a class="v-row" href="'+href('zafiyet',v.id)+'">'+score(v)+'<div><strong>'+E(v.product)+'</strong><span class="cve">'+E(cveLabel(v))+'</span><p>'+txt(v.title)+'</p></div>'+flags(v)+'<div><time datetime="'+E(v.publishedAt)+'">'+E(tr('published'))+': '+E(dt(v.publishedAt))+'</time>'+added(v)+'</div></a>';
const intro=(k,h,d)=>'<div class="pageintro"><div class="kicker">'+E(tr(k))+'</div><h1>'+E(tr(h))+'</h1><p>'+E(tr(d))+'</p></div>';
const srcBox=v=>'<section class="source-box"><h2>'+E(tr('source'))+'</h2><ul>'+srcs(v.sources).map(s=>'<li><a href="'+E(safeURL(s.url))+'" target="_blank" rel="noopener noreferrer">'+E(s.name||safeURL(s.url))+' ↗</a></li>').join('')+'</ul></section>';
const textBox=(k,v)=>L(v)?'<section class="detail-box"><h2>'+E(tr(k))+'</h2><p>'+txt(v)+'</p></section>':'';
const statusBool=v=>v===true?tr('yes'):v===false?tr('no'):tr('notConfirmed');
function chrome(page){
 document.documentElement.lang=lang;
 el('footer-news').setAttribute('href','/'+lang+'/news/');el('footer-vuln').setAttribute('href','/'+lang+'/vulnerabilities/');el('footer-about').setAttribute('href','/'+lang+'/about/');
 const labels={'nav-home':'home','nav-news':'news','nav-vuln':'vulns','nav-about':'about','logo-sub':'brand','status-title':'status','status-source':'sourcesStatus','footer-desc':'footer','footer-news':'news','footer-vuln':'vulns','footer-about':'about','footer-note':'footerNote','skip':'skip'};
 Object.entries(labels).forEach(([id,k])=>el(id).textContent=tr(k));
 el('ara').setAttribute('aria-label',tr('search'));el('main-nav').setAttribute('aria-label',tr('home'));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 const active=page.startsWith('yazi/')?'haberler':page.startsWith('zafiyet/')?'zafiyetler':page==='ara'?'haberler':page;
 document.querySelectorAll('[data-route]').forEach(a=>{let on=a.dataset.route===active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const last=[...news.map(n=>n.publishedAt),...vulns.map(n=>n.updatedAt||n.publishedAt)].filter(Boolean).sort().at(-1);
 el('status-date').textContent=last?tr('updated')+': '+dt(last):'';
}
function selectImportant(items){
 const valid=Array.isArray(items)?items.filter(n=>n&&typeof n.id==='string'&&n.title&&n.summary):[];
 const newest=Math.max(...valid.map(n=>Date.parse(n.publishedAt)).filter(Number.isFinite));
 const weights={vulnerability:36,ot:34,breach:30,it:28,threat:24,research:12,kvkk:4,privacy:10,policy:8,other:5};
 const rows=valid.map(n=>{const t=JSON.stringify([n.title,n.summary]).toLowerCase(),pub=Date.parse(n.publishedAt),age=Number.isFinite(pub)&&Number.isFinite(newest)?Math.max(0,(newest-pub)/86400000):10;const impact=/(actively exploited|active exploitation|istismar edildi|aktif istismar|zero.day|sıfırıncı gün|critical|kritik)/i.test(t)?22:0;const incident=/(data breach|veri ihlali|ransomware|fidye|müşteri veri|customer data|critical infrastructure|kritik altyapı)/i.test(t)?8:0;return {n,score:(weights[n.category]??5)+impact+incident+Math.max(0,20-age*4),date:n.addedAt||n.publishedAt||''}}).sort((a,b)=>b.score-a.score||b.date.localeCompare(a.date)||a.n.id.localeCompare(b.n.id));
 const chosen=[],counts={};for(const r of rows){const k=r.n.category||'other';if((counts[k]||0)>=1)continue;chosen.push(r.n);counts[k]=1;if(chosen.length===5)break}for(const r of rows){if(chosen.length===5)break;if(chosen.includes(r.n)||(counts[r.n.category]||0)>=2)continue;chosen.push(r.n);counts[r.n.category]=(counts[r.n.category]||0)+1}for(const r of rows){if(chosen.length===5)break;if(!chosen.includes(r.n))chosen.push(r.n)}return chosen;
}
function heroCarousel(items){
 const label=lang==='tr'?'Öne çıkan haberler':'Top stories',previous=lang==='tr'?'Önceki':'Previous',next=lang==='tr'?'Sonraki':'Next',pause=lang==='tr'?'Duraklat':'Pause',play=lang==='tr'?'Oynat':'Play';
 return '<section class="hero-carousel" data-carousel role="region" aria-label="'+E(label)+'" data-play="'+E(play)+'" data-pause="'+E(pause)+'"><div class="carousel-kicker">'+E(label)+'</div><div class="carousel-stage">'+items.map((n,i)=>'<div class="featured hero-slide'+(img(n)?' has-image':'')+'" data-slide role="group" aria-label="'+(i+1)+' / '+items.length+'">'+(img(n)?'<img class="featured-media" src="'+E(img(n))+'" alt="'+E(imageAlt(n))+'" width="800" height="450" decoding="async">':'')+'<div class="feature-meta">'+meta(n)+'</div><h2><a href="'+href('yazi',n.id)+'">'+txt(n.title)+'</a></h2><p>'+txt(n.summary)+'</p><a class="cta" href="'+href('yazi',n.id)+'">'+E(tr('read'))+' →</a></div>').join('')+'</div><div class="carousel-controls"><button type="button" class="carousel-arrow" data-prev aria-label="'+E(previous)+'">‹</button><div class="carousel-dots">'+items.map((n,i)=>'<button type="button" data-dot="'+i+'" aria-label="'+E((i+1)+' / '+items.length+': '+L(n.title))+'"> '+(i+1)+' </button>').join('')+'</div><button type="button" class="carousel-arrow" data-next aria-label="'+E(next)+'">›</button><button type="button" class="carousel-pause" data-pause>'+E(pause)+'</button></div><span class="sr-only" aria-live="polite" data-carousel-status></span><noscript><ul>'+items.map(n=>'<li><a href="'+href('yazi',n.id)+'">'+txt(n.title)+'</a></li>').join('')+'</ul></noscript></section>';
}
function newsList(home=false){
 const entries=news;const previous=window.SiberNav?.getState();let cat=previous&&cats.includes(previous.cat)?previous.cat:'all',search=typeof previous?.search==='string'?previous.search:'',limit=Number.isInteger(previous?.limit)?Math.max(12,Math.min(previous.limit,1000)):12;
 const keys=['all',...cats.filter(c=>['it','ot','breach','kvkk'].includes(c)||entries.some(n=>matchesCategory(n,c)))];
 let head='';
 if(home){
 const top=news[0];
 const v=[...vulns].sort(dateCmp).slice(0,4);
 if(top){head='<h1 class="sr-only">SiberRadar · '+E(lang==='tr'?'Siber güvenlik haberleri':'Cybersecurity news')+'</h1><div class="home-hero">'+heroCarousel(selectImportant(news))+'<aside class="side-panel"><h2>'+E(tr('priority'))+'</h2><p>'+E(tr('priorityDesc'))+'</p>'+(v.length?v.map(mini).join(''):empty('noVulns'))+'<a class="text-link" href="/'+lang+'/vulnerabilities/">'+E(tr('viewAllVuln'))+' →</a></aside></div>'}
 }
 main.innerHTML=error()+head+(home?'<div class="heading"><h2>'+E(tr('latest'))+'</h2><a class="text-link" href="/'+lang+'/news/">'+E(tr('allNews'))+' →</a></div>':intro('newsKicker','news','newsIntro'))+'<input class="search" id="q" type="search" placeholder="'+E(tr('searchNews'))+'" aria-label="'+E(tr('searchNews'))+'"><div class="filter" id="news-filter">'+keys.map(c=>'<button type="button" class="pill" data-cat="'+c+'" aria-pressed="'+String(c===cat)+'">'+E(tr(c))+'</button>').join('')+'</div><div id="news-count" class="page-count"></div><div class="grid" id="news-grid"></div><div id="more"></div>';
 if(home)window.SiberCarousel?.mount(main);
 const list=()=>{
 window.SiberNav?.setState({cat,search,limit});
 const found=entries.filter(n=>matchesCategory(n,cat)&&allText(n.title,n.summary,n.body,n.category,n.sector,tr(category(n)),srcs(n.sources)).includes(tt(search)));
 el('news-count').innerHTML='<strong>'+found.length+'</strong> '+E(tr('count'));
 el('news-grid').innerHTML=found.slice(0,limit).map(card).join('')||empty(entries.length?'noResults':'noNews');
 el('more').innerHTML=found.length>limit?'<button class="pill load-more" id="load-more">'+E(tr('loadMore'))+' ↓</button>':'';
 if(el('load-more'))el('load-more').onclick=()=>{limit+=12;list()};
 };
 el('q').value=search;
 el('q').addEventListener('input',e=>{search=e.target.value.trim();limit=12;list()});
 el('news-filter').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;limit=12;el('news-filter').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));list()});
 list();if(previous)window.SiberNav?.restore();else if(location.hash==='#ara')el('q').focus();else window.SiberNav?.restore();
}
function vulnList(){
 let status='all',level='all',search='';
 main.innerHTML=error()+intro('vulnKicker','vulns','vulnIntro')+'<div class="stats" id="v-stats">'+statuses.map(s=>'<button type="button" class="stat" data-stat="'+s+'" aria-pressed="'+String(s==='all')+'"><strong>'+vulns.filter(v=>s==='all'||patch(v)===s).length+'</strong><small>'+E(tr(statusKey(s)))+'</small></button>').join('')+'</div><div class="filter-row"><input type="search" class="search" id="vq" aria-label="'+E(tr('searchVuln'))+'" placeholder="'+E(tr('searchVuln'))+'"><select id="severity" class="select" aria-label="'+E(tr('severity'))+'"><option value="all">'+E(tr('severity'))+': '+E(tr('all'))+'</option>'+severity.map(s=>'<option value="'+s+'">'+E(tr(s))+'</option>').join('')+'</select></div><div id="v-count" class="page-count"></div><div id="v-results"></div>';
 function list(){
 const filtered=vulns.filter(v=>(status==='all'||patch(v)===status)&&(level==='all'||sev(v)===level)&&allText(v.id,cveLabel(v),v.product,v.title,v.affected,v.summary).includes(tt(search)));
 el('v-count').innerHTML='<strong>'+filtered.length+'</strong> '+E(tr('count'));
 el('v-results').innerHTML=(status==='all'?statuses:[status]).map(s=>{const group=filtered.filter(v=>patch(v)===s);return '<section class="v-group"><h2>'+E(tr(statusKey(s)))+' · '+group.length+'</h2><p>'+E(tr(statusKey(s)+'Desc'))+'</p><div class="v-list">'+(group.length?group.map(row).join(''):empty('noVulns'))+'</div></section>'}).join('');
 }
 el('v-stats').onclick=e=>{let b=e.target.closest('[data-stat]');if(!b)return;status=status===b.dataset.stat?'all':b.dataset.stat;el('v-stats').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.stat===status)));list()};
 el('vq').oninput=e=>{search=e.target.value.trim();list()};
 el('severity').onchange=e=>{level=e.target.value;list()};list();
}
function newsDetail(n){
 if(!n){main.innerHTML='<a class="back" href="#haberler">'+E(tr('back'))+'</a>'+empty('missing');return}
 document.title=L(n.title)+' | SiberRadar';
 const paragraphs=Array.isArray(L(n.body))?L(n.body):[L(n.body)];
 main.innerHTML='<article class="article"><a class="back" href="#haberler">'+E(tr('back'))+'</a>'+meta(n)+'<h1>'+txt(n.title)+'</h1><div class="detail-date">'+E(tr('published'))+': '+E(dt(n.publishedAt))+' · '+E(tr('editor'))+'</div><p class="lead">'+txt(n.summary)+'</p>'+(img(n)?'<figure class="article-image"><img src="'+E(img(n))+'" alt="'+E(imageAlt(n))+'" width="800" height="450"><figcaption>'+E(lang==='tr'?'Temsili görsel · SiberRadar':'Editorial illustration · SiberRadar')+'</figcaption></figure>':'')+paragraphs.filter(Boolean).map(p=>'<p>'+E(p)+'</p>').join('')+srcBox(n)+'</article>';
}
function vulnDetail(v){
 if(!v){main.innerHTML='<a class="back" href="#zafiyetler">'+E(tr('back'))+'</a>'+empty('missing');return}
 document.title=cveLabel(v)+' | '+v.product+' | SiberRadar';
 const actions=Array.isArray(L(v.fix))?L(v.fix):[];
 main.innerHTML='<article class="article"><a class="back" href="#zafiyetler">'+E(tr('back'))+'</a><div class="detail-cve">'+E(cveLabel(v))+'</div><h1>'+E(v.product)+' · '+txt(v.title)+'</h1><div class="detail-meta">'+score(v)+'<span>'+E(tr(sev(v)))+'</span>'+flags(v)+'</div><div class="detail-date">'+E(tr('published'))+': '+E(dt(v.publishedAt))+' · '+E(tr('updated'))+': '+E(dt(v.updatedAt||v.publishedAt))+' '+added(v)+'</div><p class="lead">'+txt(v.summary)+'</p><div class="detail-box"><p>'+E(tr('exploit'))+': <strong>'+E(statusBool(v.exploited))+'</strong> · '+E(tr('kev'))+': <strong>'+E(statusBool(v.kev))+'</strong></p></div>'+textBox('affected',v.affected)+textBox('impact',v.impact)+textBox('detect',v.detection)+textBox('fixed',v.fixedVersions)+(actions.length?'<section class="detail-box"><h2>'+E(tr('steps'))+'</h2><ol>'+actions.map(x=>'<li>'+E(x)+'</li>').join('')+'</ol></section>':'')+textBox('verify',v.verification)+srcBox(v)+'</article>';
}
function about(){main.innerHTML='<article class="article"><div class="kicker">SIBERRADAR</div><h1>'+E(tr('about'))+'</h1><p class="lead">'+E(tr('aboutIntro'))+'</p><p>'+E(tr('aboutSub'))+'</p><div class="about-grid">'+[1,2,3].map(i=>'<article><h3>'+E(tr('about'+i))+'</h3><p>'+E(tr('about'+i+'d'))+'</p></article>').join('')+'</div><p>'+E(tr('aboutNote'))+'</p></article>'}
function decode(s){try{return decodeURIComponent(s)}catch{return ''}}
function render(){
 window.SiberNav?.setState(null);
 window.SiberCarousel?.destroy();
 let page=location.hash.slice(1);if(page==='content')page='';
 chrome(page);document.title='SiberRadar | '+tr(page==='zafiyetler'?'vulns':page==='haberler'||page==='ara'?'news':page==='hakkimda'?'about':'brand');
 if(!loaded){main.innerHTML='<p class="empty">'+E(tr('loading'))+'</p>';return}
 if(page==='hakkimda'){about();return}
 if(page.startsWith('yazi/')){newsDetail(news.find(n=>n.id===decode(page.slice(5))));return}
 if(page.startsWith('zafiyet/')){vulnDetail(vulns.find(v=>v.id===decode(page.slice(8))));return}
 if(page==='zafiyetler'){vulnList();return}
 newsList(page!=='haberler'&&page!=='ara');
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('siberradar-language',lang)}catch{}render()});
el('ara').onclick=()=>location.hash==='#ara'?el('q')?.focus():location.hash='ara';
window.addEventListener('hashchange',()=>{render();if(location.hash!=='#ara')window.scrollTo(0,0)});
el('skip').onclick=e=>{e.preventDefault();main.focus()};
async function fetchFeed(file){const response=await fetch(new URL('data/'+file,base),{cache:'no-cache'});if(!response.ok)throw new Error('Feed not available');const data=await response.json();if(!Array.isArray(data))throw new Error('Invalid feed');return unique(data)}
render();Promise.allSettled([fetchFeed('news.json'),fetchFeed('vulnerabilities.json')]).then(([n,v])=>{news=n.status==='fulfilled'?n.value:[];vulns=v.status==='fulfilled'?v.value.filter(x=>statuses.includes(x.patchStatus)):[];failed=n.status!=='fulfilled'||v.status!=='fulfilled';loaded=true;render()});
})();
