import "./Products.css";

const WHATSAPP_NO = "905356443058";

function Products() {
  const urunler = [
    { id: 1, isim: "Kaliteli Tohumlar", ikon: "🌾", aciklama: "Yüksek çimlenme oranına sahip, verimli ve sertifikalı tohum çeşitleri." },
    { id: 2, isim: "Organik & Kimyasal Gübreler", ikon: "🌿", aciklama: "Toprağınızın besin değerini ve ürün verimliliğini artıracak gübre seçenekleri." },
    { id: 3, isim: "Zirai İlaçlar", ikon: "🛡️", aciklama: "Bitkilerinizi hastalıklardan ve zararlılardan koruyacak güvenli çözümler." },
    { id: 4, isim: "Fide", ikon: "🌱", aciklama: "Mevsimlik çeşitli sebze fidesi ve meyve fidanı seçenekleri." },
  ];

  return (
    <section className="premium-products" id="products">
      <div className="products-heading-area">
        {/* Başlık hem menüdeki "Ürün Gruplarımız" ile uyumlu hem de anahtar kelime içeriyor */}
        <h2>Ürün Gruplarımız</h2>
        <div className="heading-divider" aria-hidden="true">♡</div>
      </div>

      <div className="premium-grid">
        {urunler.map((urun) => {
          const mesaj = encodeURIComponent(`Merhaba, ${urun.isim} hakkında bilgi almak istiyorum.`);
          return (
            <article key={urun.id} className="premium-card">
              <div className="card-image-placeholder" aria-hidden="true">
                <span className="card-huge-icon">{urun.ikon}</span>
              </div>

              <div className="card-info">
                <h3>{urun.isim}</h3>
                <p className="card-desc">{urun.aciklama}</p>
                <p className="card-subtext">Bilgi ve Sipariş İçin</p>

                <a
                  href={`https://wa.me/${WHATSAPP_NO}?text=${mesaj}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-wa-btn"
                  aria-label={`${urun.isim} hakkında WhatsApp ile sor`}
                >
                  <span aria-hidden="true">💬</span> WhatsApp ile Sor
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Products;
