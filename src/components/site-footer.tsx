import { Link } from "@tanstack/react-router";

import { HowItWorks } from "@/components/how-it-works";

const COPYRIGHT_YEAR = 2026;

const Dot = () => <span aria-hidden="true">·</span>;

/** Every page ends on the copyright and the site's links; the report adds How it works above them. */
export const SiteFooter = ({ methodology }: { methodology: boolean }) => (
  <footer className="flex flex-col gap-4">
    {methodology && <HowItWorks />}
    <div className="text-muted-foreground flex flex-wrap items-baseline gap-x-2 text-sm">
      <span>© {COPYRIGHT_YEAR} Humantaste</span>
      <Dot />
      <nav
        aria-label="Site information"
        className="flex items-baseline gap-x-2"
      >
        <Link className="text-link" to="/contact">
          Contact
        </Link>
        <Dot />
        <Link className="text-link" to="/privacy">
          Privacy
        </Link>
      </nav>
    </div>
  </footer>
);
