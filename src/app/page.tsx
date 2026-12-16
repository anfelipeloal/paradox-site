import { connection } from "next/server";
import { getStore } from "@/server/store";

export default async function HomePage() {
  await connection(); // The statement changes daily, so it is read on each visit and not at build time.
  const statement = await getStore().getBrandStatementOfTheDay();

  return (
    <main className="flex min-h-svh flex-col justify-between gap-16 p-6 sm:p-12">
      <p className="font-mono text-sm font-bold tracking-widest">PARADOX</p>

      <h1 className="font-mono text-4xl leading-tight font-bold text-balance sm:text-6xl lg:text-8xl">
        Parece chiste.{" "}
        <span className="bg-accent box-decoration-clone px-2">Pero no lo es.</span>
      </h1>

      {statement && (
        <section aria-labelledby="statement-title" className="max-w-prose">
          <h2 id="statement-title" className="text-charcoal font-mono text-xs uppercase">
            La idea de hoy
          </h2>
          <p className="mt-2 text-lg">{statement}</p>
        </section>
      )}
    </main>
  );
}
