export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  body: string[];
  image: { src: string; alt: string; width: number; height: number } | null;
};

// Titles and dates are from the desktop reference; article text is sample copy.
export const posts: Post[] = [
  {
    slug: "why-most-redesigns-fail",
    title: "Why most redesigns fail — and what to do instead",
    excerpt: "A new look rarely fixes an old problem. Start with the decision your visitor is trying to make.",
    date: "2026-02-05",
    body: [
      "Most redesigns begin with how the site looks. The trouble usually sits deeper, in what the page asks people to decide and when.",
      "Before changing anything, write down the one action each page exists for. If the team cannot agree on it, the visitor will not find it either.",
      "Then change one step at a time and watch what happens. Small, measured releases beat a single dramatic launch.",
    ],
    image: {
      src: "/images/news-redesign.webp",
      alt: "Person in white glasses typing on a laptop",
      width: 354,
      height: 469,
    },
  },
  {
    slug: "the-one-metric-that-predicts-conversion",
    title: "The one metric that actually predicts whether your site will convert",
    excerpt: "Time to first meaningful action says more than time on page.",
    date: "2026-01-12",
    body: [
      "Time on page can mean interest or confusion. It does not tell you which.",
      "Time to first meaningful action is clearer: how long until someone does the thing the page was built for?",
      "Shorten that interval and the rest of the funnel gets easier to read.",
    ],
    image: null,
  },
  {
    slug: "how-we-cut-bounce-rate",
    title: "How we cut bounce rate by 34% with one layout change",
    excerpt: "We moved the answer above the pitch.",
    date: "2026-01-12",
    body: [
      "Visitors arrived with a question and met a slogan. The answer was two screens further down.",
      "We swapped the order: the answer first, the pitch second, and left everything else alone.",
      "Changing one thing at a time is slower, but you know exactly what worked.",
    ],
    image: {
      src: "/images/news-bounce.webp",
      alt: "Woman in a black suit crouching in a photo studio",
      width: 354,
      height: 527,
    },
  },
  {
    slug: "small-defaults-big-outcomes",
    title: "Small defaults, big outcomes: lessons from behavioral design",
    excerpt: "Most people keep the option you chose for them. Choose carefully.",
    date: "2025-12-15",
    body: [
      "A default is a recommendation, whether you meant it as one or not.",
      "Pick the option that serves most visitors, say why it is selected and make it easy to change.",
      "A default that helps only the business is noticed sooner or later, and it costs trust.",
    ],
    image: {
      src: "/images/news-defaults.webp",
      alt: "White flowers with dark leaves",
      width: 704,
      height: 622,
    },
  },
];

export const findPost = (slug: string) => posts.find((post) => post.slug === slug);
