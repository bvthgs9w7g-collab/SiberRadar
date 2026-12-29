# SiberRadar | Cybersecurity Intelligence
Türkçe / English, bağımlılıksız, iki dilli siber güvenlik haberleri ve zafiyet rehberi.

## Yayın / Deployment
Cloudflare Pages: üretim dalı `main`, framework None, build komutu boş, çıktı dizini `public`. Kök dizinle mevcut dağıtım da desteklenir; kök index.html, public altındaki tek uygulamayı kullanır. Statik sunucu üzerinden önizleyin (dosya:// üzerinden JSON fetch desteklenmeyebilir).
Örn. `python -m http.server 8080 --directory public`.

## Güncelleme / Editorial data
Sadece `public/data/news.json` ve `public/data/vulnerabilities.json` düzenlenir. İkisi de geçerli JSON dizisidir. Kimlikler benzersiz olmalıdır; haberleri kaynak ve kimlik üzerinden tekilleştirin, değişen CVE kayıtlarını güncelleyin. Eski haber/zafiyetleri izinsiz silmeyin. Her metin Türkçe ve İngilizce, özgün ve açık kaynaklarla doğrulanmış olmalıdır. Yeni haberin yayın tarihi kaynağın tarihidir; teyitsiz skoru veya yama durumunu uydurmayın.

News: {id,publishedAt,category,sector?,title:{tr,en},summary:{tr,en},body:{tr:[paragraphs],en:[paragraphs]},sources:[{name,url}],image?:number}
category: it | ot | breach | kvkk | vulnerability | threat | privacy | policy | research | other.
Optional sector: it | ot (only when source confirms the affected system domain). An IT data breach can have category breach and sector it. Use kvkk only for official kvkk.gov.tr search result title/date/link; never open the article directly or infer counts, attack details or scope from search snippets. OT covers actual industrial control, physical process, facility automation systems or confirmed product-specific advisories—not an ordinary IT outage at a utility. 
Vulnerability: {id,publishedAt,updatedAt,severity,cvss,kev,exploited,patchStatus,product,title:{tr,en},affected:{tr,en},summary:{tr,en},impact:{tr,en},fixedVersions:{tr,en},fix:{tr:[steps],en:[steps]},verification:{tr,en},detection?:{tr,en},sources:[{name,url}]}.
severity: critical | high | medium | low | unknown. cvss: number or null. kev/exploited: true | false | null (not confirmed). patchStatus: patched | awaiting | unavailable | unknown. Use ISO UTC dates; date-only source can use midnight UTC. Links must be HTTPS. Never publish private information or exploitation instructions.

## Technical SEO and generated pages
Canonical production URL: https://siberradar.pages.dev/
Localized HTML pages: /tr/news/, /en/news/, /tr/vulnerabilities/, /en/vulnerabilities/, with lower-case content IDs as subdirectories. Duplicate product-specific CVEs use distinct id values and optional cve for display. Vulnerabilities are listed and indexed only when patchStatus is patched or awaiting. The root homepage remains the interactive Turkish landing page; /en/ is the stable English edition.
`scripts/seo-generator.js` exports a deterministic `buildSeo(news, vulnerabilities)` function that returns a path-to-UTF-8-content map, including root/public copies, sitemap, robots and a generated-file manifest, without network or filesystem calls. Run `node scripts/generate-seo.cjs` after changing feed data, then commit changed feeds and generated pages together. In a hosted automation, call the reviewed generator by pinned Git blob SHA and use the Git data tree API in batches; compare the previously generated manifest to remove obsolete detail pages, never remove other files, and update main only after all changes have been committed against its current head. The sitemap lists canonical URLs only and all pages have reciprocal language annotations. No search ranking guarantee is made.

`addedAt` (optional ISO UTC): the timestamp at which a record was first added to SiberRadar, not the source publication date. Preserve on updates; backfill from verified repository history only. Both languages display Europe/Istanbul (UTC+3) addition dates/times, and newest additions sort first with source date fallback where no addition time exists.

## Editorial photography
The original representative photographs live in `img/photo/` and `public/img/photo/` (27 optimized local WebP images). `photoName(record)` in the static generator and browser app chooses a matching image by verified story identifiers, subject keywords and a stable hash; future articles reuse these assets without new image generation. The generator still emits local illustrative SVGs as a safe fallback. Images are illustrative, not photographs of the reported incident or branded representations. Explicit product labels are editorial text, not logos.
