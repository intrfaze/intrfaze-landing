export const plans = [
  {
    id: "foundation",
    name: "Foundation",
    description: "A solid site built on proven structure. Launch-ready, no\u00a0extras.",
    price: "$4,800",
    featured: false,
  },
  {
    id: "growth",
    name: "Growth",
    description: "Strategy, copy guidance, and a site built to convert.",
    price: "$9,600",
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    description: "End-to-end digital infrastructure.",
    price: "$15,900",
    featured: false,
  },
] as const;

export type Plan = (typeof plans)[number];
export type PlanId = Plan["id"];

export const findPlan = (id: unknown): Plan | undefined =>
  plans.find((plan) => plan.id === id);

/** true = included, false = not included, string = amount. */
export type FeatureValue = boolean | string;

export type PricingFeature = {
  name: string;
  hint?: string;
  values: Record<PlanId, FeatureValue>;
};

const row = (
  name: string,
  foundation: FeatureValue,
  growth: FeatureValue,
  scale: FeatureValue,
  hint?: string,
): PricingFeature => ({ name, hint, values: { foundation, growth, scale } });

// "Copywriting support" appears twice in the reference and is kept as shown.
export const pricingFeatures: PricingFeature[] = [
  row("Strategy & behavioral audit", true, true, true, "A review of how visitors move through your current site and where they hesitate."),
  row("Number of pages", "Up to 5", "Up to 12", "Unlimited"),
  row("Conversion wireframes", false, false, true),
  row("Copywriting support", false, "Direction", "Full"),
  row("Brand identity system", false, false, true, "Logo, type, colour and usage rules, delivered as an editable library."),
  row("Copywriting support", "Basic", "Advanced", "Advanced + reports"),
  row("A/B testing setup", false, true, true),
  row("Timeline", "3–4 weeks", "5–7 weeks", "Custom"),
  row("Ongoing support", false, true, true),
];
