import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ResourceList } from "@/components/ResourceList";
import { getCareerPathBySlug, getAllCareerPaths, type CareerPath } from "@/lib/paths";

interface PathPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllCareerPaths().map((path) => ({
    slug: path.slug
  }));
}

export async function generateMetadata({ params }: PathPageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = getCareerPathBySlug(slug);

  if (!path) {
    return {
      title: "Ruta no encontrada",
      description: "La ruta de aprendizaje que buscas no existe."
    };
  }

  return {
    title: path.title,
    description: `${path.description} Duración estimada: ${path.duration}.`
  };
}

export default async function PathPage({ params }: PathPageProps) {
  const { slug } = await params;
  const path = getCareerPathBySlug(slug);

  if (!path) {
    notFound();
  }

  return (
    <>
      <Hero path={path} />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">Resumen</p>
                <h2 className="mt-3 text-2xl font-bold text-slate-950">{path.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{path.outcome}</p>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Duración</dt>
                    <dd className="font-semibold text-slate-950">{path.duration}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Nivel</dt>
                    <dd className="font-semibold text-slate-950 capitalize">{path.level}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Idioma</dt>
                    <dd className="font-semibold text-slate-950 capitalize">{path.language}</dd>
                  </div>
                </dl>
                <Link href="/paths" className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
                  Volver a rutas
                </Link>
              </div>
            </aside>

            <div className="space-y-10">
              <SkillsSection skills={path.skills} />
              <ModulesSection modules={path.modules} />
              <ProjectsSection projects={path.projects} />
              <EmploymentGuideSection steps={path.employmentGuide} />
              <ChecklistSection items={path.finalChecklist} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Hero({ path }: { path: CareerPath }) {
  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">Ruta gratuita</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{path.title}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">{path.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {path.skills.slice(0, 8).map((skill) => (
              <span key={skill} className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white ring-1 ring-white/15">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection({ skills }: { skills: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-950">Skills necesarias</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">Estas son las habilidades que deberías practicar antes de aplicar a empleos junior.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="rounded-full bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

function ModulesSection({ modules }: { modules: CareerPath["modules"] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-950">Roadmap por módulos</h2>
      <div className="mt-6 space-y-6">
        {modules.map((module, index) => (
          <article key={module.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-950">{module.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{module.objective}</p>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-slate-950">Temas</h4>
                    <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                      {module.topics.map((topic) => (
                        <li key={topic} className="rounded-xl bg-slate-50 px-3 py-2">{topic}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-950">Ejercicios</h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {module.exercises.map((exercise) => (
                        <li key={exercise} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                          <span>{exercise}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-slate-950">Recursos gratuitos</h4>
                  <div className="mt-3">
                    <ResourceList resources={module.resources} />
                  </div>
                </div>

                <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  Resultado esperado: {module.outcome}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection({ projects }: { projects: CareerPath["projects"] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-950">Proyectos para portafolio</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-bold text-slate-950">{project.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>
            <div className="mt-5">
              <h4 className="text-sm font-semibold text-slate-950">Entregables</h4>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {project.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EmploymentGuideSection({ steps }: { steps: CareerPath["employmentGuide"] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-950">Guía paso a paso para conseguir empleo</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-950">{step.title}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              {step.tasks.map((task) => (
                <li key={task} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function ChecklistSection({ items }: { items: string[] }) {
  return (
    <section className="rounded-[2rem] bg-indigo-600 p-6 text-white sm:p-8">
      <h2 className="text-2xl font-bold">Checklist final antes de aplicar</h2>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 rounded-2xl bg-white/10 p-4 font-medium">
            <span className="mt-1 h-5 w-5 shrink-0 rounded-full border-2 border-white" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
