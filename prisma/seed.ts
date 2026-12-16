import "dotenv/config";
import { createDatabase } from "@/server/database";

const brandStatements = [
  "No es solo ropa. Son ideas que se llevan puestas.",
  "Nos tomamos en serio las ideas, no a nosotros.",
  "La realidad tiene un sentido del humor extraño.",
];

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is not set. See the README.");

const db = createDatabase(databaseUrl);
try {
  for (const [position, text] of brandStatements.entries()) {
    await db.brandStatement.upsert({
      where: { position },
      create: { position, text },
      update: { text },
    });
  }
} finally {
  await db.$disconnect();
}
