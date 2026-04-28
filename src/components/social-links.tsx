import Link from "next/link";
import { SOCIAL_LINKS } from "@/constants/personal";

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-4">
      {SOCIAL_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted-foreground transition hover:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
