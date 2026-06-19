import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">404</p>
      <h1 className="mt-4 text-3xl font-bold text-slate-950">Página no encontrada</h1>
      <p className="mt-4 text-slate-600">La página que buscas no existe.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
        Volver al inicio
      </Link>
    </section>
  );
}
