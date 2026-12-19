import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { formatPrice } from "@/app/format";
import { getStore } from "@/server/store";
import { InfoSection } from "./info-section";
import { VariantPicker } from "./variant-picker";

interface Props {
  params: Promise<{ garmentType: string; design: string; audience: string; fit?: string[] }>;
}

// The metadata and the page need the same Product; `cache` reads it once per visit.
const findProductOnce = cache((garmentType: string, design: string, audience: string, fit?: string) =>
  getStore().findProduct({ garmentType, design, audience, fit }),
);

async function loadProduct({ params }: Props) {
  await connection();
  const { garmentType, design, audience, fit = [] } = await params;
  if (fit.length > 1) notFound();

  return (await findProductOnce(garmentType, design, audience, fit[0])) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, concept, garmentType, style } = await loadProduct(props);
  const title = `${garmentType} ${name}, ${style.name}`;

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
  const { name, design, concept, garmentType, style, styles, otherAudiences, alsoAvailableAs } =
    await loadProduct(props);
  const shipping = getStore().getShippingTerms();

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
        <h1 className="font-mono text-4xl font-bold sm:text-5xl">{name}</h1>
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
          {otherAudiences.map((other) => (
            <p key={other.path} className="mt-4 text-sm">
              <Link href={other.path} className="hover:bg-accent inline-block py-2 underline">
                También para {other.name.toLowerCase()} →
              </Link>
            </p>
          ))}
        </nav>

        {/* The key starts a new choice when the Style changes, because its sizes are different. */}
        <VariantPicker key={style.path} colors={style.colors} />

        <div className="border-ink mt-10 border-t">
          <InfoSection title="Detalles">
            <ul className="list-inside list-disc">
              {style.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </InfoSection>

          <InfoSection title="Cuidados">
            <p>
              Lávala al revés, con agua fría y colores similares. Sécala a la sombra y no planches
              sobre el estampado.
            </p>
          </InfoSection>

          <InfoSection title="Envíos">
            <p>
              A toda Colombia en {shipping.businessDays.min} a {shipping.businessDays.max} días
              hábiles. Gratis en compras desde {formatPrice(shipping.freeFrom)}.
            </p>
          </InfoSection>

          {alsoAvailableAs.length > 0 && (
            <InfoSection title={`${design} también viene en`}>
              <ul>
                {alsoAvailableAs.map((other) => (
                  <li key={other.path}>
                    <Link href={other.path} className="inline-block py-2 underline">
                      {other.garmentType}
                    </Link>
                  </li>
                ))}
              </ul>
            </InfoSection>
          )}
        </div>
      </div>
    </div>
  );
}
