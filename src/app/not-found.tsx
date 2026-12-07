import type { Metadata } from "next";
import DefaultNotFound from "next/dist/client/components/builtin/not-found";

// Own head tags so the 404 doesn't inherit the home page's title, canonical and "index, follow".
// The page itself stays Next's built-in 404.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found.",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return <DefaultNotFound />;
}
