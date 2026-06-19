import type { Metadata } from "next";
import { ResourceList } from "@/components/ResourceList";
import { getAllResources } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Recursos gratuitos",
  description: "Biblioteca de recursos gratuitos para rutas de Web Developer, Data Analyst, Cybersecurity Analyst y Call Center bilingüe.",
};

const typeOrder = ["course", "video", "article", "pdf", "tool", "dataset", "template"] as const;

const typeLabels: Record<(typeof typeOrder)[number], string> = {
  course: "Cursos",
  video: "Videos",
  article: "Artículos",
  pdf: "PDFs",
  tool: "Herramientas",
  dataset: "Datasets",
  template: "Plantillas"
};

export default function ResourcesPage() {
  const resources = getAllResources();

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">Recursos</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">Biblioteca gratuita por ruta</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Recursos externos organizados por tipo para que puedas estudiar sin perderte entre links sueltos.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[18rem_1fr]">
          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-950">Tipos de recurso</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {typeOrder.map((type) => (
                <li key={type} className="flex items-center justify-between gap-4">
                  <span>{typeLabels[type]}</span>
                  <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-slate-700 ring-1 ring-slate-200">
                    {resources.filter((resource) => resource.type === type).length}
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-10">
            {typeOrder.map((type) => {
              const groupedResources = resources.filter((resource) => resource.type === type);

              if (groupedResources.length === 0) {
                return null;
              }

              return (
                <section key={type}>
                  <div className="mb-4 flex items-end justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-950">{typeLabels[type]}</h2>
                      <p className="mt-1 text-sm text-slate-600">{groupedResources.length} recursos disponibles</p>
                    </div>
                  </div>
                  <ResourceList resources={groupedResources} />
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
