export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: { src: string; alt: string };
};

// The first story is from the reference. The others are placeholders that let
// the carousel work: replace them with real, approved client quotes.
export const testimonials: Testimonial[] = [
  {
    quote:
      "We launched in two weeks and had paying customers by week three. I've worked with agencies that took months to deliver half of this.",
    name: "Sophie Andersen",
    role: "Co-founder",
    image: {
      src: "/images/testimonial-sophie.webp",
      alt: "Portrait of Sophie Andersen",
    },
  },
  {
    quote:
      "Sample story: replace this text with an approved quote from your second client before launch.",
    name: "Client name",
    role: "Role",
    image: { src: "/images/news-bounce.webp", alt: "Placeholder portrait" },
  },
  {
    quote:
      "Sample story: replace this text with an approved quote from your third client before launch.",
    name: "Client name",
    role: "Role",
    image: { src: "/images/strategy-portrait.webp", alt: "Placeholder portrait" },
  },
];
