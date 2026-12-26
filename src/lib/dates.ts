const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-01-12" -> "12 Jan 2026" (uppercased in CSS). */
export const formatDate = (iso: string) =>
  formatter.format(new Date(`${iso}T00:00:00Z`)).replace("Sept", "Sep");
