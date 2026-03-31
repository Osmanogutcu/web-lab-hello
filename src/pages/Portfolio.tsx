// @ts-nocheck
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* HEADER & NAVİGASYON */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h1 className="text-xl font-bold text-blue-800 dark:text-blue-300">
            Senin Adın Soyadın
          </h1>
          <nav aria-label="Ana navigasyon">
            <ul className="flex flex-wrap gap-2">
              <li><a href="#hakkimda" className="px-3 py-1 rounded-md hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">Hakkımda</a></li>
              <li><a href="#projeler" className="px-3 py-1 rounded-md hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">Projeler</a></li>
              <li><a href="#iletisim" className="px-3 py-1 rounded-md hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">İletişim</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* HAKKIMDA BÖLÜMÜ */}
        <section id="hakkimda" className="py-16 px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
            
            {/* FOTOĞRAF KISMI */}
            <figure className="shrink-0">
              <img 
                src="/profil.jpg" 
                alt="Profil Fotoğrafı" 
                className="w-40 h-40 rounded-full object-cover shadow-lg" 
              />
            </figure>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-center md:text-left">Hakkımda</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Frontend geliştirici olarak modern web teknolojileriyle kullanıcı dostu arayüzler oluşturuyorum. Tailwind CSS ve React favori araçlarım!
              </p>
              <ul className="flex flex-wrap gap-2">
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">React</li>
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">TypeScript</li>
                <li className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">Tailwind CSS</li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROJELER BÖLÜMÜ */}
        <section id="projeler" className="py-16 px-4 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Projelerim</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card variant="elevated" title="E-Ticaret Uygulaması" footer={<Button size="sm">İncele</Button>}>
                React ve Tailwind kullanarak geliştirdiğim tam kapsamlı alışveriş sitesi.
              </Card>
              <Card variant="outlined" title="DeğerBiç Envanter" footer={<Button size="sm" variant="secondary">İncele</Button>}>
                Kişisel eşyaların değerini takip eden akıllı envanter sistemi.
              </Card>
              <Card variant="filled" title="Hava Durumu App" footer={<Button size="sm" variant="ghost">İncele</Button>}>
                Dış API'ler ile anlık hava durumu verisi çeken mobil uyumlu uygulama.
              </Card>
            </div>
          </div>
        </section>

        {/* İLETİŞİM BÖLÜMÜ */}
        <section id="iletisim" className="py-16 px-4">
          <div className="max-w-lg mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">İletişim</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <Input id="name" label="Ad Soyad" placeholder="Adınızı giriniz..." required />
              <Input id="email" type="email" label="E-posta" placeholder="ornek@mail.com" required />
              <div className="space-y-1">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mesajınız</label>
                <textarea id="message" rows={5} className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-600" required></textarea>
              </div>
              <Button variant="primary" size="lg" className="w-full" type="submit">Gönder</Button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-center py-6 px-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>&copy; 2026 Senin Adın. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}