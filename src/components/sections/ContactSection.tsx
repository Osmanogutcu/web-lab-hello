import ContactForm from "../forms/ContactForm";

export default function ContactSection() {
  return (
    <section
      id="iletisim"
      className="py-20 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            İletişim
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Bir projeniz mi var? Birlikte çalışmak ister misiniz? Bana ulaşın!
          </p>
        </div>

        {/* Contact form card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 md:p-8 shadow-sm">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
