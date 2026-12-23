import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import { absoluteUrl } from "../lib/seo";
import { asset, isStaticPreview } from "../lib/site-build";

const socialImage = absoluteUrl("/og-axterion.png");

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      // The preview must not compete with the real site in search results.
      ...(isStaticPreview ? [{ name: "robots", content: "noindex" }] : []),
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Axterion | Engineering Intelligent Growth" },
      { name: "theme-color", content: "#0B1F3A" },
      { property: "og:site_name", content: "Axterion" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: socialImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Axterion. Engineering Intelligent Growth." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: socialImage },
    ],
    links: [
      ...["inter-latin-wght-normal", "poppins-latin-500-normal"].map((font) => ({
        rel: "preload",
        href: asset(`/fonts/${font}.woff2`),
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: asset("/favicon.ico"), sizes: "32x32" },
      { rel: "icon", href: asset("/axterion-icon.svg"), type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: asset("/apple-touch-icon.png") },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  // Client-side navigation does not move focus the way a full page load does.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="page-header page-header--message">
      <div className="container">
        <title>Page not found | Axterion</title>
        <h1>Page not found</h1>
        <p className="lead">The page may have moved, or the address may be mistyped.</p>
        <div className="actions">
          <Link className="btn btn--primary" to="/">
            Go to the homepage
          </Link>
          <Link className="btn btn--on-navy" to="/services">
            View services
          </Link>
        </div>
      </div>
    </div>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-header page-header--message">
      <div className="container">
        <h1>This page did not load</h1>
        <p className="lead">Something went wrong on our side. Try again in a moment.</p>
        <div className="actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <a className="btn btn--on-navy" href={asset("/")}>
            Go to the homepage
          </a>
        </div>
      </div>
    </main>
  );
}
