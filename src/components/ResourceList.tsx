import type { Resource } from "@/lib/paths";

const typeLabels: Record<Resource["type"], string> = {
  video: "Video",
  article: "Artículo",
  course: "Curso",
  pdf: "PDF",
  tool: "Herramienta",
  dataset: "Dataset",
  template: "Plantilla"
};

const levelLabels: Record<Resource["level"], string> = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado"
};

const languageLabels: Record<Resource["language"], string> = {
  es: "Español",
  en: "Inglés",
  bilingual: "Bilingüe"
};

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid gap-3">
      {resources.map((resource, index) => (
        <a
          key={`${resource.url}-${index}`}
          href={resource.url}
          target="_blank"
          rel="noreferrer"
          className="block rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {typeLabels[resource.type]}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {levelLabels[resource.level]}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {languageLabels[resource.language]}
                </span>
              </div>
              <h4 className="mt-3 font-semibold text-slate-950">{resource.title}</h4>
              <p className="mt-1 text-sm leading-6 text-slate-600">{resource.description}</p>
            </div>
            <span className="text-sm font-semibold text-indigo-700">Abrir</span>
          </div>
        </a>
      ))}
    </div>
  );
}
