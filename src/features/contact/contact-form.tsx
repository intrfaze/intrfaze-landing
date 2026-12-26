"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Chevron } from "@/components/ui/icons";
import { findPlan, type PlanId } from "@/content/pricing";
import { site } from "@/content/site";
import { routes } from "@/lib/routes";
import { projectTypes, validateContact, type ContactErrors } from "./schema";
import { submitContact } from "./submit";

type FormState =
  | { phase: "idle" | "sending" | "sent" }
  | { phase: "error"; message: string };

const fieldClass =
  "h-[54px] w-full border border-dark-border bg-transparent px-4 text-card text-white placeholder:text-on-dark-faint focus-visible:border-white aria-invalid:border-danger tablet:h-15 tablet:px-5 tablet:text-body";

type FieldProps = { id: string; label: string; error?: string; children: ReactNode };

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2.5 block text-right text-micro text-on-dark-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-label text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const describe = (id: string, error?: string) => ({
  id,
  name: id,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function ContactForm({ planId }: { planId?: PlanId }) {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>({ phase: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const plan = findPlan(planId);

  function showErrors(next: ContactErrors) {
    setErrors(next);
    setState({ phase: "idle" });
    const first = Object.keys(next)[0];
    form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    const check = validateContact(payload);
    if (!check.ok) return showErrors(check.errors);

    setErrors({});
    setState({ phase: "sending" });
    const result = await submitContact(payload);
    if (result.status === "invalid") return showErrors(result.errors);
    if (result.status === "error") return setState({ phase: "error", message: result.message });
    form.current?.reset();
    setState({ phase: "sent" });
  }

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="space-y-[15px] tablet:space-y-6">
      {plan && (
        <p className="text-body">
          Selected plan: {plan.name}, {plan.price} per month
          <input type="hidden" name="plan" value={plan.id} />
        </p>
      )}
      <Field id="name" label="Name" error={errors.name}>
        <input
          {...describe("name", errors.name)}
          type="text"
          autoComplete="name"
          placeholder="Alex Johnson"
          required
          className={fieldClass}
        />
      </Field>
      <Field id="email" label="Your email address" error={errors.email}>
        <input
          {...describe("email", errors.email)}
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
          required
          className={fieldClass}
        />
      </Field>
      <Field id="projectType" label="What are you looking for?" error={errors.projectType}>
        <div className="relative">
          <select
            {...describe("projectType", errors.projectType)}
            defaultValue={projectTypes[0].value}
            className={`${fieldClass} appearance-none pr-12 max-tablet:text-body *:text-ink`}
          >
            {projectTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <Chevron className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2" />
        </div>
      </Field>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col gap-[17px] tablet:flex-row tablet:items-center tablet:gap-3 tablet:pt-4">
        <button
          type="submit"
          disabled={state.phase === "sending"}
          className="h-12.5 bg-white px-5 text-note text-ink uppercase transition-colors hover:bg-signal disabled:opacity-60 tablet:text-label"
        >
          {state.phase === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="max-w-[175px] text-label text-on-dark-muted">
          By submitting, you agree to our{" "}
          <Link href={routes.terms} className="text-white hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href={routes.privacy} className="text-white hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
      <div role="status" className="-mt-[15px] text-body *:mt-5 tablet:-mt-6">
        {state.phase === "sent" && <p>Message sent. We&apos;ll reply within two business hours.</p>}
        {state.phase === "error" && (
          <p className="text-danger">
            {state.message}{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
