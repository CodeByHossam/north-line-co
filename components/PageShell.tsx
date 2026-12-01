import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import type { SiteRoute } from "@/lib/site";

type PageShellProps = {
  current: SiteRoute;
  children: ReactNode;
};

export function PageShell({ current, children }: PageShellProps) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader current={current} />
      <main id="main">{children}</main>
      <SiteFooter current={current} />
    </>
  );
}
