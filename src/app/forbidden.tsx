import { ButtonLink } from "@/components/ui/button-link";
import { StatusScreen } from "@/components/ui/status-screen";
import { routes } from "@/lib/routes";

/** Rendered by forbidden(). No route calls it yet: the site has no accounts. */
export default function Forbidden() {
  return (
    <StatusScreen
      code="403"
      title="No access."
      message="Your account doesn't have permission to open this page."
    >
      <ButtonLink href={routes.contact} variant="outline">
        Contact us
      </ButtonLink>
    </StatusScreen>
  );
}
