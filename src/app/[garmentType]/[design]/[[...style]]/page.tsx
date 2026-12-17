import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { formatPrice } from "@/app/format";
import { getStore } from "@/server/store";
import { VariantPicker } from "./variant-picker";

interface Props {
  params: Promise<{ garmentType: string; design: string; style?: string[] }>;
}

// The metadata and the page need the same Product; `cache` reads it once per visit.
const findProduct = cache((garmentType: string, design: string, style?: string) =>
  getStore().findProduct({ garmentType, design, style }),
);

async function loadProduct({ params }: Props) {
  await connection();
  const { garmentType, design, style = [] } = await params;
  if (style.length > 1) notFound();

  return (await findProduct(garmentType, design, style[0])) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { design, concept, garmentType, style } = await loadProduct(props);
  const title = `${garmentType} ${design}, ${style.name}`;

  return {
    title,
    description: concept,
    alternates: { canonical: style.path },
    openGraph: {
      title,
      description: concept,
      url: style.path,
      siteName: "PARADOX",
      locale: "es_CO",
      type: "website",
      images: style.photos.slice(0, 1),
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProductPage(props: Props) {
  const { design, concept, garmentType, style, styles, alsoAvailableAs } = await loadProduct(props);

  return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
      {/* On a phone the photos slide sideways; on a larger screen they are stacked. */}
      <ul
        aria-label="Fotos"
        tabIndex={0}
        className="-mx-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 sm:-mx-12 sm:px-12 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0"
      >
        {style.photos.map((photo, index) => (
          <li
            key={photo.url}
            className="bg-charcoal/10 relative aspect-[96/117] w-[85%] shrink-0 snap-center lg:w-auto lg:first:col-span-2"
          >
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              sizes={index === 0 ? "(min-width: 1024px) 60vw, 85vw" : "(min-width: 1024px) 30vw, 85vw"}
              loading={index === 0 ? "eager" : "lazy"}
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <div className="max-w-prose lg:sticky lg:top-8 lg:self-start">
        <p className="text-charcoal font-mono text-sm">{garmentType}</p>
        <h1 className="font-mono text-4xl font-bold sm:text-5xl">{design}</h1>
        <p className="mt-4 text-lg text-balance">{concept}</p>
        <p className="mt-6 font-mono text-2xl font-bold">{formatPrice(style.price)}</p>

        <nav aria-labelledby="style-title" className="mt-8">
          <h2 id="style-title" className="font-mono text-sm font-bold">
            Estilo
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {styles.map(({ name, path, isSelected }) => (
              <li key={path}>
                <Link
                  href={path}
                  scroll={false}
                  aria-current={isSelected ? "page" : undefined}
                  className="border-ink aria-[current]:bg-ink aria-[current]:text-paper hover:bg-accent hover:text-ink block border px-4 py-3 font-mono text-sm"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* The key starts a new choice when the Style changes, because its sizes are different. */}
        <VariantPicker key={style.path} colors={style.colors} />

        <section aria-labelledby="details-title" className="border-ink mt-10 border-t pt-6">
          <h2 id="details-title" className="font-mono text-sm font-bold">
            Detalles
          </h2>
          <ul className="mt-3 list-inside list-disc">
            {style.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="care-title" className="mt-6">
          <h2 id="care-title" className="font-mono text-sm font-bold">
            Cuidados
          </h2>
          <p className="mt-3">
            Lávala al revés, con agua fría y colores similares. Sécala a la sombra y no planches
            sobre el estampado.
          </p>
        </section>

        <section aria-labelledby="shipping-title" className="mt-6">
          <h2 id="shipping-title" className="font-mono text-sm font-bold">
            Envíos
          </h2>
          <p className="mt-3">
            A toda Colombia en 3 a 5 días hábiles. Gratis en compras desde $300.000.
          </p>
        </section>

        {alsoAvailableAs.length > 0 && (
          <section aria-labelledby="also-title" className="mt-6">
            <h2 id="also-title" className="font-mono text-sm font-bold">
              {design} también viene en
            </h2>
            <ul className="mt-3">
              {alsoAvailableAs.map((other) => (
                <li key={other.path}>
                  <Link href={other.path} className="inline-block py-2 underline">
                    {other.garmentType}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
