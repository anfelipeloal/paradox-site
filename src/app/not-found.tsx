import Link from "next/link";

export default function NotFound() {
  return (
    <div className="my-auto max-w-prose">
      <h1 className="font-mono text-3xl font-bold text-balance sm:text-5xl">
        Esta página no existe. <span className="bg-accent box-decoration-clone px-2">O eso dice.</span>
      </h1>
      <p className="mt-6">Puede que el enlace esté mal escrito o que el producto ya no esté.</p>
      <Link href="/tienda" className="mt-8 inline-block py-2 font-mono text-sm font-bold underline">
        Ver lo que sí existe
      </Link>
    </div>
  );
}
