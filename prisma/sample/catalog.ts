import type { Audience, Fit } from "@/generated/prisma/client";

// Sample data based on the real Designs. The concepts are drafts and the Stock is invented.
// The real catalog arrives with the WooCommerce migration (issue #29).

export const garmentType = { slug: "camisetas", name: "Camiseta" };
export const sizes = ["S", "M", "L", "XL"];
export const colors = {
  Café: "#5f4b42",
  Capri: "#e3cfc0",
  Gris: "#6d757b",
  Marfil: "#f3f0e8",
  Negro: "#151515",
};

interface SampleStyle {
  audience: Audience;
  fit: Fit;
  color: keyof typeof colors;
  /** Files in public/sample, without extension: front, print and back. */
  photos: [front: string, print: string, back: string];
  stock: Record<string, number>;
}

interface SampleDesign {
  slug: string;
  name: string;
  concept: string;
  styles: SampleStyle[];
}

const menOversize = { audience: "MEN", fit: "OVERSIZE" } as const;
const menRegular = { audience: "MEN", fit: "REGULAR" } as const;
const womenRegular = { audience: "WOMEN", fit: "REGULAR" } as const;

export const designs: SampleDesign[] = [
  {
    slug: "limon",
    name: "Limón",
    concept: "Si la vida te da limones, alguno tendrá que hacer la limonada. Mejor no preguntes cómo.",
    styles: [
      { ...menOversize, color: "Café", photos: ["m_o_lemon_front", "m_o_lemon_figure", "m_o_lemon_back"], stock: { S: 6, M: 9, L: 3 } },
    ],
  },
  {
    slug: "dino",
    name: "Dino",
    concept: "Se cayó el internet y por fin pasó algo interesante.",
    styles: [
      { ...menOversize, color: "Gris", photos: ["m_o_dino_front", "m_o_dino_figure-01", "m_o_dino_back"], stock: { S: 5, M: 8, L: 8 } },
      { ...womenRegular, color: "Café", photos: ["w_r_dino_front", "w_r_dino_figure-01", "w_r_dino_back"], stock: { S: 2, M: 7, L: 5 } },
    ],
  },
  {
    slug: "arcade",
    name: "Arcade",
    concept: "Crecer era esto: seguir buscando una moneda más.",
    styles: [
      { ...menOversize, color: "Marfil", photos: ["m_o_arcade_front", "arcade_figure", "m_o_arcade_back"], stock: { M: 2, L: 10, XL: 0 } },
      { ...menRegular, color: "Marfil", photos: ["m_r_arcade_front", "arcade_figure", "m_r_arcade_back"], stock: { M: 7, L: 6, XL: 4 } },
      { ...womenRegular, color: "Marfil", photos: ["w_r_arcade_front", "arcade_figure", "w_r_arcade_back"], stock: { S: 5, M: 1, L: 6 } },
    ],
  },
  {
    slug: "gato-cono",
    name: "Gato Cono",
    concept: "El cono avisa que hay peligro. El peligro es el gato.",
    styles: [
      { ...menOversize, color: "Negro", photos: ["m_o_gato-cono_front", "w_r_gatocono_figure", "m_o_gato-cono_back"], stock: { M: 8, L: 0, XL: 5 } },
      { ...menRegular, color: "Negro", photos: ["m_r_gato-cono_front", "w_r_gatocono_figure", "m_r_gato-cono_back"], stock: { M: 4, L: 9, XL: 2 } },
      { ...womenRegular, color: "Negro", photos: ["w_r_gatocono_front", "w_r_gatocono_figure", "w_r_gatocono_back"], stock: { S: 6, M: 6, L: 6 } },
    ],
  },
  {
    slug: "surprise",
    name: "Surprise",
    concept: "Todos escondemos a alguien. Algunos lo esconden peor.",
    styles: [
      { ...menOversize, color: "Marfil", photos: ["m_o_surprise_front", "surprise_figure", "m_o_surprise_back"], stock: { M: 5, L: 5, XL: 5 } },
      { ...menRegular, color: "Marfil", photos: ["m_r_surprise_front", "surprise_figure", "m_r_surprise_back"], stock: { M: 0, L: 3, XL: 7 } },
      { ...womenRegular, color: "Marfil", photos: ["w_r_surprise_front", "surprise_figure", "w_r_surprise_back"], stock: { S: 8, M: 4, L: 2 } },
    ],
  },
  {
    slug: "jujutsu-kaisen",
    name: "Jujutsu Kaisen",
    concept: "Hasta el más fuerte termina cabiendo en una caja. Los gatos ya lo sabían.",
    styles: [
      { ...menOversize, color: "Capri", photos: ["m_o_jj_front", "m_o_jj_figure-both", "m_o_jj_back"], stock: { S: 4, M: 6, L: 6 } },
      { ...womenRegular, color: "Capri", photos: ["w_r_jj_front", "w_r_jj_figure-both", "w_r_jj_back"], stock: { S: 7, M: 3, L: 0 } },
    ],
  },
  {
    slug: "luffy-gear-5",
    name: "Luffy Gear 5",
    concept: "Nada incomoda más que alguien libre que además se ríe.",
    styles: [
      { ...menOversize, color: "Negro", photos: ["m_o_luffy_front", "w_r_luffy_figure-front", "m_o_luffy_back"], stock: { M: 6, L: 6, XL: 1 } },
      { ...menRegular, color: "Negro", photos: ["m_r_luffy_front", "w_r_luffy_figure-front", "m_r_luffy_back"], stock: { M: 5, L: 8, XL: 4 } },
      { ...womenRegular, color: "Negro", photos: ["w_r_luffy_front-1", "w_r_luffy_figure-front", "w_r_luffy_back"], stock: { S: 5, M: 5, L: 5 } },
    ],
  },
];

export function priceOf({ audience, fit }: SampleStyle): number {
  if (audience === "WOMEN") return 89_900;
  return fit === "OVERSIZE" ? 124_900 : 114_900;
}

export function detailsOf({ audience }: SampleStyle): string {
  return [
    "100% algodón peruano",
    "Serigrafía con bordes en alta densidad",
    `Tela de ${audience === "WOMEN" ? 210 : 260} g`,
  ].join("\n");
}
