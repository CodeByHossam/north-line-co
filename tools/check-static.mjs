import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

const root = resolve(process.cwd());
const outputDir = resolve(root, "out");
const pages = [
  "index.html",
  "services.html",
  "projects.html",
  "process.html",
  "safety.html",
  "about.html",
  "contact.html",
  "faq.html",
];
const failures = [];
const passes = [];

function check(condition, label, detail = "") {
  if (condition) {
    passes.push(label);
    return;
  }

  failures.push(`${label}${detail ? ` — ${detail}` : ""}`);
}

async function isFile(path) {
  const info = await stat(path).catch(() => null);
  return info?.isFile() ?? false;
}

function attributes(html, tag, attr) {
  const pattern = new RegExp(`<${tag}\\b[^>]*\\b${attr}="([^"]+)"`, "gi");
  return [...html.matchAll(pattern)].map((match) => match[1]);
}

function ids(html) {
  return new Set([...html.matchAll(/\sid="([^"]+)"/gi)].map((match) => match[1]));
}

function isExternal(href) {
  return /^(https?:|mailto:|tel:|data:|javascript:)/i.test(href);
}

async function resolveBuiltTarget(href, sourcePage) {
  const [filePart, hash = ""] = href.split("#");
  let base;

  if (!filePart && hash) {
    base = resolve(outputDir, sourcePage);
  } else if (!filePart || filePart === "/") {
    base = resolve(outputDir, "index.html");
  } else {
    base = resolve(outputDir, filePart.replace(/^\/+/, ""));
  }

  const candidates = [base];

  if (!extname(base)) {
    candidates.push(`${base}.html`);
  }

  candidates.push(join(base, "index.html"));

  for (const candidate of candidates) {
    if (await isFile(candidate)) {
      return { path: candidate, hash };
    }
  }

  return { path: null, hash };
}

const htmlCache = new Map();

async function readHtml(path) {
  if (!htmlCache.has(path)) {
    htmlCache.set(path, await readFile(path, "utf8"));
  }

  return htmlCache.get(path);
}

for (const page of pages) {
  const htmlPath = resolve(outputDir, page);
  const exists = await isFile(htmlPath);

  check(exists, `${page}: static export exists`);
  if (!exists) {
    continue;
  }

  const html = await readHtml(htmlPath);
  const pageIds = ids(html);

  check((html.match(/<h1\b/gi) || []).length === 1, `${page}: exactly one h1`);
  check(/<title>[^<]+\w[^<]*<\/title>/i.test(html), `${page}: non-empty title`);
  check(
    /<meta name="description" content="[^"]{40,}"/i.test(html),
    `${page}: useful meta description`,
  );
  check(/<main id="main">/.test(html), `${page}: main landmark`);
  check(
    /<nav\b[^>]*aria-label="Primary"/.test(html),
    `${page}: labelled primary navigation`,
  );
  check(
    /<a\b(?=[^>]*\bhref="#main")(?=[^>]*\bclass="[^"]*\bskip-link\b[^"]*")[^>]*>/i.test(
      html,
    ),
    `${page}: skip link to main`,
  );
  check(
    /aria-current="page"/.test(html),
    `${page}: current navigation item marked`,
  );
  check(/<link[^>]+rel="canonical"/i.test(html), `${page}: canonical URL`);
  check(/property="og:title"/i.test(html), `${page}: Open Graph title`);
  check(/name="twitter:card"/i.test(html), `${page}: Twitter card`);
  check(
    /<meta name="theme-color" content="#0b2545"/i.test(html),
    `${page}: approved theme colour`,
  );
  check(!/<form\b/i.test(html), `${page}: no contact form`);
  check(
    !/<a\b[^>]*\bhref="(?:mailto:|tel:)/i.test(html),
    `${page}: no invented phone or email links`,
  );
  check(
    !/(googletagmanager|plausible|segment\.com)/i.test(html),
    `${page}: no analytics integration`,
  );

  const hrefs = [...new Set(attributes(html, "a", "href"))];

  for (const href of hrefs) {
    if (isExternal(href)) {
      continue;
    }

    const target = await resolveBuiltTarget(href, page);
    check(Boolean(target.path), `${page}: link target exists (${href})`);

    if (!target.path) {
      continue;
    }

    if (target.hash) {
      const targetHtml = await readHtml(target.path);
      check(
        ids(targetHtml).has(target.hash),
        `${page}: fragment target exists (${href})`,
      );
    }
  }

  const imageSources = [...new Set(attributes(html, "img", "src"))];

  for (const src of imageSources) {
    if (isExternal(src)) {
      continue;
    }

    check(
      await isFile(resolve(outputDir, src.replace(/^\/+/, ""))),
      `${page}: image exists (${src})`,
    );
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    check(/\salt="[^"]*"/i.test(tag), `${page}: image has alt text`);
    check(
      /\bwidth="\d+"/i.test(tag) && /\bheight="\d+"/i.test(tag),
      `${page}: image has intrinsic dimensions`,
    );
  }
}

async function collectCssFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(
    () => [],
  );
  const files = [];

  for (const entry of entries) {
    const path = resolve(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectCssFiles(path)));
    } else if (entry.isFile() && entry.name.endsWith(".css")) {
      files.push(path);
    }
  }

  return files;
}

const cssFiles = await collectCssFiles(resolve(outputDir, "_next/static"));
check(cssFiles.length > 0, "export contains a Tailwind CSS bundle");

let css = "";
for (const file of cssFiles) {
  css += await readFile(file, "utf8");
}

check(!/transition:\s*all/i.test(css), "CSS has no transition:all");
check(
  !/linear-gradient|radial-gradient/i.test(css),
  "CSS has no decorative gradients",
);
check(/prefers-reduced-motion/.test(css), "CSS respects prefers-reduced-motion");
check(/:focus-visible/.test(css), "CSS defines visible keyboard focus");

const paletteSource = await readFile(resolve(root, "tailwind.config.ts"), "utf8");
const approvedHexes = [
  "#f4f2ec",
  "#fffdf8",
  "#e6e2d6",
  "#6a6a60",
  "#5c5c53",
  "#c4c8c0",
  "#262521",
  "#111111",
  "#0b2545",
  "#173457",
  "#06162b",
  "#f6f3ea",
  "#c6d0da",
  "#e85d04",
  "#f47c2a",
];

for (const hex of approvedHexes) {
  check(
    paletteSource.toLowerCase().includes(hex),
    `Tailwind theme contains approved token ${hex}`,
  );
}

check(
  !/#b44a17|#16211f|#f4f1e8|#8a3810|#ffb25a/i.test(paletteSource),
  "Tailwind theme has no superseded palette tokens",
);

const actionBlock = paletteSource.match(/action:\s*\{([^}]+)\}/i)?.[1] ?? "";
const actionHexes = [...actionBlock.matchAll(/#[0-9a-f]{6}/gi)].map((match) =>
  match[0].toLowerCase(),
);
check(
  actionHexes.length === 3 &&
    actionHexes.includes("#e85d04") &&
    actionHexes.includes("#f47c2a") &&
    actionHexes.includes("#111111"),
  "action colour uses element, hover, and borrowed dark-text shades only",
);

const mockupDir = resolve(root, "docs/ui-ux/mockups");
const mockupFiles = (await readdir(mockupDir).catch(() => [])).filter((file) =>
  file.endsWith(".html"),
);
const allowedMockups = [
  "ENH-01-modern-construction-before-after.html",
  "ENH-02-home-before-after-mockup.html",
  "ENH-03-home-desktop-type-mockup.html",
  "ENH-04-home-split-scope-work-mockup.html",
  "ENH-05-all-pages-tectonic-mockup.html",
  "home-D1B3-construction-orange-deep-navy.html",
];
check(
  mockupFiles.length === allowedMockups.length &&
    allowedMockups.every((file) => mockupFiles.includes(file)),
  "only the approved D1B3 reference and ENH-01/ENH-02/ENH-03/ENH-04/ENH-05 review mockups are retained",
);

for (const mockupFile of mockupFiles) {
  const mockupHtml = await readFile(resolve(mockupDir, mockupFile), "utf8");
  for (const src of attributes(mockupHtml, "img", "src")) {
    check(
      await isFile(resolve(mockupDir, src.replace(/^\/+/, ""))),
      `mockup asset exists (${src})`,
    );
  }
}

const sourceFiles = [
  "app/layout.tsx",
  "app/page.tsx",
  "app/services/page.tsx",
  "app/projects/page.tsx",
  "app/process/page.tsx",
  "app/safety/page.tsx",
  "app/about/page.tsx",
  "app/contact/page.tsx",
  "app/faq/page.tsx",
  "components/SiteHeader.tsx",
  "components/SiteFooter.tsx",
  "components/CompanyDetails.tsx",
  "components/FaqList.tsx",
  "lib/content.ts",
];

for (const file of sourceFiles) {
  check(await isFile(resolve(root, file)), `source file exists (${file})`);
}

const headerSource = await readFile(
  resolve(root, "components/SiteHeader.tsx"),
  "utf8",
);
check(
  !/\bsticky\b|\bfixed\b/.test(headerSource),
  "shared header is static on every route",
);

const linkSourceFiles = [
  "components/ActionLink.tsx",
  "components/Brand.tsx",
  "components/SiteHeader.tsx",
  "components/SiteFooter.tsx",
];

for (const file of linkSourceFiles) {
  const source = await readFile(resolve(root, file), "utf8");
  const linkCount = (source.match(/<Link\b/g) || []).length;
  const prefetchCount = (source.match(/prefetch=\{false\}/g) || []).length;
  check(
    linkCount === prefetchCount,
    `${file}: every internal link disables prefetch`,
  );
}

const sitemap = await readFile(resolve(root, "public/sitemap.xml"), "utf8");
const rootSitemap = await readFile(resolve(root, "sitemap.xml"), "utf8");
check(rootSitemap === sitemap, "root and public sitemap agree");
const sitemapRoutes = [
  "",
  "/services",
  "/projects",
  "/process",
  "/safety",
  "/about",
  "/contact",
  "/faq",
];

for (const route of sitemapRoutes) {
  check(
    sitemap.includes(`http://127.0.0.1:4173${route}`),
    `sitemap includes ${route || "home"}`,
  );
}

const packageJson = JSON.parse(
  await readFile(resolve(root, "package.json"), "utf8"),
);
check(packageJson.scripts?.build === "next build", "build script uses Next.js");
check(Boolean(packageJson.dependencies?.next), "Next.js is a runtime dependency");
check(Boolean(packageJson.devDependencies?.tailwindcss), "Tailwind CSS is installed");
check(Boolean(packageJson.devDependencies?.typescript), "TypeScript is installed");

const forbiddenDependencies = [
  "express",
  "mongoose",
  "axios",
  "@reduxjs/toolkit",
  "firebase",
  "@supabase/supabase-js",
];
check(
  !forbiddenDependencies.some(
    (name) =>
      name in (packageJson.dependencies ?? {}) ||
      name in (packageJson.devDependencies ?? {}),
  ),
  "no backend, database, or analytics dependencies",
);

const nextConfig = await readFile(resolve(root, "next.config.mjs"), "utf8");
check(
  /output:\s*["']export["']/.test(nextConfig),
  "Next.js is configured for static export",
);

const publicFiles = [
  "public/robots.txt",
  "public/sitemap.xml",
  "public/docs/IMAGE-CREDITS.md",
  "public/favicon.svg",
  "public/fonts/barlow-condensed-600.woff2",
  "public/fonts/barlow-condensed-700.woff2",
  "public/fonts/source-sans-3-latin.woff2",
  "public/img/worksite-culture.jpg",
  "public/img/engineers-discuss.webp",
  "public/img/about-worker.jpg",
  "public/img/hero-crane-sunset.jpg",
  "public/img/theodolite-survey.webp",
  "public/img/process-stages.jpg",
  "public/img/hero-site.jpg",
  "public/img/project-cranes.jpg",
  "public/img/project-modern.jpg",
];

for (const file of publicFiles) {
  check(await isFile(resolve(root, file)), `public asset exists (${file})`);
}

const envExample = await readFile(resolve(root, ".env.example"), "utf8");
check(
  /No environment variables are required/i.test(envExample),
  ".env.example documents static-only configuration",
);

console.log(`STATIC CHECKS: ${passes.length} passed / ${failures.length} failed`);
for (const failure of failures) {
  console.error(`FAIL: ${failure}`);
}

if (failures.length > 0) {
  process.exit(1);
}

console.log("ALL STATIC CHECKS PASSED");
