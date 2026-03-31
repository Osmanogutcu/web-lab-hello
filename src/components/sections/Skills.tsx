import type { Skill, SkillCategory } from "../../types/contact";

const SKILLS: Skill[] = [
  // Frontend
  { id: 1, name: "React", level: 85, category: "frontend" },
  { id: 2, name: "TypeScript", level: 80, category: "frontend" },
  { id: 3, name: "Tailwind CSS", level: 90, category: "frontend" },
  { id: 4, name: "JavaScript", level: 88, category: "frontend" },
  { id: 5, name: "HTML / CSS", level: 95, category: "frontend" },
  // Backend
  { id: 6, name: "Node.js", level: 60, category: "backend" },
  { id: 7, name: "REST API", level: 65, category: "backend" },
  { id: 8, name: "MongoDB", level: 50, category: "backend" },
  // Tools
  { id: 9, name: "Git & GitHub", level: 80, category: "tools" },
  { id: 10, name: "VS Code", level: 90, category: "tools" },
  { id: 11, name: "Vite", level: 75, category: "tools" },
  { id: 12, name: "Figma", level: 55, category: "tools" },
];

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Araçlar",
};

const CATEGORY_COLORS: Record<SkillCategory, { bg: string; bar: string; text: string }> = {
  frontend: {
    bg: "bg-violet-50 dark:bg-violet-950/30 border-violet-100 dark:border-violet-800/40",
    bar: "from-violet-500 to-purple-500",
    text: "text-violet-700 dark:text-violet-300",
  },
  backend: {
    bg: "bg-pink-50 dark:bg-pink-950/30 border-pink-100 dark:border-pink-800/40",
    bar: "from-pink-500 to-rose-500",
    text: "text-pink-700 dark:text-pink-300",
  },
  tools: {
    bg: "bg-cyan-50 dark:bg-cyan-950/30 border-cyan-100 dark:border-cyan-800/40",
    bar: "from-cyan-500 to-teal-500",
    text: "text-cyan-700 dark:text-cyan-300",
  },
};

export default function Skills() {
  const categories: SkillCategory[] = ["frontend", "backend", "tools"];

  return (
    <section
      id="yetenekler"
      className="py-20 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Yeteneklerim
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Sürekli öğrendiğim ve geliştirdiğim teknolojiler
          </p>
        </div>

        {/* Skills grid by category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const catSkills = SKILLS.filter((s) => s.category === cat);
            const colors = CATEGORY_COLORS[cat];

            return (
              <div
                key={cat}
                className={`rounded-2xl border p-6 ${colors.bg} transition-all duration-300 hover:shadow-lg`}
              >
                <h3 className={`text-lg font-bold mb-5 ${colors.text}`}>
                  {CATEGORY_LABELS[cat]}
                </h3>
                <div className="space-y-4">
                  {catSkills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${colors.bar} transition-all duration-700`}
                          style={{ width: `${skill.level}%` }}
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} seviyesi: ${skill.level}%`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
