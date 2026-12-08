import "./Footer.css";

const ADRES = "Tabureli Mahallesi, Bozalan Sokak, No: 30/1A, Erdemli / Mersin";
const HARITA_LINKI = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Kardeşler Tarım, " + ADRES)}`;

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>© 2026 Kardeşler Tarım. Tüm Hakları Saklıdır.</p>
          <p className="footer-credit">Sevgiyle Tasarlanmıştır ❤️</p>
        </div>

        {/* <address>: iletişim bilgisi olduğunu arama motorlarına anlatan etiket.
            Bilgiler index.html'deki yapılandırılmış veriyle birebir aynı olmalı (NAP tutarlılığı). */}
        <address className="footer-right">
          <h2 className="footer-heading">İletişim Bilgilerimiz</h2>
          <p>
            <span aria-hidden="true">📍</span> <strong>Adres:</strong>{" "}
            <a href={HARITA_LINKI} target="_blank" rel="noopener noreferrer">
              Tabureli Mahallesi, Bozalan Sokak, No: 30/1A, ERDEMLİ / MERSİN
            </a>
          </p>
          <p>
            <span aria-hidden="true">📞</span> <strong>Telefon:</strong>{" "}
            <a href="tel:+905356443058">+90 (535) 644 30 58</a>
          </p>
          <p>
            <span aria-hidden="true">✉️</span> <strong>E-Posta:</strong>{" "}
            <a href="mailto:mehmetkuru-1980@hotmail.com">mehmetkuru-1980@hotmail.com</a>
          </p>
        </address>
      </div>
    </footer>
  );
}

export default Footer;
