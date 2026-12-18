import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { ProductCards } from "@/components/product-card";
import { getStore } from "@/server/store";

interface Props {
  params: Promise<{ garmentType: string; design: string }>;
}

// The metadata and the page need the same Design; `cache` reads it once per visit.
const findDesignOnce = cache((garmentType: string, design: string) =>
  getStore().findDesign({ garmentType, design }),
);

async function loadDesign({ params }: Props) {
  await connection();
  const { garmentType, design } = await params;
  return (await findDesignOnce(garmentType, design)) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { design, concept, garmentType, path, cards } = await loadDesign(props);
  const title = `${garmentType} ${design}`;

  return {
    title,
    description: concept,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: concept,
      url: path,
      siteName: "PARADOX",
      locale: "es_CO",
      type: "website",
      images: cards[0]?.photo ? [cards[0].photo] : [],
    },
  };
}

export default async function DesignPage(props: Props) {
  const { design, concept, garmentType, cards } = await loadDesign(props);

  return (
    <>
      <p className="text-charcoal font-mono text-sm">{garmentType}</p>
      <h1 className="font-mono text-3xl font-bold sm:text-5xl">{design}</h1>
      <p className="mt-4 max-w-prose text-lg text-balance">{concept}</p>

      <ProductCards cards={cards} />
    </>
  );
}
