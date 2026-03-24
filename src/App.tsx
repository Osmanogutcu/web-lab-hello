import { useState, useEffect } from "react";
import type { Project, Category, SortField, SortOrder } from "./types/project";
import { fetchProjects } from "./services/projectService";
import { applyFilters } from "./utils/projectHelpers";
import Card from "./components/Card";
import Input from "./components/Input";
import Button from "./components/Button";

export default function App() {
  // --- STATE
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("year");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- VERI CEKME
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // --- TURETILMIS (DERIVED) VERI
  const filtered = applyFilters(projects, search, category, sortField, sortOrder);
  const categories: (Category | "all")[] = ["all", "frontend", "fullstack", "backend"];

  // --- UI
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Projelerim
        </h1>

        {/* HATA DURUMU */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
            <strong>Hata:</strong> {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* @ts-ignore - LAB-4'ten gelen Input bileseninin TS tipi eksik olabilir */}
          <Input
            id="search"
            placeholder="Proje ara..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              /* @ts-ignore - LAB-4'ten gelen Button bileseninin TS tipi eksik olabilir */
              <Button
                key={cat}
                variant={category === cat ? "primary" : "ghost"}
                size="sm"
                onClick={() => setCategory(cat)}
              >
                {cat === "all" ? "Tumu" : cat}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <select
              value={sortField}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortField(e.target.value as SortField)}
              className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-white"
            >
              <option value="year">Yil</option>
              <option value="title">Baslik</option>
            </select>
            {/* @ts-ignore - LAB-4'ten gelen Button bileseninin TS tipi eksik olabilir */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSortOrder(o => (o === "asc" ? "desc" : "asc"))}
            >
              {sortOrder === "asc" ? "A-Z" : "Z-A"}
            </Button>
          </div>
        </div>

        {/* YUKLENIYOR */}
        {loading && (
          <p className="text-center text-gray-500">Yukleniyor...</p>
        )}

        {/* PROJE LISTESI */}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-500">Eslesen proje bulunamadi.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(project => (
            <div key={project.id}>
              {/* @ts-ignore - LAB-4'ten gelen Card bileseninin TS tipi eksik olabilir */}
              <Card
                variant="elevated"
                title={project.title}
              >
                {project.image && (
                   <img src={project.image} alt={project.title} className="w-full h-32 object-cover mb-3 rounded-lg" />
                )}
                <p className="text-sm mb-3 text-gray-700 dark:text-gray-300">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  {project.year} &middot; {project.category}
                </p>
              </Card>
            </div>
          ))}
        </div>

        {/* SONUC SAYISI */}
        <p className="text-sm text-gray-500 mt-4 text-center">
          {filtered.length} / {projects.length} proje gosteriliyor
        </p>
      </div>
    </div>
  );
}