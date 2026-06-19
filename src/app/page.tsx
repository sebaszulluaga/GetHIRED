import Link from "next/link";
import { PathCard } from "@/components/PathCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllCareerPaths } from "@/lib/paths";

const highlights = [
  { title: "Rutas claras", description: "Qué aprender, en qué orden y con qué recursos gratuitos." },
  { title: "Ejercicios reales", description: "Prácticas diseñadas para crear evidencia que puedas mostrar." },
  { title: "Guía de empleo", description: "Pasos concretos para CV, LinkedIn, portafolio y aplicaciones." }
];

export default function Home() {
  const featuredPaths = getAllCareerPaths().slice(0, 3);

  return (
    <>
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
              MVP educativo gratuito para primer empleo
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Encuentra tu ruta para conseguir el primer trabajo.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Rutas prácticas para aprender las skills necesarias, completar ejercicios y aplicar a empleos entry-level en tecnología, datos, ciberseguridad y atención al cliente bilingüe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/paths" className="rounded-full bg-indigo-600 px-6 py-3 text-center font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                Ver rutas disponibles
              </Link>
              <Link href="/employment-guide" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700">
                Guía para aplicar
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-xl shadow-indigo-100/50">
            <div className="rounded-3xl bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold text-indigo-300">Roadmap example</p>
              <h2 className="mt-3 text-2xl font-bold">De principiante a candidato aplicable</h2>
              <ol className="mt-6 space-y-4">
                {["Skills clave", "Módulos guiados", "Recursos gratuitos", "Proyecto final", "CV y LinkedIn"].map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold">{index + 1}</span>
                    <span className="font-medium">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["0 costo", "Sin login", "Deploy hoy"].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-100 p-4 text-center text-sm font-semibold text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Cómo funciona"
            title="Aprende con una ruta, no con mil links sueltos."
            description="Cada ruta está organizada en módulos, recursos gratuitos, ejercicios y pasos para aplicar a empleos."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Rutas disponibles"
            title="Elige tu camino entry-level."
            description="Empieza con una ruta completa y avanza módulo por módulo."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredPaths.map((path) => (
              <PathCard key={path.slug} path={path} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/paths" className="inline-flex rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700">
              Ver todas las rutas
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-[2rem] bg-indigo-600 p-8 text-white">
            <h2 className="text-3xl font-bold">Tu próximo paso puede empezar hoy.</h2>
            <p className="mt-4 leading-7 text-indigo-100">
              No necesitas pagar una plataforma para empezar. Elige una ruta, completa los ejercicios y construye evidencia para aplicar.
            </p>
            <Link href="/paths" className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50">
              Empezar ahora
            </Link>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-2xl font-bold text-slate-950">Enfoque del MVP</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              <li className="flex gap-3"><span className="font-semibold text-indigo-700">01.</span> Contenido gratuito y accionable.</li>
              <li className="flex gap-3"><span className="font-semibold text-indigo-700">02.</span> Recursos externos verificados.</li>
              <li className="flex gap-3"><span className="font-semibold text-indigo-700">03.</span> Proyectos para portafolio.</li>
              <li className="flex gap-3"><span className="font-semibold text-indigo-700">04.</span> Guía simple para aplicar a empleos.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
