export type Day = { key: string; label: string; messages: number; signups: number };

const keyFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
const labelFormat = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });
const DAY_MS = 24 * 60 * 60 * 1000;

/** Counts per calendar day in India, oldest first, including days with nothing. */
export function dailyActivity(messages: string[], signups: string[], days: number, now = new Date()): Day[] {
  const result: Day[] = [];
  for (let back = days - 1; back >= 0; back--) {
    const date = new Date(now.getTime() - back * DAY_MS);
    result.push({ key: keyFormat.format(date), label: labelFormat.format(date), messages: 0, signups: 0 });
  }
  const byKey = new Map(result.map((day) => [day.key, day]));
  for (const [list, field] of [[messages, "messages"], [signups, "signups"]] as const) {
    for (const createdAt of list) {
      const day = byKey.get(keyFormat.format(new Date(createdAt)));
      if (day) day[field] += 1;
    }
  }
  return result;
}
