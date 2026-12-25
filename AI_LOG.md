# AI Kullanım Günlüğü

## Kayıt 1
- Tarih: 23.10.2026
- Araç: Gemini
- Sorduğum: GitHub'da repo nasıl açılır, README.md ve AI_LOG.md dosyaları nedir ve içine ne yazılır?
- Cevap: Repo oluşturma adımları, dosyaların ne işe yaradığı ve örnek şablonlar anlatıldı.
- Nasıl kullandım: Anlatılan adımlara göre depoyu ve dosyaları kendim oluşturdum. Şablonları ödevime göre düzenledim.
-
## Kayıt 2
- Önce VS Code kurulum ekranındaki ek seçenekleri sordum Gemini kullanım kolaylığı ve pratiklik açısından tüm kutucukları işaretleyip ilerlememi tavsiye etti.
- Ardından karşıma çıkan GitHub Copilot CLI adımında ne yapmam gerektiğini danıştım Copilot aboneliğim varsa ilk seçeneği seçip indirmemi yoksa komut satırına eklemeyen seçeneği işaretleyip geçebileceğimi söyledi
- Son olarak HTML kodumda script etiketini doğru yere koyup koymadığımı kontrol ettirdim Kodumu inceleyip etiketi </body> kapanışının hemen önüne ekleyerek tamamen doğru yere koyduğumu onayladı Ayrıca dosyayı kaydetmeyi (Ctrl + S) unutmamam ve iki dosyanın aynı klasörde olması gerektiği konusunda beni uyardı
- Kodların bazılarının nasıl kullanıldıgını sordum ve bana kodları acıkladı bikaç hatamı düzeltmemde yardımcı oldu.

## Kayıt 3
-visual studiodan siteme nasıl fotograf eklerim
cevabı:Visual Studio veya Visual Studio Code üzerinden web sitenize fotoğraf eklemek için resmi proje klasörüne koyup HTML'deki <img> etiketiyle bağlamanız gerekir. En yaygın kullanım Visual Studio Code (statik HTML/CSS/JS projeleri) ve Visual Studio (ASP.NET / C# / Web projeleri) için adımlar aşağıdadır.1.Fotoğrafı Proje Klasörüne Kopyalayın:Ön hazırlık.Bilgisayarınızdaki fotoğrafı (örneğin profil.jpg) projenizin ana klasörü içinde images veya img adlı bir klasör oluşturup içine taşıyın. Dosya adında Türkçe karakter veya boşluk kullanmamak yol hatalarını azaltır.Verification: Dosya gezgininde veya sol taraftaki Explorer / Solution Explorer panelinde img/profil.jpg dosyasını görürsünüz.2.HTML Dosyasına img Etiketi Ekleyin:Kod düzenleme.Fotoğrafın görünmesini istediğiniz .html (veya .cshtml / .aspx) dosyasını açın ve uygun yere <img src="..." alt="..."> etiketini yazın.Verification: src yolunun klasör adıyla birebir eşleştiğini ve alt açıklamasının dolu olduğunu kontrol edin.3.Tarayıcıda Görüntüleyin ve Kontrol Edin:Doğrulama.Dosyayı kaydedin (Ctrl + S) ve sitenizi tarayıcıda açın (VS Code'da Live Server eklentisi veya Visual Studio'da IIS Express / Run ile).Verification: Fotoğraf sayfada bozuk ikon olmadan net şekilde görünür; görünmezse tarayıcıda sağ tıklayıp İncele (Inspect) > Console / Network sekmesinden 404 Not Found hatası olup olmadığına bakın.Örnek HTML KoduHTML<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Sitem</title>
</head>
<body>
  <img src="img/profil.jpg" alt="Profil fotoğrafı" width="300">
</body>
</html>
Sık Karşılaşılan Hatalar ve ÇözümleriFotoğraf görünmüyor (bozuk resim simgesi çıkıyor): Yol hatalıdır. HTML dosyanız bir alt klasördeyse (örneğin pages/hakkimda.html), ana dizindeki resme ../img/profil.jpg şeklinde ulaşın.Visual Studio (.NET) projesinde yayınlandıktan sonra çıkmıyor: Solution Explorer'da görsele sağ tıklayıp Properties (Özellikler) bölümünden Build Action ayarını Content ve Copy to Output Directory ayarını Copy if newer yapın.Büyük/küçük harf uyuşmazlığı: Windows'ta çalışıp Linux sunucuya yüklendiğinde Img/Profil.JPG ile img/profil.jpg farklı sayılır; dosya ve klasör adlarını küçük harf tutun.

admin panel nasıl eklerim siteme
cevabı:Sitenize admin panel eklemek, yalnızca görsel bir sayfa tasarlamaktan öte; kimlik doğrulama (giriş/şifre), yetki kontrolü (admin mi, normal kullanıcı mı?) ve veritabanı/API işlemleri (ekleme, düzenleme, silme) kurmak anlamına gelir. Saf HTML/CSS ile tek başına güvenli bir admin panel yapılamaz; arka uç (backend) veya hazır bir yönetim/CMS yapısı gerekir.

Sitenizin yapısına göre izleyebileceğiniz 3 temel yaklaşım şunlardır:

1. Hazır CMS veya Hazır Admin Şablonu + Backend Kullanmak
Hızlı bir çözüm istiyorsanız ve sıfırdan kod yazmak zorunda değilseniz:

İçerik odaklı siteler: WordPress, Strapi veya Directus gibi sistemler hazır yönetim paneli ve kullanıcı yetkileriyle gelir.

Özel projeler: React, Vue, Next.js veya .NET / Node.js / PHP siteniz varsa; Refine, AdminJS, Filament (Laravel) veya hazır Tailwind / Bootstrap admin dashboard arayüzlerini arka uç API'nize bağlayabilirsiniz.

2. Kendi Admin Panelinizi Kodlamak (Temel Mimari)
Özel bir web uygulaması geliştiriyorsanız paneli ayrı bir rota veya alt alan adı altında (örneğin /admin veya admin.siteadi.com) kurgulayın:

Giriş ve Oturum Yönetimi: Kullanıcı adı/e-posta ve şifre (veritabanında bcrypt veya Argon2 ile hashlenmiş) doğrulaması ekleyin. Oturumları güvenli HTTP-only cookie veya JWT/session yapısıyla yönetin.

Rol Tabanlı Yetkilendirme (RBAC): Kullanıcı kaydında role: "admin" gibi bir alan tutun. Her admin sayfasında ve API isteğinde kullanıcının oturumunun açık olduğunu ve rolünün admin olduğunu sunucu tarafında kontrol edin.

CRUD İşlemleri: Panel içinden veritabanındaki kayıtları listeleme (Read), yeni kayıt ekleme (Create), güncelleme (Update) ve silme (Delete) ekranlarını oluşturun.

Güvenlik Önlemleri: Admin rotalarını arama motorlarından (noindex), yetkisiz istekleri sunucuda 401/403 ile engelleyin; CSRF, XSS ve SQL enjeksiyonu korumalarını aktif tutun.

3. Basit Bir Örnek: Korumalı Admin Rotası Mantığı
Arayüzde menüyü gizlemek güvenlik sağlamaz; asıl koruma sunucuda veya rota korumasında olmalıdır:

JavaScript
// Örnek mantık: İstek yapan kullanıcı admin değilse erişimi reddet
function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.redirect("/login");
  }
  if (req.user.role !== "admin") {
    return res.status(403).send("Bu alana yetkiniz yok.");
  }
  next();
}

// Yalnızca adminlerin erişebileceği panel rotası
app.get("/admin", requireAdmin, (req, res) => {
  res.render("admin-dashboard");
});
