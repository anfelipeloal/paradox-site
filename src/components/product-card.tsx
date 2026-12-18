import Image from "next/image";
import Link from "next/link";
import { formatPriceRange } from "@/app/format";
import type { CatalogCard } from "@/store/catalog";

/** The grid of Product cards, used by Tienda and by each Design page. */
export function ProductCards({ cards }: { cards: CatalogCard[] }) {
  return (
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
            <h2 className="group-hover:bg-accent mt-3 inline-block font-mono font-bold">{card.name}</h2>
            <p className="text-charcoal text-sm">{card.garmentType}</p>
            <p className="text-charcoal text-sm">{card.fits}</p>
            <p className="mt-1 font-mono text-sm">{formatPriceRange(card.price)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
