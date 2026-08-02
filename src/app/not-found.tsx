import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-void px-5 py-28 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-orange">Lost at sea</p>
      <h1 className="mt-4 text-6xl font-bold text-white">404</h1>
      <p className="mt-4 max-w-md text-white/55">
        This page drifted off the map. Let&apos;s get you back on course.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-orange px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep"
      >
        Back to {SITE_NAME}
      </Link>
    </section>
  );
}
