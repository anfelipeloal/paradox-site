const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

// Colombia is always UTC-5: it has no daylight saving time.
const COLOMBIA_OFFSET = -5 * HOUR;

/** Counts calendar days in Colombia, so a new day starts at local midnight wherever the server is. */
export function colombianDayNumber(instant: Date): number {
  return Math.floor((instant.getTime() + COLOMBIA_OFFSET) / DAY);
}
