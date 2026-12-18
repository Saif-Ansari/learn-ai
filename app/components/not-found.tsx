import { Link } from "react-router";

/** The page for a link that does not exist. Used by the catch-all route and the error boundary. */
export function NotFound() {
  return (
    <main className="page-width space-y-5 py-12 text-lg">
      <title>Page not found | Learn AI</title>
      <meta name="robots" content="noindex" />
      <h1 className="text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p>This page does not exist. The link may be old, or it may point to a lesson that is not written yet.</p>
      <Link to="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
        Go to the learning path
      </Link>
    </main>
  );
}
