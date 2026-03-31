// İletişim formu veri modeli
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Form hata mesajları
export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// Yetenek veri modeli
export interface Skill {
  readonly id: number;
  name: string;
  level: number; // 0-100
  category: SkillCategory;
}

export type SkillCategory = "frontend" | "backend" | "tools";
