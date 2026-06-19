import type { Metadata } from "next";
import { PathCard } from "@/components/PathCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllCareerPaths } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Rutas de aprendizaje",
  description: "Explora rutas gratuitas para conseguir tu primer empleo en Web Development, Data Analytics, Cybersecurity y Call Center bilingüe.",
};

const categoryLabels = {
  all: "Todas",
  technology: "Tecnología",
  data: "Datos",
  security: "Ciberseguridad",
  "customer-support": "Atención al cliente"
} as const;

export default function PathsPage() {
  const paths = getAllCareerPaths();

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Career paths"
            title="Rutas de aprendizaje para tu primer empleo."
            description="Cada ruta incluye skills, módulos, recursos gratuitos, ejercicios, proyectos y una guía para aplicar."
          />

          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">Catálogo</p>
                <p className="mt-2 text-2xl font-bold text-slate-950">{paths.length} rutas listas para seguir</p>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                No necesitas login ni pagar nada. Abre una ruta, sigue los módulos y usa los proyectos para construir tu portafolio.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <span key={key} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 ring-1 ring-slate-200">
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {paths.map((path) => (
              <PathCard key={path.slug} path={path} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
