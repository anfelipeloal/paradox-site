import "dotenv/config";
import { connectDatabase } from "@/server/database";
import { seedCatalog } from "./sample/seed-catalog";

const brandStatements = [
  "No es solo ropa. Son ideas que se llevan puestas.",
  "Nos tomamos en serio las ideas, no a nosotros.",
  "La realidad tiene un sentido del humor extraño.",
];

const db = connectDatabase();
try {
  for (const [position, text] of brandStatements.entries()) {
    await db.brandStatement.upsert({
      where: { position },
      create: { position, text },
      update: { text },
    });
  }
  await seedCatalog(db);
} finally {
  await db.$disconnect();
}
