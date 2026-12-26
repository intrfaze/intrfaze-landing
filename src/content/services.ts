export type Service = {
  title: string;
  priceFrom: string;
  paragraphs: [string, string];
  image: { src: string; mobileSrc?: string; alt: string };
};

// Service 01 is from the reference. 02–05 are closed there, so their copy,
// prices and images are sample content to replace.
export const services: Service[] = [
  {
    title: "Strategy & Research",
    priceFrom: "$2,400",
    paragraphs: [
      "Intrfaze Lab opens every project with an audit of your current customer journey. We identify the moments where users lose context or delay a decision, then restructure the flow so each next step feels like the obvious thing to do.\nBehavioral patterns backed by data.",
      "This approach reduces drop-offs before design even begins. It builds an environment where choosing you becomes the path of least resistance for your customer.",
    ],
    image: {
      src: "/images/service-climber.webp",
      mobileSrc: "/images/service-motion.webp",
      alt: "Climber reaching across a steep rock face",
    },
  },
  {
    title: "Design & Prototyping",
    priceFrom: "$3,200",
    paragraphs: [
      "We turn the strategy into clickable prototypes early, so you review real flows instead of static pictures.",
      "Each screen earns its place by moving the visitor one step closer to a decision.",
    ],
    image: {
      src: "/images/news-redesign.webp",
      alt: "Person in white glasses typing on a laptop",
    },
  },
  {
    title: "Development",
    priceFrom: "$4,000",
    paragraphs: [
      "Fast, accessible builds that match the approved design and stay easy to edit after handover.",
      "Performance budgets are set before the first line of code and checked at every release.",
    ],
    image: {
      src: "/images/showreel-athlete.webp",
      alt: "Silhouette of an athlete against a pale background",
    },
  },
  {
    title: "Support & Growth",
    priceFrom: "$1,200",
    paragraphs: [
      "After launch we watch how people actually use the site and turn what we learn into small, steady releases.",
      "You get one point of contact and a clear monthly plan.",
    ],
    image: {
      src: "/images/news-defaults.webp",
      alt: "White flowers with dark leaves",
    },
  },
  {
    title: "SEO",
    priceFrom: "$900",
    paragraphs: [
      "Technical foundations first: clean structure, fast pages and metadata that describes what is really there.",
      "Then content that answers the questions your customers already ask.",
    ],
    image: {
      src: "/images/strategy-portrait.webp",
      alt: "Woman in a white roll-neck walking in sunlight",
    },
  },
];
