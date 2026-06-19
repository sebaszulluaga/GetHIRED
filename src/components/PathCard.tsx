import Link from "next/link";
import type { CareerPath } from "@/lib/paths";

const categoryLabels: Record<CareerPath["category"], string> = {
  technology: "Tecnología",
  data: "Datos",
  security: "Ciberseguridad",
  "customer-support": "Atención al cliente"
};

const levelLabels: Record<CareerPath["level"], string> = {
  beginner: "Principiante"
};

export function PathCard({ path }: { path: CareerPath }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {categoryLabels[path.category]}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {levelLabels[path.level]}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-950">{path.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{path.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {path.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {skill}
          </span>
        ))}
        {path.skills.length > 4 && (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            +{path.skills.length - 4}
          </span>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <span>{path.duration}</span>
        <Link href={`/paths/${path.slug}`} className="font-semibold text-indigo-700 hover:text-indigo-900">
          Ver ruta →
        </Link>
      </div>
    </article>
  );
}
