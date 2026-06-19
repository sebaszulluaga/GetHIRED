import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Career Paths Hub. Rutas gratuitas para tu primer empleo.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/paths" className="hover:text-indigo-700">Rutas</Link>
          <Link href="/resources" className="hover:text-indigo-700">Recursos</Link>
          <Link href="/employment-guide" className="hover:text-indigo-700">Guía de empleo</Link>
          <Link href="/about" className="hover:text-indigo-700">Proyecto</Link>
        </div>
      </div>
    </footer>
  );
}
