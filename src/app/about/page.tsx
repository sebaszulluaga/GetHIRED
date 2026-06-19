import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre el proyecto",
  description: "Career Paths Hub es una plataforma gratuita con rutas de aprendizaje para conseguir el primer empleo.",
};

export default function AboutPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">Sobre el proyecto</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">Career Paths Hub</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Career Paths Hub es un MVP educativo creado para personas que quieren conseguir su primer empleo sin pagar una plataforma compleja.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          La idea es simple: rutas claras, recursos gratuitos, ejercicios prácticos y una guía de empleo que convierte el aprendizaje en aplicaciones reales.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Gratis", "Contenido abierto y recursos externos sin costo."],
            ["Simple", "Sin login, pagos ni dashboards innecesarios."],
            ["Práctico", "Cada ruta termina con proyectos y checklist de empleo."]
          ].map(([title, description]) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-950">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
