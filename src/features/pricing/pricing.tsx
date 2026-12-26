"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { DisplayHeading } from "@/components/ui/display-heading";
import { Check } from "@/components/ui/icons";
import {
  findPlan,
  plans,
  pricingFeatures,
  type FeatureValue,
  type Plan,
  type PlanId,
  type PricingFeature,
} from "@/content/pricing";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

function Value({ value }: { value: FeatureValue }) {
  if (value === true) {
    return (
      <>
        <Check />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <span className="text-on-dark-faint">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return value;
}

function Price({ plan }: { plan: Plan }) {
  return (
    <span className="text-title">
      {plan.price} <span className="text-micro text-on-dark-muted uppercase">/month</span>
    </span>
  );
}

/** Mobile only: the reference shows "?" help next to two features. */
function FeatureHint({ feature }: { feature: PricingFeature }) {
  if (!feature.hint) return null;
  return (
    <details className="relative tablet:hidden">
      <summary
        aria-label={`About ${feature.name}`}
        className="relative grid size-[18px] list-none place-items-center rounded-full border border-dark-border text-micro before:absolute before:-inset-1 [&::-webkit-details-marker]:hidden"
      >
        ?
      </summary>
      <p className="absolute top-6 right-0 z-10 w-44 border border-dark-border bg-ink p-3 text-label">
        {feature.hint}
      </p>
    </details>
  );
}

type PlanTabsProps = { selected: PlanId; onSelect: (id: PlanId) => void };

function PlanTabs({ selected, onSelect }: PlanTabsProps) {
  return (
    <div className="tablet:hidden">
      <div role="group" aria-label="Choose a plan" className="mt-[31px] flex gap-2.5">
        {plans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            aria-pressed={plan.id === selected}
            onClick={() => onSelect(plan.id)}
            className="h-[25px] border border-dark-border px-2 text-label uppercase aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink"
          >
            {plan.name}
          </button>
        ))}
      </div>
      <p className="mt-5.5 max-w-[240px] text-label text-on-dark-muted uppercase">
        {findPlan(selected)?.description}
      </p>
    </div>
  );
}

export function Pricing() {
  const [selected, setSelected] = useState<PlanId>("foundation");
  // Below the tablet breakpoint only the selected plan's column is displayed.
  const column = (id: PlanId) => (id === selected ? "" : "max-tablet:hidden");

  return (
    <div className="px-gutter pt-[49px] pb-[49px] tablet:pt-[69px] tablet:pb-[100px]">
      <DisplayHeading id="pricing-title" className="tablet:ml-[50%]">
        Pricing.
      </DisplayHeading>
      <PlanTabs selected={selected} onSelect={setSelected} />

      <table className="mt-6 w-full table-fixed border-collapse text-left tablet:mt-15">
        <caption className="sr-only">What each plan includes</caption>
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="w-1/2 pb-4 text-label font-medium text-on-dark-muted uppercase tablet:pb-5">
              Feature
            </th>
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={cn("pb-4 font-medium tablet:w-1/6 tablet:pb-5", column(plan.id))}
              >
                <span className="flex flex-col justify-between tablet:h-[165px]">
                  <span className="max-tablet:sr-only">
                    <span className="block text-title">{plan.name}</span>
                    <span className="mt-3.5 block max-w-[210px] pr-2 text-label text-on-dark-muted uppercase">
                      {plan.description}
                    </span>
                  </span>
                  <Price plan={plan} />
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pricingFeatures.map((feature, index) => (
            <tr
              key={`${feature.name}-${index}`}
              className="h-[50px] border-t border-dark-line tablet:h-[53px]"
            >
              <th scope="row" className="pr-3 text-row font-medium">
                <span className="flex items-center justify-between gap-2">
                  <span className="max-w-[155px] tablet:max-w-none">{feature.name}</span>
                  <FeatureHint feature={feature} />
                </span>
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className={cn("text-body", column(plan.id))}>
                  <Value value={feature.values[plan.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            {plans.map((plan) => (
              <td key={plan.id} className={cn("pt-2.5 tablet:pt-[35px]", column(plan.id))}>
                <ButtonLink
                  href={routes.contactWithPlan(plan.id)}
                  variant={plan.featured ? "signal" : "outline"}
                  className="max-tablet:w-full"
                >
                  Get started<span className="sr-only"> with {plan.name}</span>
                </ButtonLink>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
