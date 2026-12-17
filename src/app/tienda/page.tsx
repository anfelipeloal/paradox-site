import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { formatPrice } from "@/app/format";
import { getStore } from "@/server/store";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Camisetas con diseños que parecen chiste. Pero no lo son.",
};

export default async function ShopPage() {
  await connection();
  const cards = await getStore().listCatalog();

  return (
    <>
      <h1 className="font-mono text-3xl font-bold sm:text-5xl">Tienda</h1>

      {cards.length === 0 && <p className="mt-8">Todavía no hay nada por aquí. Y no es chiste.</p>}

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {cards.map((card, index) => (
          <li key={card.path}>
            <Link href={card.path} className="group block">
              <div className="bg-charcoal/10 relative aspect-[96/117] overflow-hidden">
                {card.photo && (
                  <Image
                    src={card.photo.url}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    loading={index < 4 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                )}
              </div>
              <h2 className="group-hover:bg-accent mt-3 inline-block font-mono font-bold">{card.design}</h2>
              <p className="text-charcoal text-sm">{card.garmentType}</p>
              <p className="mt-1 font-mono text-sm">Desde {formatPrice(card.fromPrice)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
