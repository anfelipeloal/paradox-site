import type { Seeder } from "../run-seeders";

const brandStatements = [
  "No es solo ropa. Son ideas que se llevan puestas.",
  "Nos tomamos en serio las ideas, no a nosotros.",
  "La realidad tiene un sentido del humor extraño.",
];

const seed: Seeder = async (db) => {
  for (const [position, text] of brandStatements.entries()) {
    await db.brandStatement.upsert({
      where: { position },
      create: { position, text },
      update: { text },
    });
  }
};

export default seed;
