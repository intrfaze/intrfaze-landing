import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { StatusScreen } from "@/components/ui/status-screen";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      title="Page not found."
      message="The address may be mistyped, or the page may have moved."
    >
      <ButtonLink href={routes.home} variant="outline">
        Back to home
      </ButtonLink>
      <ButtonLink href={routes.works} variant="outline">
        See our works
      </ButtonLink>
    </StatusScreen>
  );
}
