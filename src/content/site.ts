export const site = {
  name: "Intrfaze Lab",
  wordmark: "INTRFAZE®",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Conversion-first design and development studio. Strategy, design and engineering in a single high-performance loop.",
  phone: { label: "+44 20 7946 0123", href: "tel:+442079460123" },
  email: "intrfaze@gmail.com",
  address: "124 City Road, London, EC1V 2NX",
  timeZone: "Europe/London",
  hours: ["Mon–Fri: 09:00 – 18:00", "Sat: 10:00 – 16:00"],
  availability: { month: "Apr", total: 6, taken: 4 },
  /** Add profile URLs to turn the footer icons into links. */
  social: { x: null, instagram: null } as Record<"x" | "instagram", string | null>,
  credits: {
    builtWith: "Built in Framer",
    createdBy: { name: "Anatolii Dmitrienko", image: "/images/creator.webp" },
  },
};

export const people = {
  anna: { name: "Anna Schneider", image: "/images/anna-schneider.webp" },
  jennifer: { name: "Jennifer Peterson", image: "/images/jennifer-peterson.webp" },
};
