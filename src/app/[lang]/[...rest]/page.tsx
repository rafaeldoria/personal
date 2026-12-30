import { notFound } from "next/navigation";

/** Sends unknown paths to not-found.tsx, so the 404 page keeps the site layout and language. */
export default function UnknownPage() {
  notFound();
}
