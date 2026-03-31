import { useState } from "react";
import type { ContactFormData, ContactFormErrors } from "../../types/contact";
import Alert from "../Alert";

// Validasyon fonksiyonu
function validateForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  // Ad: Minimum 2 karakter
  if (data.name.trim().length < 2) {
    errors.name = "Ad en az 2 karakter olmalıdır.";
  }

  // E-posta: Geçerli format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    errors.email = "Geçerli bir e-posta adresi giriniz.";
  }

  // Konu: Boş olamaz
  if (data.subject.trim().length === 0) {
    errors.subject = "Konu alanı boş bırakılamaz.";
  }

  // Mesaj: Minimum 10 karakter
  if (data.message.trim().length < 10) {
    errors.message = "Mesaj en az 10 karakter olmalıdır.";
  }

  return errors;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Controlled input handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Eğer alan daha önce dokunulmuşsa, anlık validasyon yap
    if (touched[name]) {
      const newErrors = validateForm({ ...formData, [name]: value });
      setErrors((prev) => ({
        ...prev,
        [name]: newErrors[name as keyof ContactFormErrors],
      }));
    }
  };

  // Blur handler — ilk dokunuşta validasyonu aktifleştir
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateForm(formData);
    setErrors((prev) => ({
      ...prev,
      [name]: newErrors[name as keyof ContactFormErrors],
    }));
  };

  // Submit handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Tüm alanları dokunulmuş olarak işaretle
    setTouched({ name: true, email: true, subject: true, message: true });

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    // Hata yoksa başarılı
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setFormData(INITIAL_FORM);
      setTouched({});
      setErrors({});

      // 5 saniye sonra success mesajını kaldır
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Başarı mesajı */}
      {submitted && (
        <Alert variant="success" title="Başarılı!">
          Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapılacaktır.
        </Alert>
      )}

      {/* Ad Soyad */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Ad Soyad <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Adınızı giriniz..."
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100 ${
            errors.name
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-violet-500 focus:border-transparent"
          }`}
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={!!errors.name}
          required
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-sm text-red-500 dark:text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      {/* E-posta */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          E-posta <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="ornek@mail.com"
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100 ${
            errors.email
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-violet-500 focus:border-transparent"
          }`}
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={!!errors.email}
          required
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-sm text-red-500 dark:text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      {/* Konu */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Konu <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Mesajınızın konusu..."
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100 ${
            errors.subject
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-violet-500 focus:border-transparent"
          }`}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          aria-invalid={!!errors.subject}
          required
        />
        {errors.subject && (
          <p id="subject-error" role="alert" className="text-sm text-red-500 dark:text-red-400">
            {errors.subject}
          </p>
        )}
      </div>

      {/* Mesaj */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Mesaj <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Mesajınızı yazınız... (en az 10 karakter)"
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100 resize-y ${
            errors.message
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-200 dark:border-gray-700 focus:ring-violet-500 focus:border-transparent"
          }`}
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          required
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-sm text-red-500 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
      >
        Gönder
      </button>
    </form>
  );
}
