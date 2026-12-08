import "./Contact.css";
import { useState } from "react";

const WHATSAPP_NO = "905356443058";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    const text =
      `🌱 *Kardeşler Tarım - İletişim Formu*\n\n` +
      `👤 *Ad Soyad:* ${formData.name}\n` +
      `📞 *Telefon:* ${formData.phone}\n` +
      `💬 *Mesajınız ve ihtiyacınız olan ürün:* ${formData.message}`;

    // encodeURIComponent: "&", "#" gibi karakterler mesajı bozmasın
    const whatsappUrl = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Bizimle İletişime Geçin</h2>

        {/* aria-label: placeholder görünmez olunca da alanın ne olduğu bilinsin (erişilebilirlik) */}
        <form onSubmit={handleWhatsAppSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Adınız Soyadınız"
            aria-label="Adınız Soyadınız"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Telefon Numaranız"
            aria-label="Telefon Numaranız"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Mesajınız ve İhtiyacınız Olan Ürün"
            aria-label="Mesajınız ve ihtiyacınız olan ürün"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="contact-submit-btn">
            WhatsApp ile Gönder ➔
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
