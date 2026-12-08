import "./Navbar.css";

function Navbar() {
  return (
    <header>
      <nav className="navbar-container" aria-label="Ana menü">
        <a href="#hero" className="nav-logo" aria-label="Kardeşler Tarım - Ana Sayfa">
          <span className="logo-main">KARDEŞLER TARIM</span>
          <span className="logo-sub">TOPRAK VE BEREKET</span>
        </a>

        <div className="nav-links">
          <a href="#hero" className="nav-btn">Ana Sayfa</a>
          <a href="#about" className="nav-btn">Hakkımızda</a>
          <a href="#products" className="nav-btn">Ürün Gruplarımız</a>
          <a href="#services" className="nav-btn">Hizmetlerimiz</a>
          <a href="#contact" className="nav-btn-whatsapp">
            <span aria-hidden="true">💬</span> İletişim
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
