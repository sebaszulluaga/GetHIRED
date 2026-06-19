import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guía para conseguir empleo",
  description: "Pasos prácticos para preparar CV, LinkedIn, portafolio, entrevistas y aplicaciones a empleos entry-level.",
};

const steps = [
  {
    title: "Define el rol objetivo",
    description: "Elige una ruta y un título de puesto concreto. No apliques a todo; enfócate en roles junior donde puedas demostrar habilidades básicas.",
    examples: ["Web Developer Junior", "Data Analyst Entry Level", "SOC Analyst Junior", "Bilingual Customer Support"]
  },
  {
    title: "Prepara evidencia",
    description: "Antes de aplicar, necesitas 2 o 3 proyectos que demuestren lo que sabes hacer.",
    examples: ["Landing responsive", "Dashboard de ventas", "Reporte de incidente", "Simulación de llamada bilingüe"]
  },
  {
    title: "Optimiza CV y LinkedIn",
    description: "Tu CV debe mostrar habilidades, proyectos y resultados. Usa keywords del rol para pasar filtros básicos.",
    examples: ["Skills al inicio", "Proyectos con enlaces", "Bullet points accionables", "Título claro en LinkedIn"]
  },
  {
    title: "Aplica con seguimiento",
    description: "Crea una hoja simple para registrar empresa, puesto, fecha, estado y próximo paso.",
    examples: ["10 aplicaciones diarias", "Mensaje personalizado", "Seguimiento a los 5 días", "Notas por empresa"]
  },
  {
    title: "Practica entrevistas",
    description: "Prepara explicaciones simples de tus proyectos y practica preguntas comunes.",
    examples: ["Cuéntame sobre ti", "Explícame este proyecto", "Cómo resolviste un problema", "Por qué este rol"]
  }
];

const checklists = [
  { title: "CV", items: ["Una página", "Skills visibles", "Proyectos con links", "Sin foto innecesaria", "Adaptado al rol"] },
  { title: "LinkedIn", items: ["Foto clara", "Título con rol objetivo", "About breve", "Proyectos destacados", "Open to work"] },
  { title: "Portafolio", items: ["2 proyectos mínimo", "README claro", "Deploy o capturas", "Problema y solución", "Tecnologías usadas"] },
  { title: "Entrevista", items: ["Presentación de 60 segundos", "3 historias de proyectos", "Preguntas para la empresa", "Práctica en voz alta"] }
];

export default function EmploymentGuidePage() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">Employment guide</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Guía práctica para conseguir tu primer empleo.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Una ruta sin empleo no sirve. Esta guía te ayuda a convertir aprendizaje en aplicaciones, entrevistas y ofertas.
          </p>
          <Link href="/paths" className="mt-8 inline-flex rounded-full bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400">
            Ver rutas
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">Proceso</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950">Sigue estos 5 pasos.</h2>
              <p className="mt-4 text-slate-600">No esperes a sentirte 100% listo. Aplica mientras mejoras con proyectos reales.</p>
            </div>

            <div className="space-y-5">
              {steps.map((step, index) => (
                <article key={step.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white">{index + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.examples.map((example) => (
                          <span key={example} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-slate-950">Checklists rápidas</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {checklists.map((checklist) => (
                <article key={checklist.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-950">{checklist.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    {checklist.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
