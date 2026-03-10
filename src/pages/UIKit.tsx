// @ts-nocheck
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Alert from '../components/Alert';

export default function UIKit() {
  // Karanlık tema değiştirici fonksiyon [cite: 11]
  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8 space-y-12 transition-colors duration-300">
      
      {/* Üst Kısım ve Tema Butonu */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6 dark:border-gray-800">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          DeğerBiç UI Kit 🎨
        </h1>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full shadow hover:scale-105 transition-transform font-medium"
        >
          <span className="dark:hidden">🌙 Karanlık Temaya Geç</span>
          <span className="hidden dark:inline">☀️ Açık Temaya Geç</span>
        </button>
      </div>

      {/* 1. BUTONLAR */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">1. Butonlar (Buttons)</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-end gap-3 mt-4">
          <Button size="sm">Small Boyut</Button>
          <Button size="md">Medium Boyut</Button>
          <Button size="lg">Large Boyut</Button>
        </div>
      </section>

      {/* 2. İNPUTLAR */}
      <section className="space-y-4 max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">2. Form Elemanları (Inputs)</h2>
        <Input id="ui-normal" label="Normal Input" placeholder="Adınızı girin..." />
        <Input id="ui-err" label="Hatalı Input" error="Bu alan zorunludur!" />
        <Input id="ui-help" label="Yardımcı Metinli Input" type="email" helpText="Örn: mail@adres.com" />
        <Input id="ui-dis" label="Devre Dışı (Disabled)" disabled value="Değiştirilemez alan" />
      </section>

      {/* 3. KARTLAR */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">3. Kartlar (Cards)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card variant="elevated" title="Elevated Kart">Gölge ile yükseltilmiş standart kart tasarımı.</Card>
          <Card variant="outlined" title="Outlined Kart">İnce bir çerçeveye sahip sade ve şık kart.</Card>
          <Card variant="filled" title="Filled Kart">Arka plan rengiyle doldurulmuş vurgulu kart.</Card>
        </div>
      </section>

      {/* 4. UYARILAR */}
      <section className="space-y-4 max-w-xl pb-10">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">4. Uyarı Mesajları (Alerts)</h2>
        <Alert variant="info" title="Bilgi">Sistem verileri güncelleniyor.</Alert>
        <Alert variant="success" title="Başarılı">Eşya başarıyla envantere eklendi.</Alert>
        <Alert variant="warning" title="Uyarı">Girdiğiniz değer piyasa ortalamasının çok altında.</Alert>
        <Alert variant="error" title="Hata" dismissible onDismiss={() => alert('Uyarı kapatıldı!')}>
          Sunucuya bağlanılamadı. Lütfen internetinizi kontrol edin.
        </Alert>
      </section>

    </div>
  );
}