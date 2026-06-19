import Link from "next/link";

const navItems = [
  { href: "/paths", label: "Rutas" },
  { href: "/resources", label: "Recursos" },
  { href: "/employment-guide", label: "Guía empleo" },
  { href: "/about", label: "Proyecto" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm text-white">CP</span>
          <span className="hidden sm:inline">Career Paths Hub</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/paths"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Ver rutas
          </Link>
        </nav>
      </div>
    </header>
  );
}
