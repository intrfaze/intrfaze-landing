import Link from "next/link";
import { LogoMark } from "@/components/ui/icons";
import { site } from "@/content/site";
import { routes } from "@/lib/routes";

export function Logo() {
  return (
    <Link href={routes.home} aria-label={`${site.name}, home`} className="inline-flex items-center gap-3.5">
      <LogoMark className="h-6 w-auto max-tablet:h-6.5" />
      <span className="text-card font-bold">{site.wordmark}</span>
    </Link>
  );
}
