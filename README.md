# SiberRadar | Cybersecurity Intelligence
Türkçe / English, bağımlılıksız, iki dilli siber güvenlik haberleri ve zafiyet rehberi.

## Yayın / Deployment
Cloudflare Pages: üretim dalı `main`, framework None, build komutu boş, çıktı dizini `public`. Kök dizinle mevcut dağıtım da desteklenir; kök index.html, public altındaki tek uygulamayı kullanır. Statik sunucu üzerinden önizleyin (dosya:// üzerinden JSON fetch desteklenmeyebilir).
Örn. `python -m http.server 8080 --directory public`.

## Güncelleme / Editorial data
Sadece `public/data/news.json` ve `public/data/vulnerabilities.json` düzenlenir. İkisi de geçerli JSON dizisidir. Kimlikler benzersiz olmalıdır; haberleri kaynak ve kimlik üzerinden tekilleştirin, değişen CVE kayıtlarını güncelleyin. Eski haber/zafiyetleri izinsiz silmeyin. Her metin Türkçe ve İngilizce, özgün ve açık kaynaklarla doğrulanmış olmalıdır. Yeni haberin yayın tarihi kaynağın tarihidir; teyitsiz skoru veya yama durumunu uydurmayın.

News: {id,publishedAt,category,title:{tr,en},summary:{tr,en},body:{tr:[paragraphs],en:[paragraphs]},sources:[{name,url}],image?:number}
category: vulnerability | threat | breach | privacy | policy | research | other.
Vulnerability: {id,publishedAt,updatedAt,severity,cvss,kev,exploited,patchStatus,product,title:{tr,en},affected:{tr,en},summary:{tr,en},impact:{tr,en},fixedVersions:{tr,en},fix:{tr:[steps],en:[steps]},verification:{tr,en},detection?:{tr,en},sources:[{name,url}]}.
severity: critical | high | medium | low | unknown. cvss: number or null. kev/exploited: true | false | null (not confirmed). patchStatus: patched | awaiting | unavailable | unknown. Use ISO UTC dates; date-only source can use midnight UTC. Links must be HTTPS. Never publish private information or exploitation instructions.
