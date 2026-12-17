import { useEffect, type ReactNode } from "react";
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "./app.css";
import { followOtherTabs, themeScript } from "./theme";

export function Layout({ children }: { children: ReactNode }) {
  return (
    // The script below may add data-theme before React starts, so React must not warn about it.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(followOtherTabs, []);
  return <Outlet />;
}

/** Shown for an unknown link, or if a page breaks. */
export function ErrorBoundary({ error }: { error: unknown }) {
  const isMissing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="page-width space-y-5 py-12 text-lg">
      <title>{isMissing ? "Page not found | Learn AI" : "Something went wrong | Learn AI"}</title>
      <h1 className="text-4xl font-extrabold tracking-tight">{isMissing ? "Page not found" : "Something went wrong"}</h1>
      <p>{isMissing ? "This page does not exist. The link may be old." : "Reload the page to try again."}</p>
      <Link to="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
        Go to the learning path
      </Link>
    </main>
  );
}
