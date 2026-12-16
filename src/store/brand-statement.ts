import type { StoreDependencies } from ".";
import { colombianDayNumber } from "./colombian-day";

export async function getBrandStatementOfTheDay({
  db,
  clock,
}: Pick<StoreDependencies, "db" | "clock">): Promise<string | null> {
  const statements = await db.brandStatement.findMany({ orderBy: { position: "asc" } });
  if (statements.length === 0) return null;

  return statements[colombianDayNumber(clock.now()) % statements.length]?.text ?? null;
}
