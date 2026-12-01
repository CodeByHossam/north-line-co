import Link from "next/link";
import { Brand } from "./Brand";
import { companyDetails } from "@/lib/content";
import { IMAGE_CREDITS_HREF, type SiteRoute } from "@/lib/site";

type FooterLink = {
  href: string;
  label: string;
};

type SiteFooterProps = {
  current: SiteRoute;
};

const footerGroups: readonly { title: string; links: readonly FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/projects", label: "Projects" },
      { href: "/process", label: "Process" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/safety", label: "Safety & Quality" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Site notes",
    links: [
      { href: IMAGE_CREDITS_HREF, label: "Image credits" },
    ],
  },
];

export function SiteFooter({ current }: SiteFooterProps) {
  return (
    <footer className="border-t border-tectonic-highest bg-tectonic-low text-tectonic-on">
      <div className="container-shell py-16 md:py-16">
        <div className="grid gap-10 border-b border-tectonic-high pb-12 md:grid-cols-[1.5fr_repeat(3,1fr)] md:gap-8">
          <div>
            <Brand tone="onDark" />
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-tectonic-secondary">
              {companyDetails.legalName}. Demonstration site using owner-supplied
              company details. Real project records and contact methods are still
              pending.
            </p>
            <p className="mt-4 font-mono text-xs text-tectonic-secondary">
              Reg. {companyDetails.registration} · {companyDetails.addressLines[2]}
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={`Footer: ${group.title}`}>
              <h2 className="font-body text-sm font-semibold text-tectonic-on">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-1">
                {group.links.map((item) => (
                  <li key={`${group.title}-${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={item.href === current ? "page" : undefined}
                      className="inline-flex min-h-11 items-center text-sm text-tectonic-secondary no-underline transition-colors duration-base ease-crisp hover:text-tectonic-on aria-[current=page]:font-semibold aria-[current=page]:text-tectonic-on aria-[current=page]:underline aria-[current=page]:decoration-action aria-[current=page]:underline-offset-8"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-tectonic-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>Demonstration build · no invented company claims published.</p>
          <p>
            Photography: licensed stand-ins ·{" "}
            <Link
              href={IMAGE_CREDITS_HREF}
              prefetch={false}
              className="inline-flex min-h-11 items-center font-semibold text-tectonic-on no-underline underline-offset-8 hover:underline"
            >
              View credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
