import { SOCIALS } from "@/lib/site";

/** The four social pages as round icon buttons, each named for its site. */
export function SocialLinks() {
  return (
    <ul className="flex gap-2.5">
      {SOCIALS.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ambrace on ${social.name}`}
            className="flex size-11 items-center justify-center rounded-full border transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-[18px]"
            >
              <path d={social.icon} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
