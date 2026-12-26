type WorkImage = { src: string; alt: string; width: number; height: number };

export type Work = {
  slug: string;
  title: string;
  disciplines: string[];
  year: number;
  summary: string;
  body: string[];
  image: WorkImage;
  /** How the image is reused behind the card on the home page. */
  backdrop: { blurred: boolean; mobileSrc?: string };
};

// Titles, disciplines, years and order are from the references. Summaries and
// body text are sample copy. The home page shows every project in this list.
export const works: Work[] = [
  {
    slug: "box-mode",
    title: "Box Mode",
    disciplines: ["Branding", "Development"],
    year: 2026,
    summary: "A packaging system that stays recognisable from any side of the box.",
    body: [
      "One mark, one board stock and one rule for placement keep every carton consistent.",
      "The same grid drives the online store, so the product page and the parcel feel like one object.",
    ],
    image: {
      src: "/images/work-box-mode.webp",
      alt: "Rows of kraft cardboard boxes printed with a bold letter M",
      width: 1198,
      height: 684,
    },
    backdrop: { blurred: true },
  },
  {
    slug: "nomad-stays",
    title: "Nomad Stays",
    disciplines: ["Web Design", "Development"],
    year: 2026,
    summary: "A booking site for people who live out of one bag.",
    body: [
      "Guests choose a place by how it feels, so each listing opens with mood before detail.",
      "Everything else steps back: one typeface, one column and no decoration.",
    ],
    image: {
      src: "/images/work-nomad-stays.webp",
      alt: "Figure in black seen through ribbed glass against teal",
      width: 1194,
      height: 537,
    },
    backdrop: { blurred: false, mobileSrc: "/images/work-nomad-stays-portrait.webp" },
  },
  {
    slug: "we-run-brand",
    title: "We Run Brand",
    disciplines: ["Web Design", "Branding"],
    year: 2026,
    summary: "A campaign site for a running label, built around motion and speed.",
    body: [
      "The brief was to make the site feel like the first kilometre of a run: quick to start and hard to stop.",
      "We led with a single athlete, stripped the palette to greyscale and let oversized type move behind the product.",
    ],
    image: {
      src: "/images/work-we-run-brand.webp",
      alt: "Runner in a white T-shirt mid-stride",
      width: 1198,
      height: 684,
    },
    backdrop: { blurred: true },
  },
];

export const findWork = (slug: string) => works.find((work) => work.slug === slug);
