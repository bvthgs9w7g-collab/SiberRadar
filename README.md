# SiberRadar

Önizlemek için public/index.html dosyasını tarayıcıda açın. Bağımlılık ve derleme yoktur.

## Yayın
1. ZIP'i açın. README.md ile public klasörünü aynı düzeyde GitHub deponuza yükleyin.
2. Cloudflare panelinde Workers & Pages üzerinden Pages projesi oluşturup GitHub deponuzu bağlayın.
3. Üretim dalını seçin (genellikle main). Framework seçimi None, build komutu boş, çıktı dizini public olsun. Kaydedip dağıtın.
4. pages.dev adresini kontrol edin. Kendi alan adınızı Custom domains bölümünden ekleyin.

## Düzenleme
public/haberler.js içindeki yazar değerini değiştirin. İlk { ... } kaydını virgülüyle birlikte listenin başına kopyalayın. id benzersiz olmalı (örneğin yeni-haber-1). Tarihi elle girin. metin içinde paragraf için \n kullanın. Kaynağı https:// ile yazın. resim sayısı public/img içindeki WebP dosyasının adıdır. Yeni görsel için örneğin 4.webp ekleyip 4 yazın. İlk kayıt manşettir. Son Haberler bölümünde diğerleri gösterilir. En az bir kayıt bırakın.

Örnek arşiv haberlerini yayından önce gözden geçirin. Hakkımda metni app.js içindedir. Marka değişikliği için index.html, app.js ve haberler.js dosyalarında SiberRadar adını ve logodaki Siber<span>Radar</span> metnini düzenleyin. GitHub üretim dalına kaydedilen değişiklikler Pages bağlantısından sonra otomatik yayınlanır.
