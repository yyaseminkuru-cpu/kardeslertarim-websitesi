# Kardeşler Tarım — SEO Notları

Bu dosya siteye yapılan SEO çalışmasını ve **neden** yapıldığını anlatır.

## SEO'nun 3 ayağı

| Ayak | Soru | Bu sitede |
|---|---|---|
| **Teknik SEO** | Google sayfayı okuyabiliyor mu? | Prerender, robots.txt, sitemap, canonical |
| **Sayfa içi SEO** | Okuduğunda ne anlatıldığını anlıyor mu? | Title, description, başlıklar, yerel kelimeler, yapılandırılmış veri |
| **Sayfa dışı SEO** | Başkaları bu siteye güveniyor mu? | Google İşletme Profili, linkler, yorumlar (aşağıda: yapılacaklar) |

---

## 1. En büyük sorun: Sayfa boştu (prerender)

React (Vite) uygulamasında sunucudan gelen HTML şuydu:

```html
<div id="root"></div>
```

İçerik tarayıcıda JavaScript ile sonradan çiziliyordu. Google JS'i çalıştırabilir ama
geç ve her zaman değil; Bing, WhatsApp/Facebook önizlemeleri ve çoğu bot hiç çalıştırmaz.
Yani bu botlar için sitede **hiçbir yazı yoktu**.

**Çözüm:** `npm run build` artık üç adım çalıştırıyor:

1. `vite build` → normal site derlemesi
2. `vite build --ssr src/entry-server.jsx` → uygulamanın sunucuda çalışabilen hâli
3. `node scripts/prerender.mjs` → React'i HTML'e çevirip `dist/index.html` içindeki
   `<!--app-html-->` işaretinin yerine yazar

Tarayıcıda `main.jsx` hazır HTML'i görürse `hydrateRoot` ile onu canlandırır (form vb. çalışır).

> Kontrol: Canlı sitede sağ tık → **Sayfa kaynağını görüntüle**. Ürün ve hizmet yazılarını
> görüyorsan prerender çalışıyor. (Geliştirici araçlarındaki "Elements" sekmesi değil, kaynak!)

## 2. `index.html` — meta etiketleri

- **`<title>`** — Google'daki mavi başlık. ~60 karakter, önemli kelimeler başta:
  `Kardeşler Tarım | Erdemli Zirai İlaç, Gübre, Tohum ve Fide`
- **`meta description`** — Başlığın altındaki açıklama. Sıralamayı doğrudan etkilemez ama
  tıklanma oranını etkiler. ~150 karakter.
- **`canonical`** — Sayfanın tek "resmi" adresi. Özel alan adı alınırsa güncellenmeli.
- **`viewport`** — Eskiden `user-scalable=no` vardı (yakınlaştırmayı engelliyordu).
  Erişilebilirlik hatasıdır, kaldırıldı.
- **Open Graph / Twitter** — Link WhatsApp'ta paylaşılınca çıkan kart (`og-image.png`, 1200×630).
- **Favicon'lar** — Vite'ın varsayılan mor şimşek ikonu yerine logodan üretilen ikonlar.

## 3. Yapılandırılmış veri (JSON-LD)

`index.html` içindeki `application/ld+json` bloğu, işletmeyi Google'a **makine dilinde**
anlatır: tür (`Store`), ad, adres, telefon, kuruluş yılı, kurucu, ürün/hizmet listesi.
Google bu sayede işletmeyi yerel aramalarda ve bilgi kartlarında daha iyi eşleştirir.

> Test: https://search.google.com/test/rich-results ve https://validator.schema.org

## 4. Sayfa içi düzenlemeler

- **Yerel kelimeler:** Metinde "Anadolu" vardı ama **Erdemli / Mersin** yoktu. İnsanlar
  "erdemli zirai ilaç", "mersin gübre bayi" diye arar. Hero, Hakkımızda ve title'a eklendi.
- **Başlık hiyerarşisi:** Tek `h1` (slogan), her bölüm `h2`, kartlar `h3`.
  "Güvenle Sunulanlar" → **"Ürün Gruplarımız"** (menüyle aynı ve aranan bir ifade).
  Footer'daki `h4` (önünde h3 olmadan) → `h2`.
- **Semantik etiketler:** `<header>`, `<main>`, `<article>`, `<address>`.
- **Görsel:** `2.png` → `kardesler-tarim-logo.png`, açıklayıcı `alt`, `width/height`
  (yüklenirken sayfa kaymasın), `loading="lazy"`.
- **Tutarlılık:** "20 yıldır" yazıyordu ama kuruluş 2002 → "2002'den beri" / "20+ yıl".
- **NAP tutarlılığı** (Name–Address–Phone): Ad, adres, telefon sitede, JSON-LD'de ve
  Google İşletme Profili'nde **birebir aynı** olmalı.
- **Tıklanabilir iletişim:** `tel:` ve `mailto:` linkleri, adres Google Haritalar'a gidiyor.
- **Erişilebilirlik:** Form alanlarına `aria-label`, süs emojilere `aria-hidden`.
- **WhatsApp:** Ürün butonları ürün adıyla hazır mesaj açıyor; form mesajı
  `encodeURIComponent` ile kodlanıyor ("&" gibi karakterler artık mesajı bozmuyor).

## 5. `public/` klasörüne eklenenler

- `robots.txt` — Botlara "taranabilir" der ve sitemap'in yerini gösterir.
- `sitemap.xml` — Sitedeki sayfaların listesi. Yeni sayfa eklenirse buraya da eklenmeli.
- `site.webmanifest` — Telefonda "Ana ekrana ekle" için ad, renk, ikon.

---

## Yapılacaklar (kod dışı, en az kod kadar önemli)

1. **Google Search Console** (https://search.google.com/search-console)
   - "URL ön eki" ile `https://kardesler-tarim.vercel.app/` ekle.
   - Doğrulama için "HTML etiketi" yöntemi: verilen `<meta name="google-site-verification" ...>`
     satırını `index.html` `<head>` içine ekleyip deploy et.
   - **Site haritaları** → `sitemap.xml` gönder.
   - **URL denetimi** → ana sayfa → "Dizine eklenmesini iste".
2. **Google İşletme Profili** (https://business.google.com) — Yerel işletme için en etkili adım.
   Haritalarda ve "yakınımdaki zirai ilaç" aramalarında çıkmayı sağlar. Kategori, çalışma saatleri,
   fotoğraflar ve web sitesi linki eklenmeli; müşterilerden yorum istenmeli.
3. **Bing Webmaster Tools** — Search Console'dan tek tıkla içe aktarılabilir.
4. **Özel alan adı** (ör. `kardeslertarim.com.tr`) — `vercel.app` alt alan adı çalışır ama
   kendi alan adı güven verir. Alınırsa: `canonical`, `og:url`, `og:image`, JSON-LD
   içindeki adresler, `robots.txt` ve `sitemap.xml` güncellenmeli.
5. **Ölçüm:** Chrome → Geliştirici Araçları → **Lighthouse** → "SEO" ve "Accessibility" puanları.
6. **İçerik:** Uzun vadede en çok trafik getiren şey içerik. Örn. "Domates fidesi ne zaman dikilir",
   "Narenciye gübreleme takvimi" gibi sayfalar (bunun için çok sayfalı yapı gerekir).
7. JSON-LD'ye bilinirse eklenebilir: çalışma saatleri (`openingHoursSpecification`),
   koordinatlar (`geo`), sosyal medya hesapları (`sameAs`).
