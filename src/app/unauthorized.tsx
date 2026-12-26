import { ButtonLink } from "@/components/ui/button-link";
import { StatusScreen } from "@/components/ui/status-screen";
import { routes } from "@/lib/routes";

/** Rendered by unauthorized(). No route calls it yet: the site has no accounts. */
export default function Unauthorized() {
  return (
    <StatusScreen
      code="401"
      title="Sign in first."
      message="You need to be signed in to open this page."
    >
      <ButtonLink href={routes.home} variant="outline">
        Back to home
      </ButtonLink>
    </StatusScreen>
  );
}
