const yazar = "SiberRadar Editör"
// En yeni haberi listenin başına ekleyin.
const haberler = [
{
 id:"verizon-2025", kategori:"Veri İhlalleri", tarih:"23 Nisan 2025", resim:0,
 baslik:"Veri ihlallerinde üçüncü tarafların payı ikiye katlandı",
 ozet:"Verizon’un 2025 raporuna göre her üç veri ihlalinden birinde tedarikçilerin veya iş ortaklarının rolü var.",
 metin:"Verizon, 2025 Veri İhlali Araştırmaları Raporu için 22 binden fazla güvenlik olayını inceledi. Bunlardan 12.195’i doğrulanmış veri ihlaliydi. Üçüncü tarafların dahil olduğu ihlallerin oranı önceki rapordaki yüzde 15 seviyesinden yüzde 30’a çıktı.\nBu oran, tedarikçilerin her olayda saldırıyı başlattığı anlamına gelmiyor. Bir iş ortağının erişim yetkileri ya da kullanılan bir yazılım bileşeni de ihlal zincirinin parçası olabiliyor.\nKurumlar incelemeye dış hizmet sağlayıcılarının hangi sistemlere erişebildiğini listeleyerek başlayabilir. Sözleşmesi biten firmaların hesapları ve artık kullanılmayan entegrasyonlar öncelikli kontrol noktaları.",
 kaynak:"https://www.verizon.com/business/resources/reports/dbir/"
},
{
 id:"windows-ntfs", kategori:"Zafiyetler", tarih:"11 Mart 2025", resim:1,
 baslik:"Microsoft, aktif saldırılarda kullanılan NTFS açığını kapattı",
 ozet:"Windows güncellemesi, CVE-2025-24993 olarak izlenen dosya sistemi açığını gideriyor.",
 metin:"Microsoft’un güvenlik bültenine göre NTFS sürücüsündeki bellek hatası, saldırganın etkilenen sistemde kod çalıştırmasına yol açabiliyor. Şirket, açığın saldırılarda kullanıldığını doğruladı.\nRisk, kullanıcının özel olarak hazırlanmış sanal disk dosyasını sisteme bağlamasıyla ortaya çıkıyor. Windows Update üzerinden güncellemelerin tamamlandığını kontrol edin ve kaynağı belirsiz disk görüntülerini açmayın.",
 kaynak:"https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-24993"
},
{
 id:"gecis-anahtari", kategori:"Gizlilik", tarih:"2 Mayıs 2024", resim:2,
 baslik:"Google’da geçiş anahtarları 1 milyar kullanımı aştı",
 ozet:"Google, 400 milyondan fazla hesabın geçiş anahtarı kullandığını açıkladı.",
 metin:"Dünya Parola Günü’nde paylaşılan veriler, bir milyar farklı kişiyi değil, geçiş anahtarıyla yapılan kimlik doğrulama işlemlerini sayıyor. Aynı kişi birden çok kez giriş yapabiliyor.\nGeçiş anahtarı kullanırken telefonun ekran kilidi, parmak izi veya yüz tanıma özelliğiyle işlemi onaylayabilirsiniz. Biyometrik veri cihazda kalır. Siteye yalnızca oturum açma isteğinin doğrulandığını gösteren dijital imza iletilir.",
 kaynak:"https://blog.google/technology/safety-security/google-passkeys-update-april-2024/"
},
{
 id:"lockbit", kategori:"Tehditler", tarih:"20 Şubat 2024", resim:3,
 baslik:"LockBit fidye yazılımı ağına uluslararası operasyon",
 ozet:"On ülkeden ekiplerin katıldığı operasyonda LockBit altyapısının kontrolü ele geçirildi.",
 metin:"Europol, İngiltere Ulusal Suç Ajansı öncülüğünde yürütülen operasyonda 34 sunucunun devre dışı bırakıldığını duyurdu. Polonya ve Ukrayna’da iki kişi gözaltına alındı.\nOperasyon kapsamında ele geçirilen şifre çözme anahtarları bazı mağdurların dosyalarına yeniden erişmesine yardımcı olabilir. Kurtarma aracı arayanlar Europol’ün desteklediği No More Ransom projesinden uygun aracı kontrol edebilir.",
 kaynak:"https://www.europol.europa.eu/media-press/newsroom/news/law-enforcement-disrupt-worlds-biggest-ransomware-operation"
}
]
