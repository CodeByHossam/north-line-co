import { companyDetails, publicRoutes } from "./content";

export const SITE_NAME = companyDetails.tradingName;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:4173";
export const IMAGE_CREDITS_HREF = "/docs/IMAGE-CREDITS.md";

export const navigation = publicRoutes;

export type SiteRoute = (typeof navigation)[number]["href"];

export const headerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
] as const satisfies readonly { href: SiteRoute; label: string }[];
