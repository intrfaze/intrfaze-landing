import Image from "next/image";
import { cn } from "@/lib/cn";

export function Avatar({ src, size, className }: { src: string; size: number; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={size * 2}
      height={size * 2}
      style={{ width: size, height: size }}
      className={cn("shrink-0 rounded-full object-cover object-top", className)}
    />
  );
}

/** Name, role and company, as used beside portraits. */
export function Byline({ name, muted }: { name: string; muted: string }) {
  return (
    <p className="text-body">
      {name}
      <span className={cn("mt-1 block text-micro", muted)}>Head of Sales at</span>
      <span className="block text-note">Intrfaze®</span>
    </p>
  );
}
