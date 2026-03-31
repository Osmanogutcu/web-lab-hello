export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <p className="text-sm font-semibold bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Osman Kerim Ögütçü
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-violet-500 transition-colors duration-200"
              aria-label="GitHub profili"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-violet-500 transition-colors duration-200"
              aria-label="LinkedIn profili"
            >
              LinkedIn
            </a>
            <a
              href="mailto:ornek@mail.com"
              className="text-gray-400 hover:text-violet-500 transition-colors duration-200"
              aria-label="E-posta gönder"
            >
              E-posta
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {currentYear} Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
