import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative min-h-[48vh] overflow-hidden md:min-h-[56vh]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-sm" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative mx-auto flex min-h-[48vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 md:min-h-[56vh] md:px-8 md:pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">{subtitle}</p>}
      </div>
    </section>
  );
}

export function TextCta({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
}) {
  return (
    <section className="bg-black px-5 py-16 text-center md:px-8">
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-white/55">{text}</p>
      <Link
        href={href}
        className="mt-8 inline-flex rounded-full bg-orange px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep"
      >
        {label}
      </Link>
    </section>
  );
}
