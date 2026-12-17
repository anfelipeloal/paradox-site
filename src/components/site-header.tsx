import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-5 font-mono text-sm sm:px-12">
      <Link href="/" className="py-2 font-bold tracking-widest">
        PARADOX
      </Link>
      <nav aria-label="Principal">
        <Link href="/tienda" className="hover:bg-accent px-2 py-2">
          Tienda
        </Link>
      </nav>
    </header>
  );
}
