import Link from "next/link";
import { connection } from "next/server";
import { getStore } from "@/server/store";

export default async function HomePage() {
  await connection(); // The statement changes daily, so it is read on each visit and not at build time.
  const statement = await getStore().getBrandStatementOfTheDay();

  return (
    <div className="flex flex-1 flex-col justify-between gap-16">
      <div className="my-auto">
        <h1 className="font-mono text-4xl leading-tight font-bold text-balance sm:text-6xl lg:text-8xl">
          Parece chiste.{" "}
          <span className="bg-accent box-decoration-clone px-2">Pero no lo es.</span>
        </h1>
        <Link
          href="/tienda"
          className="bg-ink text-paper hover:bg-accent hover:text-ink mt-10 inline-block px-6 py-4 font-mono text-sm font-bold"
        >
          Ver la tienda
        </Link>
      </div>

      {statement && (
        <section aria-labelledby="statement-title" className="max-w-prose">
          <h2 id="statement-title" className="text-charcoal font-mono text-xs uppercase">
            La idea de hoy
          </h2>
          <p className="mt-2 text-lg">{statement}</p>
        </section>
      )}
    </div>
  );
}
