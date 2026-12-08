import "./Hero.css";

function Hero() {
  return (
    <section className="hero-premium" id="hero">
      <div className="hero-blur-effect"></div>
      <div className="hero-content">
        <p className="hero-subtitle">Erdemli / Mersin · 2002'den Beri Sevgi ve Tecrübeyle...</p>
        <h1 className="hero-title">Toprağın Bereketini<br />Geleceğe Taşıyoruz</h1>
        <p className="hero-description">
          Mersin Erdemli'de 2002'den bu yana aynı dürüstlük ve özenle; tohum, gübre,
          zirai ilaç ve fide ihtiyaçlarında üreticilerimizin en kaliteli tarım çözümleriyle yanındayız.
        </p>
        <a href="#about" className="hero-about-btn">
          Hakkımızda ➔
        </a>
      </div>

      <div className="info-ribbon">
        <div className="ribbon-item"><span aria-hidden="true">🌾</span> <span>20+ Yıllık Tecrübe</span></div>
        <div className="ribbon-item"><span aria-hidden="true">🌱</span> <span>Sertifikalı Ürünler</span></div>
        <div className="ribbon-item"><span aria-hidden="true">🤝</span> <span>Güvenilir Çözümler</span></div>
      </div>
    </section>
  );
}

export default Hero;
