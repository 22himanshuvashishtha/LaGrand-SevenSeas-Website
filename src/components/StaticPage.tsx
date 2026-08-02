import type { ReactNode } from "react";

interface StaticPageProps {
  label: string;
  title: string;
  children: ReactNode;
}

export default function StaticPage({ label, title, children }: StaticPageProps) {
  return (
    <>
      <section className="bg-black px-5 pb-14 pt-32 md:px-8 md:pb-16 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">{label}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h1>
        </div>
      </section>
      <article className="bg-void px-5 py-14 md:px-8">
        <div className="prose-static mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-white/60 [&_a]:text-orange [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </article>
    </>
  );
}
