import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/content/projects";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
  showLabels?: boolean;
}

const links = [
  {
    label: "LinkedIn",
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    href: profile.github,
    Icon: Github,
  },
  {
    label: "WhatsApp",
    href: profile.whatsappHref,
    Icon: MessageCircle,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
];

export function SocialLinks({
  className,
  iconClassName,
  showLabels = false,
}: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full border border-line px-3 py-2.5 text-muted transition-colors hover:border-accent hover:text-accent",
              showLabels && "px-4 text-xs",
              iconClassName,
            )}
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
            {showLabels ? <span className="hidden sm:inline">{label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
