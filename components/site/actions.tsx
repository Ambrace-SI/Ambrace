import { CONTACT, appUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * The site's two actions. Try now is the only Ember thing in a section; every
 * other action is a quiet outline.
 */

const action =
  "inline-flex min-h-13 items-center justify-center rounded-full px-7 text-center font-medium transition-transform hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export const quietAction = cn(action, "border");

export function TryNow() {
  return (
    <a href={appUrl()} className={cn(action, "bg-ember text-ember-foreground")}>
      Try now
    </a>
  );
}

export function BookSchoolDemo() {
  return (
    <a
      href={`mailto:${CONTACT.business}?subject=${encodeURIComponent("Ambrace demo for our school")}`}
      className={quietAction}
    >
      Book a school demo
    </a>
  );
}
