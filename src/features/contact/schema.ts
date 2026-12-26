export const projectTypes = [
  { value: "new-website", label: "I need a new website" },
  { value: "redesign", label: "I need a redesign" },
  { value: "seo", label: "I need SEO support" },
  { value: "other", label: "Something else" },
] as const;

export type ContactMessage = {
  name: string;
  email: string;
  projectType: string;
  plan: string | null;
};

export type ContactErrors = Partial<Record<"name" | "email" | "projectType", string>>;

type ValidationResult =
  | { ok: true; data: ContactMessage }
  | { ok: false; errors: ContactErrors };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const planIds = ["foundation", "growth", "scale"];

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Shared by the form and the API route, so both apply the same rules. */
export function validateContact(input: Record<string, unknown>): ValidationResult {
  const name = text(input.name);
  const email = text(input.email);
  const projectType = text(input.projectType);
  const plan = text(input.plan);
  const errors: ContactErrors = {};

  if (!name) errors.name = "Enter your name.";
  else if (name.length > 100) errors.name = "Use 100 characters or fewer.";

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 254 || !emailPattern.test(email)) {
    errors.email = "Enter an email like name@example.com.";
  }

  if (!projectTypes.some((type) => type.value === projectType)) {
    errors.projectType = "Choose an option from the list.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: { name, email, projectType, plan: planIds.includes(plan) ? plan : null },
  };
}
