function App() {
  return (
    <div lang="tr"> {/* Sayfa dilini belirtmek erişilebilirlik için kritiktir [cite: 628, 678] */}
      <a href="#main-content" className="skip-link">Ana içeriğe atla</a>
      <header>
        <nav aria-label="Ana navigasyon"> {/* Navigasyonu etiketledik [cite: 316, 317] */}
          <ul>
            <li><a href="#hakkimda">Hakkimda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">Iletisim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content"> {/* Sayfada sadece bir tane main olmalı [cite: 83, 153] */}
        <h1>Osman Kerim Ogutcu - Kişisel Portfolyo</h1>
        <section id="hakkimda">
  <h2>Hakkimda</h2>
  
  {/* Yeni kapsayıcı: Flexbox ile yönetmek için */}
  <div className="about-content">
    <figure>
      <img src="/profil.jpg" alt="Osman Kerim Ögütçü profil fotoğrafı" />
      <figcaption>Geliştirici: Osman Kerim Ögütçü</figcaption>
    </figure>
    
    <div className="text-content">
      <p>Merhaba! Ben modern web teknolojileriyle ilgilenen bir geliştiriciyim. React, Node.js ve responsive tasarım konularında kendimi geliştiriyorum.</p>
      {/* İstersen buraya 'Yeteneklerim' listesi de ekleyebilirsin */}
    </div>
  </div>
</section>

        <section id="projeler">
  <h2>Projelerim</h2>
  
  {/* Grid Kapsayıcısı: Tüm kartları tutar */}
  <div className="project-grid">
    
    {/* 1. Proje Kartı */}
    <article className="project-card">
      <h3>Proje 1</h3>
      <p>React ve CSS Grid kullanarak geliştirdiğim modern web arayüzü.</p>
    </article>

    {/* 2. Proje Kartı */}
    <article className="project-card">
      <h3>Proje 2</h3>
      <p>Mobil uyumlu ve erişilebilir form tasarım örneği.</p>
    </article>

    {/* 3. Proje Kartı */}
    <article className="project-card">
      <h3>Proje 3</h3>
      <p>API entegrasyonu içeren dinamik veri uygulaması.</p>
    </article>

  </div>
</section>

        <section id="iletisim">
          <h2>Iletisim</h2>
          <div className="form-group">
  <label htmlFor="subject">Konu: </label>
  <select id="subject" name="subject" required aria-describedby="subject-error">
    <option value="">-- Seciniz --</option>
    <option value="is">Is Teklifi</option>
    <option value="soru">Soru</option>
    <option value="oneri">Oneri</option>
  </select>
  <small id="subject-error" className="error-msg" role="alert"></small>
</div>

<div className="form-group">
  <label htmlFor="message">Mesajiniz:</label>
  <textarea id="message" name="message" rows={5} required minLength={10} aria-describedby="message-error"></textarea>
  <small id="message-error" className="error-msg" role="alert"></small>
</div>
          
        </section>

      </main>

      <footer>
        <p>&copy; 2026 [Osman Kerim Ogutcu]. Tum haklari saklidir.</p> {/* Alt bilgi alanı [cite: 94, 95] */}
      </footer>
    </div>
  )
}

export default App