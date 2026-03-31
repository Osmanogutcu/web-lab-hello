export default function About() {
  return (
    <section
      id="hakkimda"
      className="py-20 px-4 bg-white dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Hakkımda
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
          {/* Photo */}
          <figure className="shrink-0">
            <img
              src="/profil.webp"
              alt="Osman Kerim Ögütçü profil fotoğrafı"
              className="w-48 h-48 rounded-2xl object-cover shadow-xl shadow-violet-200/50 dark:shadow-violet-900/30 ring-4 ring-white dark:ring-gray-800 transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </figure>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Osman Kerim Ögütçü
            </h3>
            <p className="text-sm text-violet-600 dark:text-violet-400 font-medium mb-4">
              Frontend Geliştirici &middot; Öğrenci No: 230541048
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Web Tasarımı ve Programlama dersi kapsamında modern web teknolojileri ile
              kullanıcı dostu arayüzler geliştiriyorum. React, TypeScript ve Tailwind CSS
              ile responsive ve erişilebilir web uygulamaları oluşturmak en büyük tutkum.
              Sürekli öğrenmeye ve kendimi geliştirmeye devam ediyorum.
            </p>

            {/* Quick facts */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 text-sm font-medium border border-violet-100 dark:border-violet-800/50">
                📍 Türkiye
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-sm font-medium border border-pink-100 dark:border-pink-800/50">
                🎓 Üniversite Öğrencisi
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 text-sm font-medium border border-cyan-100 dark:border-cyan-800/50">
                💻 Frontend Developer
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
